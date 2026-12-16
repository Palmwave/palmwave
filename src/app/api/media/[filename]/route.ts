import fs from "node:fs";
import path from "node:path";
import type { NextRequest } from "next/server";
import { getUploadsDir } from "@/lib/mediaStore";

export const dynamic = "force-dynamic";

const MIME_MAP: Record<string, string> = {
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mp3": "audio/mpeg",
  ".m4a": "audio/mp4",
};

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;

  // Strict filename allowlist: prevents any path traversal
  if (!filename || !/^[a-z0-9][a-z0-9._-]{0,120}$/i.test(filename)) {
    return new Response("Not found", { status: 404 });
  }

  const ext = path.extname(filename).toLowerCase();
  const contentType = MIME_MAP[ext];
  if (!contentType) {
    return new Response("Unsupported media type", { status: 415 });
  }

  const uploadsDir = getUploadsDir();
  const fullPath = path.resolve(uploadsDir, filename);
  if (!fullPath.startsWith(path.resolve(uploadsDir))) {
    return new Response("Forbidden", { status: 403 });
  }

  if (!fs.existsSync(fullPath)) {
    return new Response("Not found", { status: 404 });
  }

  const stat = fs.statSync(fullPath);
  const total = stat.size;
  const range = request.headers.get("range");

  if (range) {
    const match = range.match(/bytes=(\d*)-(\d*)/);
    if (match) {
      const start = match[1] ? Number.parseInt(match[1], 10) : 0;
      const end = match[2] ? Number.parseInt(match[2], 10) : total - 1;
      if (start >= 0 && start < total && end >= start && end < total) {
        const chunkLen = end - start + 1;
        const buf = Buffer.alloc(chunkLen);
        const fd = fs.openSync(fullPath, "r");
        try {
          fs.readSync(fd, buf, 0, chunkLen, start);
        } finally {
          fs.closeSync(fd);
        }
        return new Response(buf, {
          status: 206,
          headers: {
            "Content-Type": contentType,
            "Content-Length": String(chunkLen),
            "Content-Range": `bytes ${start}-${end}/${total}`,
            "Accept-Ranges": "bytes",
            "Cache-Control": "public, max-age=31536000, immutable",
          },
        });
      }
    }
  }

  const data = fs.readFileSync(fullPath);
  return new Response(data, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Content-Length": String(total),
      "Accept-Ranges": "bytes",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
