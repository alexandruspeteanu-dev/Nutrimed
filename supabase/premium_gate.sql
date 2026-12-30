-- Premium verificat pe server: planul de familie (30.12.2026).
-- Rulează DOAR pe proiectul de TEST deocamdată. Pe producție îl rulăm în ziua în care pornim plățile reale,
-- altfel familiile existente nu mai pot salva planul (pe producție încă nu are nimeni abonament).
-- Poate fi rulat din nou fără probleme. Cere ca subscriptions.sql și family.sql să fi fost rulate înainte.
--
-- Reguli:
--  * doar cine are Premium activ poate crea o familie;
--  * poți intra într-o familie doar dacă cel puțin un membru are Premium activ (membrii nu plătesc separat);
--  * planul familiei se poate salva doar cât timp cel puțin un membru are Premium activ.
--    Dacă abonamentul expiră, planul rămâne vizibil, dar nu se mai poate modifica până la reînnoire.

create or replace function public.family_premium(p_family uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.family_members m
    join public.subscriptions s on s.user_id = m.user_id
    where m.family_id = p_family and s.status in ('active', 'trialing') and s.current_period_end > now()
  );
$$;
revoke all on function public.family_premium(uuid) from public, anon;
grant execute on function public.family_premium(uuid) to authenticated;

create or replace function public.create_family(p_data jsonb, p_name text default null) returns json
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); v_id uuid; v_code text;
begin
  if v_uid is null then raise exception 'auth'; end if;
  if not public.is_premium() then raise exception 'premium'; end if;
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
  if not public.family_premium(v_id) then raise exception 'noprem'; end if;
  if (select count(*) from family_members where family_id = v_id) >= 8 then raise exception 'full'; end if;
  insert into family_members(user_id, family_id, email, name, role)
    values (v_uid, v_id, auth.jwt() ->> 'email', left(p_name, 40), 'member');
  return json_build_object('id', v_id);
end $$;

drop policy if exists "family update" on public.families;
create policy "family update" on public.families for update to authenticated
  using (id = public.my_family_id() and public.family_premium(id))
  with check (id = public.my_family_id() and public.family_premium(id));

notify pgrst, 'reload schema';
