-- Schema completă CosmoBite Budget (pentru un proiect Supabase NOU, de exemplu cel de test).
-- Supabase → proiectul nou → SQL Editor → New query → lipești tot → Run.
-- Poate fi rulat din nou fără probleme (nu șterge date).

-- 1. Profilul personal (plan, setări, preferințe) – fiecare utilizator își vede doar rândul lui
create table if not exists public.profiles(
  id uuid primary key references auth.users(id) on delete cascade,
  data jsonb,
  updated_at timestamptz default now()
);
alter table public.profiles enable row level security;
drop policy if exists "own row" on public.profiles;
create policy "own row" on public.profiles for all to authenticated using (auth.uid() = id) with check (auth.uid() = id);
grant select, insert, update, delete on public.profiles to authenticated;

-- 2. Notele date rețetelor (1–5 stele) – fiecare își vede și își schimbă doar notele lui
create table if not exists public.ratings(
  user_id uuid not null references auth.users(id) on delete cascade,
  recipe_id text not null,
  stars smallint not null check (stars between 1 and 5),
  updated_at timestamptz not null default now(),
  primary key (user_id, recipe_id)
);
alter table public.ratings enable row level security;
drop policy if exists "own ratings" on public.ratings;
create policy "own ratings" on public.ratings for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update, delete on public.ratings to authenticated;

-- 3. Media notelor, publică și anonimă (doar rețeta, media și numărul de note)
create or replace view public.recipe_ratings as
  select recipe_id, round(avg(stars)::numeric, 2) as avg, count(*)::int as n from public.ratings group by recipe_id;
grant select on public.recipe_ratings to anon, authenticated;

-- 4. Planul de familie
create table if not exists public.families(
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  owner uuid not null references auth.users(id) on delete cascade,
  data jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid
);

create table if not exists public.family_members(
  user_id uuid primary key references auth.users(id) on delete cascade,
  family_id uuid not null references public.families(id) on delete cascade,
  email text,
  name text,
  role text not null default 'member' check (role in ('owner','member')),
  joined_at timestamptz not null default now()
);
create index if not exists family_members_family_idx on public.family_members(family_id);

-- drepturi de citire/scriere (rândurile sunt filtrate de politicile de mai jos)
grant select, update on public.families to authenticated;
grant select on public.family_members to authenticated;

alter table public.families enable row level security;
alter table public.family_members enable row level security;

-- familia utilizatorului conectat
create or replace function public.my_family_id() returns uuid
language sql stable security definer set search_path = public
as $$ select family_id from public.family_members where user_id = auth.uid() $$;

-- membrii își văd și își modifică doar familia lor; intrarea/ieșirea se face doar prin funcțiile de mai jos
drop policy if exists "family read" on public.families;
create policy "family read" on public.families for select to authenticated using (id = public.my_family_id());
drop policy if exists "family update" on public.families;
create policy "family update" on public.families for update to authenticated
  using (id = public.my_family_id()) with check (id = public.my_family_id());
drop policy if exists "members read" on public.family_members;
create policy "members read" on public.family_members for select to authenticated using (family_id = public.my_family_id());

-- serverul pune ora și autorul la fiecare salvare; un membru poate schimba doar planul, nu codul sau administratorul
create or replace function public.families_stamp() returns trigger
language plpgsql set search_path = public as $$
begin
  new.updated_at := now();
  new.updated_by := auth.uid();
  if current_user = 'authenticated' then
    new.id := old.id; new.code := old.code; new.owner := old.owner;
  end if;
  return new;
end $$;
drop trigger if exists families_stamp on public.families;
create trigger families_stamp before update on public.families
  for each row execute function public.families_stamp();

-- cod de 8 caractere, fără litere ușor de confundat
create or replace function public.family_new_code() returns text
language plpgsql set search_path = public as $$
declare a text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; c text;
begin
  loop
    c := '';
    for i in 1..8 loop c := c || substr(a, 1 + floor(random() * length(a))::int, 1); end loop;
    exit when not exists (select 1 from public.families where code = c);
  end loop;
  return c;
end $$;

create or replace function public.create_family(p_data jsonb, p_name text default null) returns json
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); v_id uuid; v_code text;
begin
  if v_uid is null then raise exception 'auth'; end if;
  if exists (select 1 from family_members where user_id = v_uid) then raise exception 'already'; end if;
  v_code := family_new_code();
  insert into families(code, owner, data, updated_by) values (v_code, v_uid, p_data, v_uid) returning id into v_id;
  insert into family_members(user_id, family_id, email, name, role)
    values (v_uid, v_id, auth.jwt() ->> 'email', left(p_name, 40), 'owner');
  return json_build_object('id', v_id, 'code', v_code);
end $$;

