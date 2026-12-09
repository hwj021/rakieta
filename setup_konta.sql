-- Wklej w Supabase: SQL Editor -> New query -> Run (osobno od setup.sql)
-- Profil gracza: tylko flaga "bez reklam". Użytkownik może ją TYLKO odczytać.
-- Zapisuje ją wyłącznie funkcja stripe-webhook (klucz service_role), po zweryfikowanej płatności.
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  no_ads boolean not null default false,
  no_ads_since timestamptz,
  stripe_session text
);
alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
create policy "own profile read" on public.profiles for select to authenticated using (id = auth.uid());

create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id) values (new.id) on conflict do nothing;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- konta założone zanim dodałeś tę tabelę:
insert into public.profiles (id) select id from auth.users on conflict do nothing;
