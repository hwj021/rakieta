-- BAN HAMMER: flaga "banned" w profilu. Gracz może ją tylko odczytać (select jest już przyznany w setup_konta.sql).
-- Wklej w Supabase: SQL Editor -> New query -> Run.
alter table public.profiles add column if not exists banned boolean not null default false;

-- Banowanie (w SQL Editor, po nicku):
--   update public.profiles set banned = true where lower(nick) = lower('NICK_OSZUSTA');
-- Odbanowanie:
--   update public.profiles set banned = false where lower(nick) = lower('NICK_OSZUSTA');
