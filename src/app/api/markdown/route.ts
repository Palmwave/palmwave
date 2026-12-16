import fs from "node:fs";
import path from "node:path";
import { NextRequest } from "next/server";
import { SITE } from "@/lib/config";

const PAGE_MAP: Record<string, () => string> = {
  "/about": () => `# About Palmwave & Jhonanthan Phillips

> Connecting People, Business & Experiences — From Preá & Jericoacoara (Ceará, Brazil) to the World.

- **Organization:** ${SITE.brandName}
- **Founder:** ${SITE.founderName} (Universidade Federal do Ceará — UFC)
- **Location:** ${SITE.locationLabel}
- **Official Website:** ${SITE.siteUrl}
- **LinkedIn (Company):** ${SITE.linkedinCompany}
- **LinkedIn (Founder):** ${SITE.linkedin}
- **Email:** ${SITE.email}
- **WhatsApp:** ${SITE.whatsappDisplay}
`,
  "/contact": () => `# Contact Palmwave & Jhonanthan Phillips

- **Email:** [contato@palmwave.com.br](mailto:${SITE.email})
- **WhatsApp:** [${SITE.whatsappDisplay}](https://wa.me/${SITE.whatsapp})
- **LinkedIn (Palmwave):** [${SITE.linkedinCompany}](${SITE.linkedinCompany})
- **LinkedIn (Founder):** [${SITE.linkedin}](${SITE.linkedin})
- **Instagram (Personal):** [${SITE.instagramPersonalHandle}](${SITE.instagramPersonal})
- **Location:** ${SITE.locationLabel}
`,
  "/privacy": () => `# Privacy Policy — Palmwave

Palmwave (${SITE.siteUrl}) does not use invasive third-party advertising trackers or cross-site cookies. Only a local language preference (\`lang\`) is stored in \`localStorage\`. Contact inquiries are voluntarily sent by the visitor via WhatsApp or email to ${SITE.email}.
`,
  "/terms": () => `# Terms of Use — Palmwave

Content published on ${SITE.siteUrl} is owned by ${SITE.brandName} / ${SITE.founderName} (${SITE.locationLabel}). Service scopes and pricing are agreed upon separately in writing. Contact: ${SITE.email}.
`,
};

export function GET(request: NextRequest) {
  const requestedPath = request.nextUrl.searchParams.get("path") || "/";

  let markdown: string;
  if (PAGE_MAP[requestedPath]) {
    markdown = PAGE_MAP[requestedPath]();
  } else {
    const llmsPath = path.join(process.cwd(), "public", "llms-full.txt");
    markdown = fs.existsSync(llmsPath)
      ? fs.readFileSync(llmsPath, "utf-8")
      : `# ${SITE.brandName}\n\n${SITE.siteUrl}\n`;
  }

  return new Response(markdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Cache-Control": "public, max-age=300",
      Link: '</llms.txt>; rel="describedby"; type="text/markdown", </llms-full.txt>; rel="alternate"; type="text/markdown", </.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json"',
    },
  });
}
