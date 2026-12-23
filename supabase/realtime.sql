-- Notificare instant în planul de familie: Supabase Realtime trimite schimbările din aceste tabele.
-- Rulează o singură dată în SQL Editor (proiectul nutrimed și proiectul de test).
-- Regulile RLS existente se aplică: fiecare primește doar schimbările familiei lui.
do $$
begin
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='families') then
    alter publication supabase_realtime add table public.families;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='family_members') then
    alter publication supabase_realtime add table public.family_members;
  end if;
end $$;
select tablename from pg_publication_tables where pubname='supabase_realtime' order by 1;
