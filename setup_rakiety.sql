-- Wklej w Supabase: SQL Editor -> New query -> Run (po setup_konta.sql i setup_nicki.sql)
-- Rakiety "Złota Strzała" (1. miejsce dnia) i "Lodowa Kometa" (1. miejsce tygodnia)
-- przyznawane są DOPIERO PO ZAKOŃCZENIU dnia / tygodnia (czas Europe/Warsaw, tydzień od poniedziałku).
-- Dostęp do rakiet sprawdza i zapisuje baza, nie przeglądarka.
create table if not exists public.rockets (
  user_id uuid not null references auth.users(id) on delete cascade,
  rocket text not null check (rocket in ('day','week')),
  got_at timestamptz not null default now(),
  primary key (user_id, rocket)
);
alter table public.rockets enable row level security;
revoke all on public.rockets from anon, authenticated;
grant select on public.rockets to authenticated;
drop policy if exists "own rockets read" on public.rockets;
create policy "own rockets read" on public.rockets for select to authenticated using (user_id = auth.uid());

-- Gracz wywołuje tę funkcję po zalogowaniu. Funkcja sama sprawdza w tabeli scores,
-- czy jego nick był 1. w jakimkolwiek ZAKOŃCZONYM dniu / tygodniu z wynikiem >= progu,
-- zapisuje rakiety i zwraca wszystkie jego rakiety ('day', 'week').
create or replace function public.claim_rockets(day_min int default 100, week_min int default 150)
returns text[]
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  nk text;
  tz text := 'Europe/Warsaw';
  d_end timestamptz := date_trunc('day', now() at time zone tz) at time zone tz;
  w_end timestamptz := date_trunc('week', now() at time zone tz) at time zone tz;
begin
  if me is null then return '{}'; end if;
  select lower(nick) into nk from public.profiles where id = me;
  if nk is null then return '{}'; end if;

  if exists (
    select 1 from (
      select lower(name) n, score,
             row_number() over (partition by (created_at at time zone tz)::date order by score desc, created_at asc) rn
      from public.scores where created_at < d_end
    ) r where rn = 1 and n = nk and score >= day_min
  ) then
    insert into public.rockets (user_id, rocket) values (me, 'day') on conflict do nothing;
  end if;

  if exists (
    select 1 from (
      select lower(name) n, score,
             row_number() over (partition by date_trunc('week', created_at at time zone tz) order by score desc, created_at asc) rn
      from public.scores where created_at < w_end
    ) r where rn = 1 and n = nk and score >= week_min
  ) then
    insert into public.rockets (user_id, rocket) values (me, 'week') on conflict do nothing;
  end if;

  return coalesce((select array_agg(rocket order by rocket) from public.rockets where user_id = me), '{}');
end $$;
revoke all on function public.claim_rockets(int,int) from public, anon;
grant execute on function public.claim_rockets(int,int) to authenticated;
