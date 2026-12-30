// Stripe ne anunță aici ce se întâmplă cu abonamentele. Semnătura e verificată cu STRIPE_WEBHOOK_SECRET.
import Stripe from "npm:stripe@17.7.0";
import { admin, stripe } from "../_shared/common.ts";

const crypto = Stripe.createSubtleCryptoProvider();

async function save(sub: Stripe.Subscription) {
  const customer = typeof sub.customer === "string" ? sub.customer : sub.customer.id;
  let userId = sub.metadata?.user_id ?? "";
  if (!userId) {
    const { data } = await admin.from("subscriptions").select("user_id").eq("customer_id", customer).maybeSingle();
    userId = data?.user_id ?? "";
  }
  if (!userId) { console.warn("webhook: client necunoscut", customer); return; }
  const item = sub.items?.data?.[0];
  // deno-lint-ignore no-explicit-any
  const end = (item as any)?.current_period_end ?? (sub as any).current_period_end ?? null;
  const { error } = await admin.from("subscriptions").upsert({
    user_id: userId,
    customer_id: customer,
    subscription_id: sub.id,
    status: sub.status,
    price_id: item?.price?.id ?? null,
    current_period_end: end ? new Date(end * 1000).toISOString() : null,
    cancel_at_period_end: !!sub.cancel_at_period_end,
    updated_at: new Date().toISOString(),
  });
  // contul a fost șters între timp (abonamentul anulat se încheie mai târziu): nu e o eroare, altfel Stripe reîncearcă zile întregi
  if (error && error.code === "23503") { console.warn("webhook: cont șters", customer); return; }
  if (error) throw error;
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("method", { status: 405 });
  const sig = req.headers.get("stripe-signature") ?? "";
  const body = await req.text();
  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(body, sig, Deno.env.get("STRIPE_WEBHOOK_SECRET") ?? "", undefined, crypto);
  } catch (e) {
    console.warn("webhook: semnătură invalidă", e);
    return new Response("bad signature", { status: 400 });
  }
  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const s = event.data.object as Stripe.Checkout.Session;
        if (s.subscription) {
          const id = typeof s.subscription === "string" ? s.subscription : s.subscription.id;
          await save(await stripe.subscriptions.retrieve(id));
        }
        break;
      }
      case "customer.subscription.created":
      case "customer.subscription.updated":
      case "customer.subscription.deleted":
        await save(event.data.object as Stripe.Subscription);
        break;
    }
    return new Response(JSON.stringify({ received: true }), { headers: { "Content-Type": "application/json" } });
  } catch (e) {
    console.error("webhook", event.type, e);
    // deno-lint-ignore no-explicit-any
    const msg = (e as any)?.message ?? (e as any)?.code ?? String(e);
    return new Response("error: " + String(msg).slice(0, 300), { status: 500 });
  }
});
