# Konta i "Bez reklam" za 2 $ (Supabase + Stripe)

Jak to działa: gracz zakłada konto (Supabase Auth), klika "Usuń reklamy", płaci w Stripe. Stripe wysyła potwierdzenie do funkcji `stripe-webhook`, a ta ustawia na koncie `no_ads = true`. Gra czyta tę flagę i nie pokazuje reklam. Gracz nie może jej sam zmienić.

## 1. Baza
SQL Editor -> New query -> wklej `setup_konta.sql` -> Run.

## 2. Logowanie
Authentication -> URL Configuration: wpisz **Site URL** swojej gry (np. `https://hwj021.github.io/rakieta/`). Na ten adres wracają linki z maili (potwierdzenie konta, reset hasła). Authentication -> Sign In / Providers -> Email: zostaw włączone.

## 3. Stripe
1. Konto na stripe.com, Product catalog -> nowy produkt "Gra bez reklam", cena **2 USD, jednorazowa**.
2. Z tego produktu utwórz **Payment Link**. W "After payment" wybierz przekierowanie na `https://TWOJA-GRA/?paid=1`.
3. Skopiuj link (`https://buy.stripe.com/...`) do `STRIPE_LINK` w `config.js`.

## 4. Funkcja webhook
1. Supabase -> Edge Functions -> Deploy a new function -> Via Editor, nazwa `stripe-webhook`, wklej `supabase/functions/stripe-webhook/index.ts`, Deploy.
2. W ustawieniach funkcji **wyłącz weryfikację JWT** (Stripe nie wysyła tokenu Supabase, podpis sprawdza sama funkcja).
3. Stripe -> Developers -> Webhooks -> dodaj endpoint `https://TWOJ-PROJEKT.supabase.co/functions/v1/stripe-webhook`, zdarzenia: `checkout.session.completed` i `checkout.session.async_payment_succeeded`. Skopiuj **Signing secret** (`whsec_...`).
4. Supabase -> Edge Functions -> Secrets: dodaj `STRIPE_WEBHOOK_SECRET` = ten sekret. Opcjonalnie `STRIPE_PAYMENT_LINK_ID` = ID linku (`plink_...`), wtedy liczą się tylko płatności z tego linku.

## 5. Pliki na GitHub
Wgraj: `index.html`, `config.js` (zachowaj swoje klucze Supabase i AdSense), `vendor/supabase.js`. Pliki `setup_konta.sql`, `supabase/` i ten opis nie są potrzebne na stronie.

## Test
Użyj trybu testowego Stripe (klucze `test`, karta `4242 4242 4242 4242`), dopiero potem przełącz na tryb produkcyjny. Przycisk zakupu pokazuje się tylko, gdy gra ma reklamy (AdSense albo `?adpreview`) i wpisany `STRIPE_LINK`.

## Uwaga
Stripe pobiera stałą opłatę od każdej transakcji, więc z 2 $ zostanie wyraźnie mniej. Sprzedaż cyfrowa w UE wymaga też m.in. regulaminu, polityki prywatności i informacji o prawie odstąpienia. Sprawdź to u księgowego lub prawnika.

## Ranking tylko dla zalogowanych
Uruchom w SQL Editor plik `setup_ranking.sql`. Od tego momentu baza odrzuca wyniki od niezalogowanych (nawet gdyby ktoś obszedł grę), a każdy wynik dostaje `user_id` konta, które go dodało. Niezalogowany gracz widzi na ekranie końca gry link "Zaloguj się", a po zalogowaniu jego ostatni wynik zapisuje się automatycznie.

## Unikalne nicki
Uruchom w SQL Editor plik `setup_nicki.sql`. Po pierwszym logowaniu gra prosi o wybór nicku (raz, bez możliwości zmiany). Nick jest unikalny bez względu na wielkość liter, a baza przyjmie wynik tylko pod nickiem konta, które go dodaje. Niezalogowany gracz po grze widzi okno "Nie jesteś zalogowany", a jego wynik nie trafia do rankingu.

