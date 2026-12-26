
import { withSupabase } from "npm:@supabase/server@1";

const STRIPE_API = "https://api.stripe.com/v1";
const SIGNATURE_TOLERANCE_SECONDS = 300;

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function verifyStripeSignature(
  body: string,
  signature: string,
  secret: string,
): Promise<boolean> {
  const parts = signature.split(",");
  const timestamp = parts.find((p) => p.startsWith("t="))?.slice(2);
  const signatures = parts
    .filter((p) => p.startsWith("v1="))
    .map((p) => p.slice(3));

  if (!timestamp || signatures.length === 0) return false;

  const timestampNumber = Number(timestamp);
  if (!Number.isFinite(timestampNumber)) return false;

  if (
    Math.abs(Date.now() / 1000 - timestampNumber) >
    SIGNATURE_TOLERANCE_SECONDS
  ) return false;

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );

  const digest = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(`${timestamp}.${body}`),
  );

  const expected = toHex(digest);

  return signatures.some((candidate) =>
    constantTimeEqual(candidate, expected)
  );
}

async function stripeRequest(
  path: string,
  secretKey: string,
): Promise<any> {
  const response = await fetch(`${STRIPE_API}${path}`, {
    headers: { Authorization: `Bearer ${secretKey}` },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      `Stripe API error ${response.status}: ${JSON.stringify(data)}`,
    );
  }

  return data;
}

function getSubscriptionId(value: any): string | null {
  if (typeof value === "string") return value;
  if (value && typeof value.id === "string") return value.id;
  return null;
}

function mapSubscriptionStatus(status: string): string {
  if (status === "active" || status === "trialing") return "active";
  if (status === "canceled") return "canceled";
  if (status === "past_due" || status === "unpaid") return "past_due";
  return "incomplete";
}

function unixToIso(value: unknown): string | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  return new Date(value * 1000).toISOString();
}

async function supabaseRequest(
  table: string,
  body: Record<string, unknown>,
  conflict: string,
  supabaseUrl: string,
  serviceKey: string,
): Promise<void> {
  const response = await fetch(
    `${supabaseUrl}/rest/v1/${table}?on_conflict=${conflict}`,
    {
      method: "POST",
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates,return=minimal",
      },
      body: JSON.stringify(body),
    },
  );

  if (!response.ok) {
    throw new Error(
      `Supabase ${table} error ${response.status}: ${await response.text()}`,
    );
  }
}

async function getCustomerUserId(
  customerId: string | null,
  stripeKey: string,
): Promise<string | null> {
  if (!customerId) return null;

  const customer = await stripeRequest(
    `/customers/${encodeURIComponent(customerId)}`,
    stripeKey,
  );

  return customer.metadata?.supabase_user_id || null;
}

async function saveSubscription(
  subscription: any,
  stripeKey: string,
  supabaseUrl: string,
  serviceKey: string,
): Promise<void> {
  const customerId =
    typeof subscription.customer === "string"
      ? subscription.customer
      : subscription.customer?.id ?? null;

  const userId =
    subscription.metadata?.supabase_user_id ||
    await getCustomerUserId(customerId, stripeKey);

  if (!userId) {
    console.error("Subscription has no Supabase user ID:", subscription.id);
    return;
  }

  const status = mapSubscriptionStatus(
    subscription.status || "incomplete",
  );

  const item = subscription.items?.data?.[0];

  await supabaseRequest(
    "subscriptions",
    {
      user_id: userId,
      plan: status === "active" ? "premium" : "free",
      status,
      billing_provider: "stripe",
      provider_customer_id: customerId,
      provider_subscription_id: subscription.id,
      current_period_start: unixToIso(
        subscription.current_period_start ?? item?.current_period_start,
      ),
      current_period_end: unixToIso(
        subscription.current_period_end ?? item?.current_period_end,
      ),
      cancel_at_period_end: Boolean(subscription.cancel_at_period_end),
      updated_at: new Date().toISOString(),
    },
    "user_id",
    supabaseUrl,
    serviceKey,
  );
}

