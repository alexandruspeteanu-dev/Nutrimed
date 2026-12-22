-- Jurnal de erori din aplicație (fără date personale). Rulează o dată în fiecare proiect (real și test).
-- Supabase → SQL Editor → New query → lipești tot → Run. Poate fi rulat din nou fără probleme.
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
