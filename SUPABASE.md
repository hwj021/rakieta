# Ranking online (Supabase, darmowy plan)

1. Załóż konto na https://supabase.com i utwórz nowy projekt (Free).
2. W projekcie otwórz **SQL Editor -> New query**, wklej zawartość pliku `setup.sql` i kliknij **Run**.
3. Wejdź w **Project Settings -> API**. Skopiuj:
   - **Project URL** (np. `https://abcdxyz.supabase.co`),
   - klucz publiczny: **anon public** (albo **publishable**).
4. Wklej je do pliku `config.js` w `SB_URL` i `SB_KEY`.
5. Wrzuć cały folder na GitHub Pages. Gotowe.

Uwagi:
- Klucz publiczny jest widoczny w kodzie strony. To normalne: tabela pozwala tylko dodawać i czytać wyniki (reguły RLS w `setup.sql`), a baza odrzuca wyniki spoza 0-500 i imiona dłuższe niż 16 znaków.
- Nigdy nie wklejaj klucza `service_role` ani `secret`.
- Bez konfiguracji lub przy braku połączenia gra zapisuje wyniki lokalnie.
- Darmowy projekt może się uśpić po dłuższej przerwie bez ruchu. Wznów go w panelu Supabase.