async function saveInvoice(
  invoice: any,
  paymentStatus: "succeeded" | "failed",
  stripeKey: string,
  supabaseUrl: string,
  serviceKey: string,
): Promise<void> {
  const parentSubscription =
    invoice.parent?.subscription_details?.subscription ??
    invoice.subscription ??
    null;

  const subscriptionId = getSubscriptionId(parentSubscription);

  let userId =
    invoice.metadata?.supabase_user_id ||
    invoice.parent?.subscription_details?.metadata?.supabase_user_id ||
    null;

  if (!userId && subscriptionId) {
    const subscription = await stripeRequest(
      `/subscriptions/${encodeURIComponent(subscriptionId)}`,
      stripeKey,
    );

    userId =
      subscription.metadata?.supabase_user_id ||
      await getCustomerUserId(
        typeof subscription.customer === "string"
          ? subscription.customer
          : subscription.customer?.id ?? null,
        stripeKey,
      );
  }

  if (!userId) {
    userId = await getCustomerUserId(
      typeof invoice.customer === "string"
        ? invoice.customer
        : invoice.customer?.id ?? null,
      stripeKey,
    );
  }

  if (!userId) {
    console.error("Invoice has no Supabase user ID:", invoice.id);
    return;
  }

  const amount = paymentStatus === "succeeded"
    ? (invoice.amount_paid ?? invoice.amount_due ?? 0)
    : (invoice.amount_due ?? invoice.amount_remaining ?? 0);

  await supabaseRequest(
    "subscription_payments",
    {
      user_id: userId,
      provider: "stripe",
      provider_payment_id: invoice.id,
      amount: amount / 100,
      currency: (invoice.currency || "eur").toUpperCase(),
      status: paymentStatus,
    },
    "provider_payment_id",
    supabaseUrl,
    serviceKey,
  );
}

async function handleStripeEvent(
  event: any,
  stripeKey: string,
  supabaseUrl: string,
  serviceKey: string,
): Promise<void> {
  const object = event.data?.object;

  switch (event.type) {
    case "checkout.session.completed": {
      if (object?.mode !== "subscription") {
        console.log("Ignoring non-subscription checkout:", object?.id);
        return;
      }

      const subscriptionId = getSubscriptionId(object.subscription);
      if (!subscriptionId) return;

      const subscription = await stripeRequest(
        `/subscriptions/${encodeURIComponent(subscriptionId)}`,
        stripeKey,
      );

      await saveSubscription(
        subscription,
        stripeKey,
        supabaseUrl,
        serviceKey,
      );
      break;
    }

    case "customer.subscription.created":
    case "customer.subscription.updated":
    case "customer.subscription.deleted":
      await saveSubscription(object, stripeKey, supabaseUrl, serviceKey);
      break;

    case "invoice.paid":
      await saveInvoice(
        object,
        "succeeded",
        stripeKey,
        supabaseUrl,
        serviceKey,
      );
      break;

    case "invoice.payment_failed":
      await saveInvoice(
        object,
        "failed",
        stripeKey,
        supabaseUrl,
        serviceKey,
      );
      break;

    default:
      console.log("Ignored Stripe event:", event.type);
  }
}

export default {
  fetch: withSupabase(
    { auth: "none" },
    async (req: Request) => {
      if (req.method === "OPTIONS") {
        return new Response("ok", {
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "stripe-signature, content-type",
          },
        });
      }

      if (req.method !== "POST") {
        return json({ error: "Method not allowed" }, 405);
      }

      const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
      const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET");
      const supabaseUrl = Deno.env.get("SUPABASE_URL");
      const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

      if (!stripeKey || !webhookSecret || !supabaseUrl || !serviceKey) {
        console.error("Missing required server environment variables");
        return json({ error: "Server configuration error" }, 500);
      }

      const signature = req.headers.get("stripe-signature");

      if (!signature) {
        return json({ error: "Missing Stripe signature" }, 400);
      }

      const rawBody = await req.text();

      const valid = await verifyStripeSignature(
        rawBody,
        signature,
        webhookSecret,
      );

      if (!valid) {
        return json({ error: "Invalid Stripe signature" }, 400);
      }

      let event: any;

      try {
        event = JSON.parse(rawBody);
      } catch {
        return json({ error: "Invalid JSON" }, 400);
      }

      try {
        await handleStripeEvent(
          event,
          stripeKey,
          supabaseUrl,
          serviceKey,
        );

        return json({ received: true });
      } catch (error) {
        console.error("Stripe webhook processing failed:", error);
        return json({ error: "Webhook processing failed" }, 500);
      }
    },
  ),
};

