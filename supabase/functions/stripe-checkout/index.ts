
import { withSupabase } from "npm:@supabase/server@1";

const STRIPE_API = "https://api.stripe.com/v1";
const STRIPE_PRICE_ID = "price_1UqFWXG5W1dKwiDENxr09GWV";

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "authorization, apikey, content-type",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
    },
  });
}

export default {
  fetch: withSupabase(
    { auth: "none" },
    async (req: Request) => {
      if (req.method === "OPTIONS") {
        return json({ ok: true });
      }

      if (req.method !== "POST") {
        return json({ error: "Method not allowed" }, 405);
      }

      const authorization = req.headers.get("Authorization");
      if (!authorization?.startsWith("Bearer ")) {
        return json({ error: "Authentication required" }, 401);
      }

      const accessToken = authorization.slice(7);

      const supabaseUrl = Deno.env.get("SUPABASE_URL");
      const supabaseKey =
        Deno.env.get("SUPABASE_ANON_KEY") ||
        Deno.env.get("SUPABASE_PUBLISHABLE_KEY");

      const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
      const siteUrl = (
        Deno.env.get("SITE_URL") || "http://localhost:5173"
      ).replace(/\/+$/, "");

      if (!supabaseUrl || !supabaseKey || !stripeKey) {
        console.error("Missing Checkout environment variables");
        return json({ error: "Server configuration error" }, 500);
      }

      try {
        const userResponse = await fetch(
          `${supabaseUrl}/auth/v1/user`,
          {
            headers: {
              apikey: supabaseKey,
              Authorization: `Bearer ${accessToken}`,
            },
          },
        );

        if (!userResponse.ok) {
          return json({ error: "Invalid or expired session" }, 401);
        }

        const user = await userResponse.json();

        if (!user?.id) {
          return json({ error: "User not found" }, 401);
        }

        const params = new URLSearchParams();

        params.set("mode", "subscription");
        params.set("line_items[0][price]", STRIPE_PRICE_ID);
        params.set("line_items[0][quantity]", "1");
        params.set("client_reference_id", user.id);
        params.set("metadata[supabase_user_id]", user.id);
        params.set(
          "subscription_data[metadata][supabase_user_id]",
          user.id,
        );

        if (user.email) {
          params.set("customer_email", user.email);
        }

        params.set(
          "success_url",
          `${siteUrl}/?checkout=success&session_id={CHECKOUT_SESSION_ID}#subscription`,
        );
        params.set("cancel_url", `${siteUrl}/#subscription`);

        const stripeResponse = await fetch(
          `${STRIPE_API}/checkout/sessions`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${stripeKey}`,
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: params.toString(),
          },
        );

        const session = await stripeResponse.json();

        if (!stripeResponse.ok) {
          console.error("Stripe Checkout error:", session);
          return json({ error: "Unable to create Checkout session" }, 502);
        }

        if (!session.url) {
          console.error("Stripe returned no Checkout URL");
          return json({ error: "Checkout URL missing" }, 502);
        }

        return json({ url: session.url });
      } catch (error) {
        console.error("Checkout error:", error);
        return json({ error: "Internal server error" }, 500);
      }
    },
  ),
};
