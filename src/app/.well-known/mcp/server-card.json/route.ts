import { SITE } from "@/lib/config";

export function GET() {
  const card = {
    $schema:
      "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
    version: "1.0",
    protocolVersion: "2025-06-18",
    name: "br.com.palmwave/public-mcp",
    serverInfo: {
      name: "br.com.palmwave/public-mcp",
      title: "Palmwave • Jhonanthan Phillips Public MCP",
      version: "1.0.0",
    },
    description:
      "Public read-only MCP server for Palmwave — full-stack web & AI studio, kitesurfing coaching, and Preá / Jericoacoara ecosystem hub.",
    endpoint: `${SITE.siteUrl}/api/mcp`,
    transport: {
      type: "streamable-http",
      url: `${SITE.siteUrl}/api/mcp`,
    },
    capabilities: {
      tools: true,
      resources: true,
      prompts: false,
    },
    authentication: {
      required: false,
    },
    iconUrl: `${SITE.siteUrl}/brand/palmwave-icon.png`,
    documentationUrl: `${SITE.siteUrl}/llms.txt`,
  };

  return new Response(JSON.stringify(card, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
