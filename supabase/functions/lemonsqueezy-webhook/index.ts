// Supabase Edge Function — يستقبل أحداث الاشتراك من Lemon Squeezy ويحدّث جدول entitlements.
// النشر:   supabase functions deploy lemonsqueezy-webhook --no-verify-jwt
// السر:    supabase secrets set LEMONSQUEEZY_WEBHOOK_SECRET=<نفس السر الذي تكتبه في Lemon Squeezy>
// (SUPABASE_URL و SUPABASE_SERVICE_ROLE_KEY يوفّرهما Supabase تلقائيًا داخل الدالة.)

const SECRET = Deno.env.get("LEMONSQUEEZY_WEBHOOK_SECRET") ?? "";
const SB_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SB_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const enc = new TextEncoder();

async function hmacHex(secret: string, body: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(body));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
const STATUS: Record<string, string> = {
  on_trial: "trialing", active: "active", cancelled: "canceled", expired: "expired",
  past_due: "past_due", unpaid: "unpaid", paused: "paused",
};
const sbHeaders = { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, "Content-Type": "application/json" };

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("method not allowed", { status: 405 });
  if (!SECRET || !SB_URL || !SB_KEY) return new Response("server not configured", { status: 500 });

  const raw = await req.text();                       // التوقيع يُحسب على النص الخام تمامًا
  const given = (req.headers.get("x-signature") ?? "").toLowerCase();
  if (!safeEqual(await hmacHex(SECRET, raw), given)) return new Response("bad signature", { status: 401 });

  let evt: any;
  try { evt = JSON.parse(raw); } catch { return new Response("bad json", { status: 400 }); }

  const name: string = evt?.meta?.event_name ?? "";
  const data = evt?.data;
  // نعالج أحداث الاشتراك فقط (وليس فواتير الاشتراك subscription_payment_*)
  if (!name.startsWith("subscription_") || name.startsWith("subscription_payment_") || data?.type !== "subscriptions") {
    return new Response("ignored", { status: 200 });
  }
  const userId: string = evt?.meta?.custom_data?.user_id ?? "";
  if (!UUID.test(userId)) return new Response("ignored: no user_id", { status: 200 });

  const a = data.attributes ?? {};
  const status = STATUS[a.status] ?? "free";
  const periodEnd = (status === "canceled" || status === "expired") ? a.ends_at : a.renews_at;
  const updated: string | null = a.updated_at ?? null;

  // تجاهل الأحداث الأقدم من آخر حدث طبّقناه (قد تصل بترتيب مختلف)
  const cur = await fetch(`${SB_URL}/rest/v1/entitlements?user_id=eq.${userId}&select=provider_updated_at`, { headers: sbHeaders });
  if (cur.ok) {
    const row = (await cur.json())[0];
    if (row?.provider_updated_at && updated && new Date(updated) < new Date(row.provider_updated_at)) {
      return new Response("stale", { status: 200 });
    }
  }

  const up = await fetch(`${SB_URL}/rest/v1/entitlements?on_conflict=user_id`, {
    method: "POST",
    headers: { ...sbHeaders, Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({
      user_id: userId, status, provider: "lemonsqueezy",
      provider_customer_id: a.customer_id != null ? String(a.customer_id) : null,
      provider_subscription_id: String(data.id),
      current_period_end: periodEnd ?? null,
      provider_updated_at: updated,
      updated_at: new Date().toISOString(),
    }),
  });
  if (!up.ok) return new Response("db error", { status: 500 });   // 500 = Lemon Squeezy يعيد المحاولة
  return new Response("ok", { status: 200 });
});
