import fs from "node:fs";
import path from "node:path";
import {
  MEDIA_BASELINE_REVISION,
  MEDIA_SLOTS,
  type MediaSlotOverride,
  type ResolvedMediaMap,
  type ResolvedMediaSlot,
} from "./mediaSlots";

let cachedDir: string | null = null;

/**
 * Resolves a persistent writable directory outside the versioned Next.js build output
 * so uploaded media survives future Git deployments on Hostinger CloudLinux.
 */
export function getMediaStorageDir(): string {
  if (cachedDir) return cachedDir;

  const candidates: string[] = [];
  if (process.env.MEDIA_STORAGE_DIR?.trim()) {
    candidates.push(process.env.MEDIA_STORAGE_DIR.trim());
  }
  if (process.platform !== "win32" && process.env.HOME) {
    candidates.push(path.join(process.env.HOME, "palmwave-media"));
  }
  candidates.push(path.join(process.cwd(), "storage", "media"));

  for (const dir of candidates) {
    try {
      fs.mkdirSync(path.join(dir, "uploads"), { recursive: true });
      const probe = path.join(dir, ".write-test");
      fs.writeFileSync(probe, "ok");
      fs.unlinkSync(probe);
      cachedDir = dir;
      return dir;
    } catch {
      // Try next candidate
    }
  }

  const fallback = path.join(process.cwd(), "storage", "media");
  cachedDir = fallback;
  return fallback;
}

function getSlotsJsonPath(): string {
  return path.join(getMediaStorageDir(), "slots.json");
}

export function getUploadsDir(): string {
  const dir = path.join(getMediaStorageDir(), "uploads");
  try {
    fs.mkdirSync(dir, { recursive: true });
  } catch {
    // ignore read-only build environments
  }
  return dir;
}

export function readSlotOverrides(): Record<string, MediaSlotOverride> {
  try {
    const p = getSlotsJsonPath();
    if (!fs.existsSync(p)) return {};
    const raw = fs.readFileSync(p, "utf-8");
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};

    // Migrate old revision overrides once when curated studio baseline bumps
    if (parsed._revision !== MEDIA_BASELINE_REVISION) {
      writeSlotOverrides({});
      return {};
    }

    const clean = { ...parsed };
    delete clean._revision;
    return clean;
  } catch {
    return {};
  }
}

export function writeSlotOverrides(
  overrides: Record<string, MediaSlotOverride>
): void {
  const p = getSlotsJsonPath();
  fs.mkdirSync(path.dirname(p), { recursive: true });
  const tmp = `${p}.tmp`;
  const payload = { _revision: MEDIA_BASELINE_REVISION, ...overrides };
  fs.writeFileSync(tmp, JSON.stringify(payload, null, 2), "utf-8");
  fs.renameSync(tmp, p);
}

export function updateSlotOverride(
  slotId: string,
  patch: Partial<MediaSlotOverride> | null
): ResolvedMediaMap {
  const valid = MEDIA_SLOTS.some((s) => s.id === slotId);
  if (!valid) {
    throw new Error(`Invalid slot ID: ${slotId}`);
  }

  const overrides = readSlotOverrides();
  if (patch === null) {
    delete overrides[slotId];
  } else {
    const prev = overrides[slotId] || {};
    const next: MediaSlotOverride = {
      ...prev,
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    if (patch.poster === "") delete next.poster;
    if (patch.video === "") delete next.video;
    if (patch.audio === "") delete next.audio;
    if (patch.badge === "") delete next.badge;
    overrides[slotId] = next;
  }

  writeSlotOverrides(overrides);
  return getResolvedMediaMap();
}

export function getResolvedMediaMap(): ResolvedMediaMap {
  const overrides = readSlotOverrides();
  const out: ResolvedMediaMap = {};

  for (const def of MEDIA_SLOTS) {
    const ov = overrides[def.id];
    const hasCustom = Boolean(
      ov && (ov.poster || ov.video || ov.audio || ov.badge)
    );
    const resolved: ResolvedMediaSlot = {
      ...def,
      poster: ov?.poster || def.defaultPoster,
      video: ov?.video || def.defaultVideo,
      audio: ov?.audio || def.defaultAudio,
      badge: ov?.badge || def.defaultBadge,
      isCustomized: hasCustom,
      updatedAt: ov?.updatedAt,
    };
    out[def.id] = resolved;
  }

  return out;
}

export function sanitizeUploadFilename(baseSlug: string, ext: string): string {
  const cleanSlug =
    baseSlug
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "media";
  const cleanExt = ext.toLowerCase().replace(/[^a-z0-9]/g, "");
  return `${cleanSlug}-${Date.now()}.${cleanExt}`;
}
