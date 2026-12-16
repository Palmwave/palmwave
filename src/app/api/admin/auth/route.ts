import { NextResponse, type NextRequest } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  checkRateLimit,
  clearFailedAttempts,
  createSessionToken,
  isAdminConfigured,
  isRequestAuthenticated,
  recordFailedAttempt,
  verifyAdminPassword,
} from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export async function GET() {
  const configured = isAdminConfigured();
  const authenticated = configured ? await isRequestAuthenticated() : false;
  return NextResponse.json({ configured, authenticated });
}

export async function POST(request: NextRequest) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          "Variável ADMIN_PASSWORD ainda não configurada nas Variáveis de Ambiente da Hostinger (mínimo 6 caracteres).",
      },
      { status: 503 }
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "local-client";
  const rl = checkRateLimit(ip);
  if (!rl.allowed) {
    return NextResponse.json(
      {
        error: `Muitas tentativas incorretas. Aguarde ${rl.retrySec}s para tentar novamente.`,
      },
      { status: 429 }
    );
  }

  let body: { password?: string } = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requisição inválida." }, { status: 400 });
  }

  const password = typeof body.password === "string" ? body.password : "";
  if (!verifyAdminPassword(password)) {
    recordFailedAttempt(ip);
    return NextResponse.json({ error: "Senha incorreta." }, { status: 401 });
  }

  clearFailedAttempts(ip);
  const token = createSessionToken();
  const isHttps =
    request.nextUrl.protocol === "https:" ||
    request.headers.get("x-forwarded-proto") === "https";

  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    secure: isHttps,
    sameSite: "strict",
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ADMIN_COOKIE_NAME);
  return res;
}
