-- Wklej w Supabase: SQL Editor -> New query -> Run (po setup_nicki.sql)
-- Funkcja dla logowania po nicku. Może ją wywołać TYLKO funkcja serwerowa nick-auth (service_role),
-- więc adres e-mail gracza nigdy nie trafia do przeglądarki.
create or replace function public.login_email(p_nick text) returns text
language sql security definer set search_path = '' as $$
  select u.email::text from auth.users u join public.profiles p on p.id = u.id
  where lower(p.nick) = lower(p_nick) limit 1
$$;
revoke all on function public.login_email(text) from public, anon, authenticated;
grant execute on function public.login_email(text) to service_role;
