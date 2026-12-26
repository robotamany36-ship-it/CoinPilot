
import { createClient } from "npm:@supabase/supabase-js@2";
import * as webpush from "npm:web-push@3.6.7";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-cron-secret",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return Response.json(
      { error: "Method not allowed" },
      { status: 405, headers: corsHeaders }
    );
  }

  const cronSecret = Deno.env.get("PRICE_ALERT_CRON_SECRET");

  if (!cronSecret || req.headers.get("x-cron-secret") !== cronSecret) {
    return Response.json(
      { error: "Unauthorized" },
      { status: 401, headers: corsHeaders }
    );
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const publicKey = Deno.env.get("VAPID_PUBLIC_KEY");
    const privateKey = Deno.env.get("VAPID_PRIVATE_KEY");
    const subject = Deno.env.get("VAPID_SUBJECT");

    if (!supabaseUrl || !serviceKey || !publicKey || !privateKey || !subject) {
      throw new Error("Missing required environment variables");
    }

    // SAFE VAPID DIAGNOSTICS: never log key values.
    console.log("VAPID format diagnostics", {
      publicLength: publicKey.length,
      publicBase64Url: /^[A-Za-z0-9_-]+$/.test(publicKey),
      publicExpectedLength: publicKey.length === 87,
      privateLength: privateKey.length,
      privateBase64Url: /^[A-Za-z0-9_-]+$/.test(privateKey),
      privateExpectedLength: privateKey.length === 43,
    });

    const supabase = createClient(supabaseUrl, serviceKey);

    const { data: alerts, error: alertsError } = await supabase
      .from("price_alerts")
      .select("*")
      .eq("notified", false);

    if (alertsError) throw alertsError;

    if (!alerts?.length) {
      return Response.json(
        { checked: 0, reached: 0, sent: 0 },
        { headers: corsHeaders }
      );
    }

    const { data: subscriptions, error: subscriptionsError } =
      await supabase
        .from("push_subscriptions")
        .select("id, user_id, endpoint, subscription");

    if (subscriptionsError) throw subscriptionsError;

    if (!subscriptions?.length) {
      return Response.json(
        {
          checked: alerts.length,
          reached: 0,
          sent: 0,
          message: "No subscriptions",
        },
        { headers: corsHeaders }
      );
    }

    webpush.setVapidDetails(subject, publicKey, privateKey);

    const coinIds = [...new Set(alerts.map((a) => a.coin_id))];

    const currencies = [
      ...new Set(
        alerts.map((a) => String(a.currency || "eur").toLowerCase())
      ),
    ];

    const params = new URLSearchParams({
      ids: coinIds.join(","),
      vs_currencies: currencies.join(","),
    });

    const apiKey = Deno.env.get("COINGECKO_API_KEY");
    const headers: Record<string, string> = {};

    if (apiKey) {
      headers["x-cg-demo-api-key"] = apiKey;
    }

    const priceResponse = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?${params}`,
      { headers }
    );

    if (!priceResponse.ok) {
      throw new Error(`CoinGecko error: ${priceResponse.status}`);
    }

    const prices = await priceResponse.json();

    let sent = 0;
    let reached = 0;

    for (const alert of alerts) {
      const currency = String(alert.currency || "eur").toLowerCase();
      const currentPrice = prices[alert.coin_id]?.[currency];

      if (typeof currentPrice !== "number") continue;

      const target = Number(alert.target_price);

      const isReached =
        alert.condition === "above"
          ? currentPrice >= target
          : currentPrice <= target;

      if (!isReached) continue;

      reached++;

      const userSubscriptions = subscriptions.filter(
        (sub) => sub.user_id === alert.user_id
      );

      if (!userSubscriptions.length) continue;

      let delivered = false;

      for (const sub of userSubscriptions) {
        try {
          await webpush.sendNotification(
            sub.subscription,
            JSON.stringify({
              title: `CoinPilot: ${alert.coin_name}`,
              body: `${String(alert.symbol).toUpperCase()} достиг целевой цены ${target} ${currency.toUpperCase()}. Текущая цена: ${currentPrice}.`,
              url: "/#alerts",
              tag: `price-alert-${alert.id}`,
            })
          );

          delivered = true;
          sent++;
        } catch (error) {
          const statusCode = (
            error as { statusCode?: number }
          ).statusCode;

          if (statusCode === 404 || statusCode === 410) {
            const { error: deleteError } = await supabase
              .from("push_subscriptions")
              .delete()
              .eq("id", sub.id);

            if (deleteError) {
              console.error("Subscription deletion error:", deleteError);
            }
          } else {
            console.error("Push delivery error:", error);
          }
        }
      }

      if (delivered) {
        const { error: updateError } = await supabase
          .from("price_alerts")
          .update({ notified: true })
          .eq("id", alert.id)
          .eq("user_id", alert.user_id);

        if (updateError) {
          console.error("Alert update error:", updateError);
        }
      }
    }

    return Response.json(
      {
        checked: alerts.length,
        reached,
        sent,
      },
      { headers: corsHeaders }
    );
  } catch (error) {
    console.error("Price push error:", error);

    return Response.json(
      {
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500, headers: corsHeaders }
    );
  }
});
