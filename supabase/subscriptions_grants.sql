-- Drepturi pentru tabela de abonamente (29.12.2026).
-- Proiectele Supabase noi nu mai dau automat drepturi pe tabelele create din SQL.
-- Serverul (cheia de serviciu) scrie rândurile; utilizatorul logat își citește doar rândul lui (prin politica RLS).
grant select, insert, update, delete on public.subscriptions to service_role;
grant select on public.subscriptions to authenticated;
