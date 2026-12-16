import { SITE } from "@/lib/config";

export const dynamic = "force-dynamic";

export function GET() {
  const enableFuture = process.env.ENABLE_FUTURE_PAGES === "true";
  const baseDisallows = ["Disallow: /painel", "Disallow: /api/admin"];
  const disallowLines = enableFuture
    ? baseDisallows
    : [
        ...baseDisallows,
        "Disallow: /kite-trips",
        "Disallow: /prea-hub",
        "Disallow: /digital-studio",
        "Disallow: /sound-gallery",
      ];

  const aiAndSearchAgents = [
    "*",
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-Web",
    "PerplexityBot",
    "Google-Extended",
    "Googlebot",
    "Bingbot",
    "Applebot-Extended",
  ];

  const blocks = aiAndSearchAgents.map((agent) =>
    [
      `User-Agent: ${agent}`,
      "Allow: /",
      ...disallowLines,
      "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    ].join("\n")
  );

  const body = [
    ...blocks,
    "",
    `Host: ${SITE.siteUrl}`,
    `Sitemap: ${SITE.siteUrl}/sitemap.xml`,
    "",
  ].join("\n\n");

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
