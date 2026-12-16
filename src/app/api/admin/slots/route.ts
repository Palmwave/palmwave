import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { isRequestAuthenticated } from "@/lib/adminAuth";
import {
  getMediaStorageDir,
  getResolvedMediaMap,
  updateSlotOverride,
} from "@/lib/mediaStore";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isRequestAuthenticated())) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  return NextResponse.json({
    slots: getResolvedMediaMap(),
    storageDir: getMediaStorageDir(),
  });
}

export async function POST(request: NextRequest) {
  if (!(await isRequestAuthenticated())) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  let body: {
    slotId?: string;
    reset?: boolean;
    poster?: string;
    video?: string;
    audio?: string;
    badge?: string;
  } = {};

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  if (!body.slotId || typeof body.slotId !== "string") {
    return NextResponse.json(
      { error: "Campo slotId é obrigatório." },
      { status: 400 }
    );
  }

  try {
    const slots = body.reset
      ? updateSlotOverride(body.slotId, null)
      : updateSlotOverride(body.slotId, {
          ...(body.poster !== undefined ? { poster: body.poster } : {}),
          ...(body.video !== undefined ? { video: body.video } : {}),
          ...(body.audio !== undefined ? { audio: body.audio } : {}),
          ...(body.badge !== undefined ? { badge: body.badge } : {}),
        });

    revalidatePath("/");
    return NextResponse.json({ ok: true, slots });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Erro ao salvar slot." },
      { status: 400 }
    );
  }
}
