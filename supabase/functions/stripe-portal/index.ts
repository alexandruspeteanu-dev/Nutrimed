// Portalul clientului Stripe: anulare, schimbare card, facturi.
import { admin, cors, currentUser, json, safeOrigin, stripe } from "../_shared/common.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { error: "method" }, 405);
  const user = await currentUser(req);
  if (!user) return json(req, { error: "auth" }, 401);
  let body: { origin?: string } = {};
  try { body = await req.json(); } catch { /* corp gol */ }
  const { data: row } = await admin.from("subscriptions").select("customer_id").eq("user_id", user.id).maybeSingle();
  if (!row?.customer_id) return json(req, { error: "nocustomer" }, 404);
  try {
    const s = await stripe.billingPortal.sessions.create({ customer: row.customer_id, return_url: safeOrigin(body.origin) + "/" });
    return json(req, { url: s.url });
  } catch (e) {
    console.error("portal", e);
    return json(req, { error: "stripe" }, 500);
  }
});
