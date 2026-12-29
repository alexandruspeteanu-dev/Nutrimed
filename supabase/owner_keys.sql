-- Pagina privată „Plan” (29.12.2026). Rulează o dată în Supabase → SQL Editor, pe proiectul de producție.
-- Înainte de rulare, înlocuiește EMAILUL_PROPRIETARULUI cu adresa contului care are voie să vadă planul
-- (adresa nu stă în depozit, pentru că depozitul e public).
-- Planul se publică pe site criptat (plan/plan.enc). Doar contul proprietarului își poate citi cheia de decriptare.
create or replace function public.plan_owner() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce(lower(auth.jwt() ->> 'email') = lower('EMAILUL_PROPRIETARULUI'), false);
$$;
revoke all on function public.plan_owner() from public, anon;
grant execute on function public.plan_owner() to authenticated;

create table if not exists public.owner_keys (
  user_id uuid primary key references auth.users(id) on delete cascade,
  priv jsonb not null,
  pub text not null,
  created_at timestamptz not null default now()
);
alter table public.owner_keys enable row level security;
drop policy if exists "owner_keys: proprietar" on public.owner_keys;
create policy "owner_keys: proprietar" on public.owner_keys
  for all to authenticated
  using (auth.uid() = user_id and public.plan_owner())
  with check (auth.uid() = user_id and public.plan_owner());
revoke all on public.owner_keys from anon;
grant select, insert, update, delete on public.owner_keys to authenticated;
grant select, insert, update, delete on public.owner_keys to service_role;
