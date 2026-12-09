// Supabase Edge Function: logowanie i reset hasła po NICKU. E-mail gracza zostaje po stronie serwera.
// Wyłącz "Verify JWT" dla tej funkcji. SUPABASE_URL i SUPABASE_SERVICE_ROLE_KEY Supabase dodaje sam.
const URL_ = Deno.env.get("SUPABASE_URL")!, SERVICE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "apikey, content-type, authorization, x-client-info", "Content-Type": "application/json" };
const out = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: CORS });
const fails = new Map<string, { n: number; t: number }>(); // prosty limit prób na nick (per instancja funkcji)

async function emailFor(nick: string): Promise<string | null> {
  const r = await fetch(`${URL_}/rest/v1/rpc/login_email`, {
    method: "POST",
    headers: { apikey: SERVICE, Authorization: `Bearer ${SERVICE}`, "Content-Type": "application/json" },
    body: JSON.stringify({ p_nick: nick }),
  });
  return r.ok ? ((await r.json()) as string | null) : null;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return out({ error: "method" }, 405);
  let b: any;
  try { b = await req.json(); } catch { return out({ error: "Błędne żądanie." }, 400); }
  const anon = req.headers.get("apikey") ?? Deno.env.get("SUPABASE_ANON_KEY") ?? "";
  const nick = String(b.nick ?? "").trim().slice(0, 16), key = nick.toLowerCase();
  const f = fails.get(key), recent = f && Date.now() - f.t < 600_000;
  if (recent && f!.n >= 8) return out({ error: "Za dużo prób. Spróbuj za 10 minut." }, 429);
  const email = nick ? await emailFor(nick) : null;

  if (b.action === "reset") { // zawsze ta sama odpowiedź, żeby nie zdradzać, czy nick istnieje
    if (email) await fetch(`${URL_}/auth/v1/recover`, { method: "POST", headers: { apikey: anon, "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
    return out({ ok: true });
  }
  const r = email
    ? await fetch(`${URL_}/auth/v1/token?grant_type=password`, { method: "POST", headers: { apikey: anon, "Content-Type": "application/json" }, body: JSON.stringify({ email, password: String(b.password ?? "") }) })
    : null;
  if (!r || !r.ok) { fails.set(key, { n: (recent ? f!.n : 0) + 1, t: Date.now() }); return out({ error: "Zły nick lub hasło." }, 401); }
  fails.delete(key);
  const s = await r.json();
  return out({ access_token: s.access_token, refresh_token: s.refresh_token });
});
