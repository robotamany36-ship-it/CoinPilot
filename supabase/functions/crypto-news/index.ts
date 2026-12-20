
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
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};

function decodeXml(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) =>
      String.fromCodePoint(Number(code))
    )
    .replace(/&#x([0-9a-f]+);/gi, (_, code) =>
      String.fromCodePoint(parseInt(code, 16))
    )
    .replace(/\s+/g, " ")
    .trim();
}

function getTag(item: string, tag: string): string {
  const regex = new RegExp(
    `<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}\\s*>`,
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
          getTag(item, "content:encoded")
      );

      const link = decodeXml(getTag(item, "link"));
      const pubDate = decodeXml(getTag(item, "pubDate"));

      return {
        title,
        url: link,
        description,
        publishedAt: pubDate,
        source,
      };
    })
    .filter((article) => article.title && article.url);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: corsHeaders,
    });
  }

  try {
    const results = await Promise.allSettled(
      RSS_SOURCES.map(async (feed) => {
        const response = await fetch(feed.url, {
          headers: {
            Accept: "application/rss+xml, application/xml, text/xml",
            "User-Agent": "CoinPilot News Reader/1.0",
          },
          signal: AbortSignal.timeout(12000),
        });

        if (!response.ok) {
          throw new Error(
            `${feed.name}: HTTP ${response.status}`
          );
        }

        const xml = await response.text();
        const articles = parseFeed(xml, feed.name);

        if (articles.length === 0) {
          throw new Error(
            `${feed.name}: no RSS articles found`
          );
        }

        return articles;
      })
    );

    const articles = results
      .filter(
        (
          result
        ): result is PromiseFulfilledResult<
          ReturnType<typeof parseFeed>
        > => result.status === "fulfilled"
      )
      .flatMap((result) => result.value)
      .sort((a, b) => {
        const dateA = Date.parse(a.publishedAt) || 0;
        const dateB = Date.parse(b.publishedAt) || 0;
        return dateB - dateA;
      })
      .slice(0, 60);

    const sourcesAvailable = results.filter(
      (result) => result.status === "fulfilled"
    ).length;

    if (articles.length === 0) {
      return Response.json(
        {
          error: "All news sources are currently unavailable.",
          articles: [],
          total: 0,
          sourcesAvailable: 0,
        },
        {
          status: 502,
          headers: corsHeaders,
        }
      );
    }

    return Response.json(
      {
        articles,
        total: articles.length,
        sourcesAvailable,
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
      },
      {
        status: 500,
        headers: corsHeaders,
      }
    );
  }
});
