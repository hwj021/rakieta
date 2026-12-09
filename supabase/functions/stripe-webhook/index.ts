// Supabase Edge Function: potwierdza płatność ze Stripe i włącza "bez reklam" na koncie.
// Sekrety: STRIPE_WEBHOOK_SECRET (whsec_...), opcjonalnie STRIPE_PAYMENT_LINK_ID (plink_...).
// SUPABASE_URL i SUPABASE_SERVICE_ROLE_KEY Supabase dodaje sam. Wyłącz "Verify JWT" dla tej funkcji.
const enc = new TextEncoder();
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
const same = (a: string, b: string) => { if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; };

async function verify(body: string, header: string, secret: string) {
  const p = header.split(",").map((x) => x.split("="));
  const t = p.find((x) => x[0] === "t")?.[1];
  const sigs = p.filter((x) => x[0] === "v1").map((x) => x[1]);
  if (!t || !sigs.length || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mine = hex(await crypto.subtle.sign("HMAC", key, enc.encode(`${t}.${body}`)));
  return sigs.some((s) => same(s, mine));
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("method", { status: 405 });
  const body = await req.text();
  if (!(await verify(body, req.headers.get("stripe-signature") ?? "", Deno.env.get("STRIPE_WEBHOOK_SECRET") ?? "")))
    return new Response("bad signature", { status: 400 });
  const ev = JSON.parse(body);
  if (ev.type === "checkout.session.completed" || ev.type === "checkout.session.async_payment_succeeded") {
    const s = ev.data.object, uid = s.client_reference_id, link = Deno.env.get("STRIPE_PAYMENT_LINK_ID");
    if (s.payment_status === "paid" && /^[0-9a-f-]{36}$/i.test(uid ?? "") && (!link || s.payment_link === link)) {
      const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
      const r = await fetch(`${Deno.env.get("SUPABASE_URL")}/rest/v1/profiles?on_conflict=id`, {
        method: "POST",
        headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify({ id: uid, no_ads: true, no_ads_since: new Date().toISOString(), stripe_session: s.id }),
      });
      if (!r.ok) return new Response("db error", { status: 500 });
    }
  }
  return new Response("ok");
});
