/* Ranking online (Supabase). Puste = ranking zapisuje się tylko lokalnie. */
var SB_URL="https://qsppqzyafximdrqcihqh.supabase.co";
var SB_KEY="sb_publishable_jSDfmIES1CAwgVnwtJx8aw_LspfW7yK";

/* Reklama Google AdSense (jedna mała reklama po zakończeniu gry). Puste = brak reklam.
   AD_CLIENT: Twoje ID wydawcy, np. "ca-pub-1234567890123456"
   AD_SLOT:   ID bloku reklamowego (Reklamy -> Według bloków reklamowych -> Reklamy displayowe -> Responsywny), np. "1234567890" */
var AD_CLIENT="";
var AD_SLOT="";

/* Konta + "Bez reklam" (patrz KONTA.md). Puste STRIPE_LINK = przycisk zakupu ukryty. */
var STRIPE_LINK="";   // link płatności ze Stripe, np. "https://buy.stripe.com/xxxxxxxx"
var NOADS_PRICE="2 $"; // cena wyświetlana na przycisku (cenę ustawiasz w Stripe)

/* Rakiety: minimalny wynik, od którego 1. miejsce w rankingu dnia / tygodnia odblokowuje rakietę
   (zabezpiecza przed zdobyciem jej grając sam na pusty ranking). */
var RK_DAY_MIN=100;
var RK_WEEK_MIN=150;
