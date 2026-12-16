import { NextRequest } from "next/server";
import { SITE, waLink } from "@/lib/config";
import en from "@/locales/en.json";

const TOOLS = [
  {
    name: "get_palmwave_overview",
    description:
      "Get an overview of Palmwave and founder Jhonanthan Phillips, including location, core pillars, and official profiles.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: "get_palmwave_services",
    description:
      "List Palmwave's four core service pillars and frequently asked questions.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: "get_palmwave_contact",
    description:
      "Get verified contact channels (email, WhatsApp link, LinkedIn pages) for Palmwave.",
    inputSchema: {
      type: "object",
      properties: {
        message: {
          type: "string",
          description: "Optional prefilled message for a WhatsApp link.",
        },
      },
      additionalProperties: false,
    },
  },
];

function jsonRpcResult(id: unknown, result: unknown) {
  return new Response(
    JSON.stringify({ jsonrpc: "2.0", id: id ?? null, result }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
}

function jsonRpcError(id: unknown, code: number, message: string, status = 200) {
  return new Response(
    JSON.stringify({
      jsonrpc: "2.0",
      id: id ?? null,
      error: { code, message },
    }),
    {
      status,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
}

export function GET() {
  return new Response(
    JSON.stringify({
      name: "br.com.palmwave/public-mcp",
      version: "1.0.0",
      protocolVersion: "2025-06-18",
      transport: "streamable-http",
      serverCard: `${SITE.siteUrl}/.well-known/mcp/server-card.json`,
      tools: TOOLS.map((t) => t.name),
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
}

export function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Accept, MCP-Protocol-Version",
    },
  });
}

export async function POST(request: NextRequest) {
  let body: { id?: unknown; method?: string; params?: Record<string, unknown> };
  try {
    body = await request.json();
  } catch {
    return jsonRpcError(null, -32700, "Parse error", 400);
  }

  const { id, method, params } = body;

  if (method === "initialize") {
    return jsonRpcResult(id, {
      protocolVersion: "2025-06-18",
      capabilities: {
        tools: { listChanged: false },
        resources: { listChanged: false },
      },
      serverInfo: {
        name: "br.com.palmwave/public-mcp",
        version: "1.0.0",
      },
    });
  }

  if (method === "notifications/initialized") {
    return new Response(null, { status: 202 });
  }

  if (method === "tools/list") {
    return jsonRpcResult(id, { tools: TOOLS });
  }

  if (method === "resources/list") {
    return jsonRpcResult(id, {
      resources: [
        {
          uri: `${SITE.siteUrl}/llms.txt`,
          name: "Palmwave llms.txt",
          mimeType: "text/markdown",
        },
        {
          uri: `${SITE.siteUrl}/llms-full.txt`,
          name: "Palmwave Complete AI Reference",
          mimeType: "text/markdown",
        },
      ],
    });
  }

  if (method === "tools/call") {
    const toolName = String(params?.name || "");
    const args = (params?.arguments as Record<string, unknown>) || {};

    if (toolName === "get_palmwave_overview") {
      return jsonRpcResult(id, {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                brand: SITE.brandName,
                founder: SITE.founderName,
                location: SITE.locationLabel,
                website: SITE.siteUrl,
                linkedinCompany: SITE.linkedinCompany,
                linkedinFounder: SITE.linkedin,
                instagramPersonal: SITE.instagramPersonal,
                email: SITE.email,
                languages: ["en", "pt", "de", "fr", "es", "it", "nl"],
              },
              null,
              2
            ),
          },
        ],
      });
    }

    if (toolName === "get_palmwave_services") {
      return jsonRpcResult(id, {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                pillars: en.pillars.items,
                faq: en.faq.items,
              },
              null,
              2
            ),
          },
        ],
      });
    }

    if (toolName === "get_palmwave_contact") {
      const msg =
        typeof args.message === "string" && args.message.trim()
          ? args.message.trim().slice(0, 500)
          : "Hi Jhonanthan! Connecting via Palmwave MCP.";
      return jsonRpcResult(id, {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                email: SITE.email,
                mailto: `mailto:${SITE.email}`,
                whatsapp: SITE.whatsappDisplay,
                whatsappUrl: waLink(msg),
                linkedinCompany: SITE.linkedinCompany,
                linkedinFounder: SITE.linkedin,
                contactPage: `${SITE.siteUrl}/contact`,
              },
              null,
              2
            ),
          },
        ],
      });
    }

    return jsonRpcError(id, -32602, `Unknown tool: ${toolName}`);
  }

  return jsonRpcError(id, -32601, `Method not found: ${String(method)}`);
}
