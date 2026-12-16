import { NextResponse, type NextRequest } from "next/server";

const NEGOTIABLE_PATHS = new Set(["/", "/about", "/contact", "/privacy", "/terms"]);

const LINK_HEADER =
  '</llms.txt>; rel="describedby"; type="text/markdown", </llms-full.txt>; rel="alternate"; type="text/markdown", </.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json"';

function prefersMarkdown(acceptHeader: string): boolean {
  if (!acceptHeader) return false;
  const lower = acceptHeader.toLowerCase();
  if (!lower.includes("text/markdown")) return false;
  if (!lower.includes("text/html")) return true;

  const parseQ = (mime: string): number => {
    const part = lower
      .split(",")
      .map((s) => s.trim())
      .find((s) => s.startsWith(mime));
    if (!part) return 0;
    const match = part.match(/;\s*q=([0-9.]+)/);
    return match ? Number.parseFloat(match[1]) : 1;
  };

  return parseQ("text/markdown") >= parseQ("text/html");
}

export function middleware(request: NextRequest) {
  const { pathname, hostname, protocol } = request.nextUrl;
  const isHttps =
    protocol === "https:" ||
    request.headers.get("x-forwarded-proto") === "https";
  const isLocal = hostname === "localhost" || hostname === "127.0.0.1";

  if (NEGOTIABLE_PATHS.has(pathname)) {
    const accept = request.headers.get("accept") || "";
    if (prefersMarkdown(accept)) {
      const url = request.nextUrl.clone();
      url.pathname = "/api/markdown";
      url.searchParams.set("path", pathname);
      return NextResponse.rewrite(url);
    }

    const response = NextResponse.next();
    response.headers.set("Link", LINK_HEADER);
    response.headers.append("Vary", "Accept");
    if (isHttps && !isLocal) {
      response.headers.set(
        "Strict-Transport-Security",
        "max-age=63072000; includeSubDomains; preload"
      );
    }
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/about", "/contact", "/privacy", "/terms"],
};
