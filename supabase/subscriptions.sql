-- Abonamente Stripe (28.12.2026). Rulează o dată în Supabase → SQL Editor: întâi pe proiectul de test.
-- Rândurile le scrie doar serverul (funcțiile Stripe, cu cheia de serviciu); utilizatorul își poate doar citi propriul rând.
create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  customer_id text unique,
  subscription_id text,
  status text,
  price_id text,
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  updated_at timestamptz not null default now()
);
alter table public.subscriptions enable row level security;
drop policy if exists "subscriptions: citire proprie" on public.subscriptions;
create policy "subscriptions: citire proprie" on public.subscriptions
  for select to authenticated using (auth.uid() = user_id);
revoke insert, update, delete on public.subscriptions from anon, authenticated;

-- Este utilizatorul Premium acum? (folosită de aplicație și, mai târziu, de verificările de pe server)
create or replace function public.is_premium() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.subscriptions
    where user_id = auth.uid() and status in ('active', 'trialing') and current_period_end > now()
  );
$$;
revoke all on function public.is_premium() from public, anon;
grant execute on function public.is_premium() to authenticated;
-- Drepturi pentru tabela de abonamente (29.12.2026).
-- Proiectele Supabase noi nu mai dau automat drepturi pe tabelele create din SQL.
-- Serverul (cheia de serviciu) scrie rândurile; utilizatorul logat își citește doar rândul lui (prin politica RLS).
grant select, insert, update, delete on public.subscriptions to service_role;
grant select on public.subscriptions to authenticated;
