-- Ștergerea contului din aplicație (28.12.2026; 30.12.2026: refuză dacă abonamentul încă se reînnoiește).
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
