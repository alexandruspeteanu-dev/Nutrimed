// Comun pentru funcțiile Stripe. Cheile vin doar din secretele Supabase, niciodată din cod.
import Stripe from "npm:stripe@17.7.0";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

export const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") ?? "", {
  httpClient: Stripe.createFetchHttpClient(),
});
export const admin = createClient(
  Deno.env.get("SUPABASE_URL") ?? "",
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
  { auth: { persistSession: false } },
);

// Doar prețurile noastre pot fi cumpărate (lunar 17,99 și anual 119,99, prețurile de lansare)
export const PRICES = (Deno.env.get("STRIPE_PRICES") ??
  "price_1Ut5AeRrFdh0MJw3gE9Ae1lM,price_1Ut5DORrFdh0MJw3ocjaXvq0").split(",").map((s) => s.trim());

// Adresele de unde poate porni plata și unde se întoarce utilizatorul
const ORIGINS = [
  "https://cosmobitebudget.ro",
  "https://www.cosmobitebudget.ro",
  "https://cosmobitebudget.alexandru-speteanu.workers.dev",
  "http://localhost:8765",
];
export function cors(req: Request): Record<string, string> {
  const o = req.headers.get("origin") ?? "";
  return {
    "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0],
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}
export function safeOrigin(o: unknown): string {
  return typeof o === "string" && ORIGINS.includes(o) ? o : ORIGINS[0];
}
export function json(req: Request, body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors(req), "Content-Type": "application/json" },
  });
}
// Utilizatorul conectat, din tokenul trimis de aplicație
export async function currentUser(req: Request) {
  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token) return null;
  const { data, error } = await admin.auth.getUser(token);
  return error ? null : data.user;
}
