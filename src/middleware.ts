import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Phase 2 pages are built but hidden in production until ENABLE_FUTURE_PAGES=true.
const FUTURE = ["/kite-trips", "/prea-hub", "/digital-studio", "/sound-gallery"];

export function middleware(req: NextRequest) {
  const isFuture = FUTURE.some((p) => req.nextUrl.pathname === p || req.nextUrl.pathname.startsWith(p + "/"));
  const enabled = process.env.NODE_ENV !== "production" || process.env.ENABLE_FUTURE_PAGES === "true";
  if (isFuture && !enabled) return NextResponse.rewrite(new URL("/_not-found", req.url), { status: 404 });
  return NextResponse.next();
}

export const config = { matcher: ["/kite-trips/:path*", "/prea-hub/:path*", "/digital-studio/:path*", "/sound-gallery/:path*"] };