create or replace function public.join_family(p_code text, p_name text default null) returns json
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); v_id uuid;
begin
  if v_uid is null then raise exception 'auth'; end if;
  if exists (select 1 from family_members where user_id = v_uid) then raise exception 'already'; end if;
  select id into v_id from families where code = upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g'));
  if v_id is null then raise exception 'nocode'; end if;
  if (select count(*) from family_members where family_id = v_id) >= 8 then raise exception 'full'; end if;
  insert into family_members(user_id, family_id, email, name, role)
    values (v_uid, v_id, auth.jwt() ->> 'email', left(p_name, 40), 'member');
  return json_build_object('id', v_id);
end $$;

create or replace function public.leave_family() returns void
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); v_fid uuid; v_role text; v_next uuid;
begin
  select family_id, role into v_fid, v_role from family_members where user_id = v_uid;
  if v_fid is null then return; end if;
  delete from family_members where user_id = v_uid;
  if not exists (select 1 from family_members where family_id = v_fid) then
    delete from families where id = v_fid;
  elsif v_role = 'owner' then
    select user_id into v_next from family_members where family_id = v_fid order by joined_at limit 1;
    update family_members set role = 'owner' where user_id = v_next;
    update families set owner = v_next where id = v_fid;
  end if;
end $$;

create or replace function public.remove_family_member(p_user uuid) returns void
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); v_fid uuid;
begin
  select family_id into v_fid from family_members where user_id = v_uid and role = 'owner';
  if v_fid is null then raise exception 'notowner'; end if;
  if p_user = v_uid then raise exception 'self'; end if;
  delete from family_members where user_id = p_user and family_id = v_fid;
end $$;

create or replace function public.new_family_code() returns text
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); v_fid uuid; v_code text;
begin
  select family_id into v_fid from family_members where user_id = v_uid and role = 'owner';
  if v_fid is null then raise exception 'notowner'; end if;
  v_code := family_new_code();
  update families set code = v_code where id = v_fid;
  return v_code;
end $$;

revoke all on function public.my_family_id(), public.family_new_code(), public.create_family(jsonb, text),
  public.join_family(text, text), public.leave_family(), public.remove_family_member(uuid), public.new_family_code()
  from public, anon;
grant execute on function public.my_family_id(), public.create_family(jsonb, text), public.join_family(text, text),
  public.leave_family(), public.remove_family_member(uuid), public.new_family_code() to authenticated;

-- Supabase reîncarcă lista de tabele
notify pgrst, 'reload schema';

-- 5. Jurnalul de erori din aplicație
create table if not exists public.client_errors(
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  msg text check (length(msg) <= 500),
  src text check (length(src) <= 300),
  line int,
  stack text check (length(stack) <= 2000),
  page text check (length(page) <= 200),
  ver text check (length(ver) <= 40),
  ua text check (length(ua) <= 300),
  lang text check (length(lang) <= 5)
);
create index if not exists client_errors_at_idx on public.client_errors(at);
alter table public.client_errors enable row level security;
-- aplicația poate doar adăuga; nimeni din aplicație nu poate citi
drop policy if exists "insert errors" on public.client_errors;
create policy "insert errors" on public.client_errors for insert to anon, authenticated with check (true);
revoke all on public.client_errors from anon, authenticated;
grant insert on public.client_errors to anon, authenticated;

-- Pentru monitorizare: doar numărul de erori (fără conținut); șterge și erorile mai vechi de 30 de zile
create or replace function public.error_stats() returns json
language plpgsql security definer set search_path = public as $$
declare r json;
begin
  delete from client_errors where at < now() - interval '30 days';
  select json_build_object(
    'h1', (select count(*) from client_errors where at > now() - interval '1 hour'),
    'h24', (select count(*) from client_errors where at > now() - interval '24 hours'),
    'top', (select coalesce(json_agg(t), '[]'::json) from (
       select left(msg, 120) as msg, count(*) as n from client_errors
       where at > now() - interval '24 hours' group by 1 order by 2 desc limit 3) t)
  ) into r;
  return r;
end $$;
revoke all on function public.error_stats() from public;
grant execute on function public.error_stats() to anon, authenticated;
notify pgrst, 'reload schema';

-- Ștergerea contului din aplicație (28.12.2026).
-- Rulează o dată în Supabase → SQL Editor: întâi pe proiectul de test, apoi pe cel real.
-- Ce face: scoate utilizatorul din familie (dacă era proprietar, familia trece la următorul membru),
-- apoi șterge contul din auth.users. Profilul, notele date rețetelor și apartenența la familie
-- se șterg automat (on delete cascade).
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid();
begin
  if v_uid is null then raise exception 'noauth'; end if;
  -- abonament Stripe care se reînnoiește: întâi se anulează (altfel Stripe ar încasa în continuare)
  if to_regclass('public.subscriptions') is not null then
    if exists (select 1 from public.subscriptions where user_id = v_uid and status in ('active', 'trialing', 'past_due')
               and current_period_end > now() and not cancel_at_period_end) then
      raise exception 'activesub';
    end if;
  end if;
  perform public.leave_family();
  delete from auth.users where id = v_uid;
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
