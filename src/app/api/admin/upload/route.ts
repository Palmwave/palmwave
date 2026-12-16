import fs from "node:fs";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { isRequestAuthenticated } from "@/lib/adminAuth";
import {
  getUploadsDir,
  sanitizeUploadFilename,
  updateSlotOverride,
} from "@/lib/mediaStore";

export const dynamic = "force-dynamic";

const ALLOWED_TYPES: Record<string, { ext: string; maxBytes: number }> = {
  "image/webp": { ext: "webp", maxBytes: 12 * 1024 * 1024 },
  "image/jpeg": { ext: "jpg", maxBytes: 12 * 1024 * 1024 },
  "image/png": { ext: "png", maxBytes: 12 * 1024 * 1024 },
  "video/mp4": { ext: "mp4", maxBytes: 45 * 1024 * 1024 },
  "video/webm": { ext: "webm", maxBytes: 45 * 1024 * 1024 },
  "audio/mpeg": { ext: "mp3", maxBytes: 25 * 1024 * 1024 },
  "audio/mp3": { ext: "mp3", maxBytes: 25 * 1024 * 1024 },
  "audio/mp4": { ext: "m4a", maxBytes: 25 * 1024 * 1024 },
};

export async function POST(request: NextRequest) {
  if (!(await isRequestAuthenticated())) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Falha ao ler arquivo enviado." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  const slotId = String(formData.get("slotId") || "").trim();
  const field = String(formData.get("field") || "").trim() as
    | "poster"
    | "video"
    | "audio"
    | "";
  const customSlug = String(formData.get("slug") || slotId || "media").trim();

  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "Nenhum arquivo recebido." },
      { status: 400 }
    );
  }

  const spec = ALLOWED_TYPES[file.type];
  if (!spec) {
    return NextResponse.json(
      {
        error: `Formato não suportado (${file.type || "desconhecido"}). Use WebP, JPG, PNG, MP4, WebM ou MP3.`,
      },
      { status: 415 }
    );
  }

  if (file.size > spec.maxBytes) {
    const maxMb = Math.round(spec.maxBytes / 1024 / 1024);
    return NextResponse.json(
      {
        error: `Arquivo muito grande (${(file.size / 1024 / 1024).toFixed(1)} MB). Limite para este tipo: ${maxMb} MB.`,
      },
      { status: 413 }
    );
  }

  const filename = sanitizeUploadFilename(customSlug, spec.ext);
  const uploadsDir = getUploadsDir();
  const destPath = path.join(uploadsDir, filename);

  const arrayBuffer = await file.arrayBuffer();
  fs.writeFileSync(destPath, Buffer.from(arrayBuffer));

  const publicUrl = `/api/media/${filename}`;

  let slots = undefined;
  if (slotId && (field === "poster" || field === "video" || field === "audio")) {
    slots = updateSlotOverride(slotId, { [field]: publicUrl });
    revalidatePath("/");
  }

  return NextResponse.json({
    ok: true,
    url: publicUrl,
    filename,
    sizeBytes: file.size,
    slots,
  });
}
