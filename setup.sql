-- Wklej w Supabase: SQL Editor -> New query -> Run
create table public.scores (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 16),
  score int not null check (score between 0 and 500),
  dest text check (char_length(dest) <= 8),
  t bigint,
  created_at timestamptz not null default now()
);
create index scores_created_score on public.scores (created_at, score desc);

alter table public.scores enable row level security;
create policy "read scores" on public.scores for select to anon using (true);
create policy "add scores"  on public.scores for insert to anon with check (true);
grant select, insert on public.scores to anon;
