
const RSS_SOURCES = [
  {
    name: "CoinDesk",
    url: "https://www.coindesk.com/arc/outboundfeeds/rss/",
  },
  {
    name: "Cointelegraph",
    url: "https://cointelegraph.com/rss",
  },
  {
    name: "Decrypt",
    url: "https://decrypt.co/feed",
  },
  {
    name: "The Block",
    url: "https://www.theblock.co/rss.xml",
  },
];

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": [
    "authorization",
    "x-client-info",
    "apikey",
    "content-type",
    "x-supabase-client-platform",
    "x-supabase-client-platform-version",
    "x-supabase-client-runtime",
    "x-supabase-client-runtime-version",
  ].join(", "),
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};

function decodeXml(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => {
      const number = Number(code);

      try {
        return Number.isInteger(number) && number >= 0 && number <= 0x10ffff
          ? String.fromCodePoint(number)
          : "";
      } catch {
        return "";
      }
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => {
      const number = parseInt(code, 16);

      try {
        return Number.isInteger(number) && number >= 0 && number <= 0x10ffff
          ? String.fromCodePoint(number)
          : "";
      } catch {
        return "";
      }
    })
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getTag(item: string, tag: string): string {
  const escapedTag = tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const regex = new RegExp(
    `<${escapedTag}(?:\\s[^>]*)?>([\\s\\S]*?)</${escapedTag}\\s*>`,
    "i"
  );

  return item.match(regex)?.[1] ?? "";
}

function parseFeed(xml: string, source: string) {
  const items =
    xml.match(/<item(?:\s[^>]*)?>[\s\S]*?<\/item\s*>/gi) ?? [];

  return items
    .map((item) => {
      const title = decodeXml(getTag(item, "title"));

      const description = decodeXml(
        getTag(item, "description") ||
          getTag(item, "content:encoded") ||
          getTag(item, "summary")
      );

      const link = decodeXml(getTag(item, "link"));

      const pubDate = decodeXml(
        getTag(item, "pubDate") ||
          getTag(item, "published") ||
          getTag(item, "updated")
      );

      if (!title || !link) return null;

      let validUrl = "";

      try {
        const parsedUrl = new URL(link);

        if (
          parsedUrl.protocol === "https:" ||
          parsedUrl.protocol === "http:"
        ) {
          validUrl = parsedUrl.toString();
        }
      } catch {
        return null;
      }

      if (!validUrl) return null;

      return {
        title,
        url: validUrl,
        description,
        publishedAt: pubDate,
        source,
      };
    })
    .filter((article): article is NonNullable<typeof article> => article !== null);
}

async function fetchFeed(feed: (typeof RSS_SOURCES)[number]) {
  const response = await fetch(feed.url, {
    method: "GET",
    headers: {
      Accept: "application/rss+xml, application/xml, text/xml, */*",
      "User-Agent": "CoinPilot News Reader/1.0",
    },
    signal: AbortSignal.timeout(12000),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const xml = await response.text();

  if (!xml || !xml.trim()) {
    throw new Error("Empty RSS response");
  }

  const articles = parseFeed(xml, feed.name);

  if (articles.length === 0) {
    throw new Error("No valid RSS articles found");
  }

  return articles;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      status: 200,
      headers: corsHeaders,
    });
  }

  if (req.method !== "GET") {
    return Response.json(
      { error: "Method not allowed" },
      {
        status: 405,
        headers: {
          ...corsHeaders,
          Allow: "GET, OPTIONS",
        },
      }
    );
  }

  try {
    const results = await Promise.allSettled(
      RSS_SOURCES.map((feed) => fetchFeed(feed))
    );

    const articles = results
      .filter(
        (
          result
        ): result is PromiseFulfilledResult<
          Awaited<ReturnType<typeof fetchFeed>>
        > => result.status === "fulfilled"
      )
      .flatMap((result) => result.value)
      .sort((a, b) => {
        const dateA = Date.parse(a.publishedAt) || 0;
        const dateB = Date.parse(b.publishedAt) || 0;

        return dateB - dateA;
      })
      .slice(0, 60);

    const sources = RSS_SOURCES.map((feed, index) => {
      const result = results[index];

      return {
        name: feed.name,
        available: result.status === "fulfilled",
        error:
          result.status === "rejected"
            ? String(result.reason?.message || result.reason || "Unknown error")
            : null,
      };
    });

    const sourcesAvailable = sources.filter(
      (source) => source.available
    ).length;

    if (articles.length === 0) {
      return Response.json(
        {
          error: "All news sources are currently unavailable.",
          articles: [],
          total: 0,
          sourcesAvailable: 0,
          sources,
          updatedAt: new Date().toISOString(),
        },
        {
          status: 502,
          headers: {
            ...corsHeaders,
            "Cache-Control": "no-store",
          },
        }
      );
    }

    return Response.json(
      {
        articles,
        total: articles.length,
        sourcesAvailable,
        sources,
        updatedAt: new Date().toISOString(),
      },
      {
        status: 200,
        headers: {
          ...corsHeaders,
          "Cache-Control": "public, max-age=300",
        },
      }
    );
  } catch (error) {
    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "News request failed",
        articles: [],
        total: 0,
      },
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Cache-Control": "no-store",
        },
      }
    );
  }
});
