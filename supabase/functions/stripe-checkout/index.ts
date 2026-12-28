// Pornește plata unui abonament: creează (o singură dată) clientul Stripe și pagina de plată.
import { admin, cors, currentUser, json, PRICES, safeOrigin, stripe } from "../_shared/common.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { error: "method" }, 405);
  const user = await currentUser(req);
  if (!user) return json(req, { error: "auth" }, 401);
  let body: { price?: string; origin?: string; lang?: string } = {};
  try { body = await req.json(); } catch { /* corp gol */ }
  if (!body.price || !PRICES.includes(body.price)) return json(req, { error: "price" }, 400);
  const origin = safeOrigin(body.origin);
  try {
    const { data: row } = await admin.from("subscriptions")
      .select("customer_id,status,current_period_end").eq("user_id", user.id).maybeSingle();
    if (row && ["active", "trialing"].includes(row.status ?? "") &&
        row.current_period_end && new Date(row.current_period_end) > new Date()) {
      return json(req, { error: "already" }, 409);
    }
    let customer = row?.customer_id ?? null;
    if (!customer) {
      const c = await stripe.customers.create({ email: user.email ?? undefined, metadata: { user_id: user.id } });
      customer = c.id;
      const { error: upErr } = await admin.from("subscriptions").upsert({ user_id: user.id, customer_id: customer, updated_at: new Date().toISOString() });
      if (upErr) console.error("checkout: nu pot salva clientul", upErr);
    }
    const locale = ["ro", "en", "pt"].includes(body.lang ?? "") ? body.lang : "auto";
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer,
      client_reference_id: user.id,
      line_items: [{ price: body.price, quantity: 1 }],
      subscription_data: { metadata: { user_id: user.id } },
      success_url: origin + "/?abonament=ok",
      cancel_url: origin + "/?abonament=anulat",
      // deno-lint-ignore no-explicit-any
      locale: locale as any,
    });
    return json(req, { url: session.url });
  } catch (e) {
    console.error("checkout", e);
    return json(req, { error: "stripe" }, 500);
  }
});
