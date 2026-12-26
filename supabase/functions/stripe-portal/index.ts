const STRIPE_API = "https://api.stripe.com/v1";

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
  async fetch(req: Request) {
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
    const anonKey =
      Deno.env.get("SUPABASE_ANON_KEY") ||
      Deno.env.get("SUPABASE_PUBLISHABLE_KEY");

    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");

    const siteUrl = (
      Deno.env.get("SITE_URL") || "http://localhost:5173"
    ).replace(/\/+$/, "");

    const portalConfiguration = Deno.env.get(
      "STRIPE_PORTAL_CONFIGURATION_ID",
    );

    if (!supabaseUrl || !anonKey || !serviceKey || !stripeKey) {
      console.error("Missing Stripe Portal environment variables");
      return json({ error: "Server configuration error" }, 500);
    }

    try {
      // Verify the logged-in user.
      const userResponse = await fetch(
        `${supabaseUrl}/auth/v1/user`,
        {
          headers: {
            apikey: anonKey,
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

      // Find this user's Stripe customer.
      const query = new URLSearchParams({
        select: "provider_customer_id,status",
        user_id: `eq.${user.id}`,
        limit: "1",
      });

      const subscriptionResponse = await fetch(
        `${supabaseUrl}/rest/v1/subscriptions?${query}`,
        {
          headers: {
            apikey: serviceKey,
            Authorization: `Bearer ${serviceKey}`,
          },
        },
      );

      if (!subscriptionResponse.ok) {
        console.error(
          "Subscription lookup failed:",
          await subscriptionResponse.text(),
        );
        return json({ error: "Unable to find subscription" }, 500);
      }

      const subscriptions = await subscriptionResponse.json();
      const subscription = subscriptions?.[0];

      if (!subscription?.provider_customer_id) {
        return json({ error: "Stripe customer not found" }, 404);
      }

      if (subscription.status !== "active") {
        return json({ error: "No active subscription" }, 403);
      }

      // Create Stripe Billing Portal session.
      const params = new URLSearchParams();

      params.set("customer", subscription.provider_customer_id);
      params.set("return_url", `${siteUrl}/#subscription`);

      if (portalConfiguration) {
        params.set("configuration", portalConfiguration);
      }

      const stripeResponse = await fetch(
        `${STRIPE_API}/billing_portal/sessions`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${stripeKey}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: params.toString(),
        },
      );

      const portalSession = await stripeResponse.json();

      if (!stripeResponse.ok) {
        console.error("Stripe Portal error:", portalSession);
        return json({ error: "Unable to create billing portal" }, 502);
      }

      if (!portalSession.url) {
        return json({ error: "Billing Portal URL missing" }, 502);
      }

      return json({ url: portalSession.url });
    } catch (error) {
      console.error("Stripe Portal error:", error);
      return json({ error: "Internal server error" }, 500);
    }
  },
};