-- Wklej w Supabase: SQL Editor -> New query -> Run (po setup_konta.sql i setup_ranking.sql)
-- Unikalne nicki: każdy gracz wybiera nick raz (bez rozróżniania wielkich/małych liter),
-- a wyniki do rankingu mogą trafiać TYLKO pod nickiem swojego konta.
alter table public.profiles add column if not exists nick text;
alter table public.profiles add constraint nick_ok
  check (nick is null or (char_length(nick) between 2 and 16 and nick = btrim(nick)));
create unique index if not exists profiles_nick_unique on public.profiles (lower(nick));

-- użytkownik może ustawić TYLKO kolumnę nick i tylko gdy jeszcze jej nie ma (no_ads zostaje nietykalne)
grant update (nick) on public.profiles to authenticated;
drop policy if exists "set own nick once" on public.profiles;
create policy "set own nick once" on public.profiles for update to authenticated
  using (id = auth.uid() and nick is null) with check (id = auth.uid());

drop policy if exists "add own scores" on public.scores;
create policy "add own scores" on public.scores for insert to authenticated
  with check (user_id = auth.uid() and name = (select p.nick from public.profiles p where p.id = auth.uid()));
