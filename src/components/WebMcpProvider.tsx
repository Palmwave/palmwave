"use client";

import { useEffect } from "react";
import { SITE, waLink } from "@/lib/config";
import en from "@/locales/en.json";

interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: { readOnlyHint?: boolean };
  execute: (args: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContextLike {
  registerTool?: (
    tool: WebMcpToolDefinition,
    options?: { signal?: AbortSignal }
  ) => Promise<void> | void;
  provideContext?: (ctx: { tools: WebMcpToolDefinition[] }) => Promise<void> | void;
}

export default function WebMcpProvider() {
  useEffect(() => {
    const docCtx = (document as Document & { modelContext?: ModelContextLike })
      .modelContext;
    const navCtx = (navigator as Navigator & { modelContext?: ModelContextLike })
      .modelContext;
    const ctx = docCtx ?? navCtx;
    if (!ctx) return;

    const controller = new AbortController();

    const tools: WebMcpToolDefinition[] = [
      {
        name: "get_palmwave_services",
        description:
          "Return Palmwave's core digital, AI, kitesurfing, Preá local guidance, and music services.",
        inputSchema: { type: "object", properties: {} },
        annotations: { readOnlyHint: true },
        execute: () => ({
          brand: SITE.brandName,
          founder: SITE.founderName,
          location: SITE.locationLabel,
          pillars: en.pillars.items,
        }),
      },
      {
        name: "get_palmwave_contact",
        description:
          "Return verified contact channels and a prefilled WhatsApp briefing link for Palmwave.",
        inputSchema: {
          type: "object",
          properties: {
            topic: {
              type: "string",
              description: "Brief topic or inquiry summary.",
            },
          },
        },
        annotations: { readOnlyHint: true },
        execute: (args) => {
          const topic =
            typeof args?.topic === "string" && args.topic.trim()
              ? args.topic.trim().slice(0, 300)
              : "Hello Jhonanthan! I would like to connect with Palmwave.";
          return {
            email: SITE.email,
            whatsapp: SITE.whatsappDisplay,
            whatsappUrl: waLink(topic),
            linkedinCompany: SITE.linkedinCompany,
            linkedinFounder: SITE.linkedin,
            contactPage: `${SITE.siteUrl}/contact`,
          };
        },
      },
    ];

    if (typeof ctx.registerTool === "function") {
      for (const tool of tools) {
        try {
          void ctx.registerTool(tool, { signal: controller.signal });
        } catch {
          // Ignore browsers with incompatible experimental signatures
        }
      }
    } else if (typeof ctx.provideContext === "function") {
      try {
        void ctx.provideContext({ tools });
      } catch {
        // Ignore browsers with incompatible experimental signatures
      }
    }

    return () => controller.abort();
  }, []);

  return null;
}
