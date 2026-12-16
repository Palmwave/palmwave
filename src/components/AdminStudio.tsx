"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Crop,
  Film,
  ImagePlus,
  Lock,
  LogOut,
  Music,
  RefreshCw,
  Tag,
} from "lucide-react";
import type { ResolvedMediaMap, ResolvedMediaSlot } from "@/lib/mediaSlots";
import ImageStudioModal from "./ImageStudioModal";

interface AdminStudioProps {
  initialConfigured: boolean;
  initialAuthenticated: boolean;
  initialSlots?: ResolvedMediaMap;
  storageDir?: string;
}

export default function AdminStudio({
  initialConfigured,
  initialAuthenticated,
  initialSlots,
  storageDir,
}: AdminStudioProps) {
  const [configured] = useState(initialConfigured);
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  const [slots, setSlots] = useState<ResolvedMediaMap>(initialSlots || {});
  const [activeStorageDir, setActiveStorageDir] = useState(storageDir || "");
  const [busySlot, setBusySlot] = useState<string | null>(null);
  const [toast, setToast] = useState<string>("");

  const [editorTarget, setEditorTarget] = useState<{
    slot: ResolvedMediaSlot;
    sourceUrl: string;
    revokeOnClose?: boolean;
  } | null>(null);

  const [badgeDrafts, setBadgeDrafts] = useState<Record<string, string>>({});

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? "" : prev));
    }, 4000);
  };

  const loadSlots = async () => {
    const res = await fetch("/api/admin/slots", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      setSlots(data.slots || {});
      setActiveStorageDir(data.storageDir || "");
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Falha ao autenticar.");
      } else {
        setPassword("");
        setAuthenticated(true);
        await loadSlots();
      }
    } catch {
      setAuthError("Erro de conexão ao autenticar.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setSlots({});
  };

  const groupedSlots = useMemo(() => {
    const groups: Record<string, ResolvedMediaSlot[]> = {};
    for (const slot of Object.values(slots)) {
      if (!groups[slot.group]) groups[slot.group] = [];
      groups[slot.group].push(slot);
    }
    return Object.entries(groups);
  }, [slots]);

  const openEditorWithFile = (slot: ResolvedMediaSlot, file: File) => {
    const objUrl = URL.createObjectURL(file);
    setEditorTarget({ slot, sourceUrl: objUrl, revokeOnClose: true });
  };

  const openEditorWithCurrent = (slot: ResolvedMediaSlot) => {
    if (!slot.poster) return;
    setEditorTarget({ slot, sourceUrl: slot.poster, revokeOnClose: false });
  };

  const closeEditor = () => {
    if (editorTarget?.revokeOnClose) {
      URL.revokeObjectURL(editorTarget.sourceUrl);
    }
    setEditorTarget(null);
  };

  const handleSaveEditedWebp = async (blob: Blob, slug: string) => {
    if (!editorTarget) return;
    const slot = editorTarget.slot;
    setBusySlot(slot.id);
    try {
      const fd = new FormData();
      fd.append("file", new File([blob], `${slug}.webp`, { type: "image/webp" }));
      fd.append("slotId", slot.id);
      fd.append("field", "poster");
      fd.append("slug", slug);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Erro ao enviar imagem.");
        return;
      }
      if (data.slots) setSlots(data.slots);
      showNotice(
        `Imagem publicada em ${slot.title} (${(blob.size / 1024).toFixed(0)} KB WebP)!`
      );
      closeEditor();
    } finally {
      setBusySlot(null);
    }
  };

  const handleDirectMediaUpload = async (
    slot: ResolvedMediaSlot,
    field: "video" | "audio",
    file: File
  ) => {
    setBusySlot(slot.id);
    try {
      const baseName = file.name.replace(/\.[^.]+$/, "") || slot.id;
      const fd = new FormData();
      fd.append("file", file);
      fd.append("slotId", slot.id);
      fd.append("field", field);
      fd.append("slug", baseName);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Falha ao enviar arquivo.");
        return;
      }
      if (data.slots) setSlots(data.slots);
      showNotice(
        `${field === "video" ? "Vídeo" : "Áudio"} atualizado em ${slot.title}!`
      );
    } finally {
      setBusySlot(null);
    }
  };

  const handleSaveBadge = async (slot: ResolvedMediaSlot) => {
    const val = badgeDrafts[slot.id];
    if (val === undefined) return;
    setBusySlot(slot.id);
    try {
      const res = await fetch("/api/admin/slots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slotId: slot.id, badge: val }),
      });
      const data = await res.json();
      if (res.ok && data.slots) {
        setSlots(data.slots);
        showNotice(`Selo atualizado em ${slot.title}!`);
      }
    } finally {
      setBusySlot(null);
    }
  };

  const handleResetSlot = async (slot: ResolvedMediaSlot) => {
    if (!confirm(`Restaurar "${slot.title}" para a mídia original de fábrica?`)) {
      return;
    }
    setBusySlot(slot.id);
    try {
      const res = await fetch("/api/admin/slots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slotId: slot.id, reset: true }),
      });
      const data = await res.json();
      if (res.ok && data.slots) {
        setSlots(data.slots);
        showNotice(`Mídia original restaurada em ${slot.title}.`);
      }
    } finally {
      setBusySlot(null);
    }
  };

  // ---- Login / Unconfigured Screen ----
  if (!authenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-deep via-[#1E3750] to-deepDark px-6 py-16 text-white">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/palmwave-logo-white.webp"
              alt="Palmwave"
              width={460}
              height={320}
              className="h-10 w-auto object-contain"
            />
            <span className="inline-flex items-center gap-1.5 rounded-full bg-palm/15 px-3 py-1 font-display text-[11px] font-semibold text-palm">
              <Lock className="h-3 w-3" /> Studio Interno
            </span>
          </div>

          <h1 className="mt-6 font-display text-2xl font-semibold">
            Gerenciador & Editor de Mídias
          </h1>
          <p className="mt-2 text-sm text-white/70">
            Edite fotos (recorte, zoom, luz e WebP), troque vídeos de hover e atualize o áudio do site em tempo real.
          </p>

          {!configured ? (
            <div className="mt-6 rounded-2xl border border-palm/40 bg-palm/10 p-4 text-xs leading-relaxed text-white/90">
              <p className="font-display font-semibold text-palm">
                Configuração necessária no hPanel (Zero senha no código):
              </p>
              <ol className="mt-2 list-decimal space-y-1 pl-4">
                <li>
                  No painel da Hostinger (`palmwave.com.br`), abra{" "}
                  <strong>Variáveis de ambiente</strong>.
                </li>
                <li>
                  Adicione a variável <code>ADMIN_PASSWORD</code> com sua senha escolhida (mínimo 6 caracteres) e salve.
                </li>
              </ol>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-pwd"
                  className="mb-1.5 block text-xs font-medium text-white/75"
                >
                  Senha de acesso (ADMIN_PASSWORD)
                </label>
                <input
                  id="admin-pwd"
                  type="password"
                  required
                  autoFocus
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-sm text-white outline-none focus:border-palm"
                />
              </div>

              {authError && (
                <p className="rounded-xl bg-red-500/15 px-3.5 py-2 text-xs text-red-200">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full rounded-full bg-palm py-3 font-display text-sm font-semibold text-deep transition hover:bg-white disabled:opacity-50"
              >
                {authLoading ? "Verificando..." : "Entrar no Painel"}
              </button>
            </form>
          )}

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="text-xs text-white/55 underline decoration-palm/50 underline-offset-4 hover:text-white"
            >
              ← Voltar para o site público
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // ---- Authenticated Studio Dashboard ----
  return (
    <main className="min-h-screen bg-mist pb-24 text-graphite">
      {/* Top Sticky Bar */}
      <header className="sticky top-0 z-30 border-b border-deep/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/palmwave-logo.webp"
              alt="Palmwave"
              width={460}
              height={320}
              className="h-8 w-auto"
            />
            <span className="h-4 w-px bg-deep/15" />
            <span className="font-display text-xs font-semibold uppercase tracking-wider text-deep">
              Media Studio
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-deep/15 bg-mist px-4 py-1.5 font-display text-xs font-medium text-deep transition hover:border-palm"
            >
              Ver site ao vivo <ArrowUpRight className="h-3.5 w-3.5 text-palm" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-deep px-4 py-1.5 font-display text-xs font-medium text-white transition hover:bg-deep/90"
            >
              <LogOut className="h-3.5 w-3.5 text-palm" /> Sair
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-2xl border border-palm/40 bg-deep px-5 py-3 text-xs font-medium text-white shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-palm" />
          <span>{toast}</span>
        </div>
      )}

      <div className="mx-auto max-w-6xl px-6 pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-widest text-palm">
              Painel Interno · Publicação Instantânea
            </p>
            <h1 className="mt-1 font-display text-3xl font-semibold text-deep">
              Imagens, Vídeos de Hover & Áudio
            </h1>
            <p className="mt-1 text-sm text-graphite/75">
              Suba qualquer foto do celular ou computador, enquadre/edite e publique automaticamente em WebP otimizado.
            </p>
          </div>
          {activeStorageDir && (
            <span className="rounded-full border border-deep/10 bg-white px-3.5 py-1.5 font-mono text-[11px] text-graphite/65">
              Storage persistente ativo
            </span>
          )}
        </div>

        <div className="mt-10 space-y-12">
          {groupedSlots.map(([groupName, groupItems]) => (
            <section key={groupName}>
              <h2 className="mb-4 border-b border-deep/10 pb-2 font-display text-lg font-semibold text-deep">
                {groupName}
              </h2>

              <div className="grid gap-5 md:grid-cols-2">
                {groupItems.map((slot) => {
                  const isBusy = busySlot === slot.id;
                  const badgeVal =
                    badgeDrafts[slot.id] !== undefined
                      ? badgeDrafts[slot.id]
                      : slot.badge || "";

                  return (
                    <div
                      key={slot.id}
                      className="flex flex-col justify-between rounded-2xl border border-deep/10 bg-white p-5 shadow-sm"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="inline-block rounded-full bg-mist px-2.5 py-0.5 font-display text-[10px] font-semibold uppercase tracking-wider text-deep/70">
                              {slot.aspectLabel}
                              {slot.targetWidth > 0 &&
                                ` · ${slot.targetWidth}×${slot.targetHeight}`}
                            </span>
                            <h3 className="mt-1.5 font-display text-base font-semibold text-deep">
                              {slot.title}
                            </h3>
                          </div>
                          {slot.isCustomized && (
                            <span className="rounded-full bg-palm/20 px-2.5 py-0.5 font-display text-[10px] font-semibold text-deep">
                              Editado
                            </span>
                          )}
                        </div>

                        {/* Visual / Audio Preview */}
                        {slot.kind === "audio" ? (
                          <div className="mt-4 rounded-xl border border-deep/10 bg-mist p-4">
                            <audio
                              controls
                              src={slot.audio}
                              preload="none"
                              className="h-9 w-full"
                            />
                            <p className="mt-2 truncate font-mono text-[11px] text-graphite/60">
                              Ativo: {slot.audio}
                            </p>
                          </div>
                        ) : (
                          <div className="mt-4 grid grid-cols-2 gap-3">
                            {/* Poster Preview */}
                            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-deep/10 bg-deep">
                              {slot.poster && (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={slot.poster}
                                  alt={slot.title}
                                  className="h-full w-full object-cover"
                                />
                              )}
                              <span className="absolute bottom-2 left-2 rounded-md bg-deep/80 px-2 py-0.5 font-display text-[10px] font-medium text-white">
                                Pôster WebP
                              </span>
                            </div>

                            {/* Video Preview */}
                            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-deep/10 bg-deep">
                              {slot.video && (
                                <video
                                  key={slot.video}
                                  src={slot.video}
                                  muted
                                  loop
                                  playsInline
                                  preload="metadata"
                                  onMouseEnter={(e) => {
                                    e.currentTarget.play().catch(() => {});
                                  }}
                                  onMouseLeave={(e) => {
                                    e.currentTarget.pause();
                                  }}
                                  className="h-full w-full object-cover"
                                />
                              )}
                              <span className="pointer-events-none absolute bottom-2 left-2 rounded-md bg-deep/80 px-2 py-0.5 font-display text-[10px] font-medium text-palm">
                                Vídeo Hover (passe o mouse)
                              </span>
                            </div>
                          </div>
                        )}

                        {/* Optional Badge Editor */}
                        {slot.defaultBadge !== undefined && (
                          <div className="mt-3 flex items-center gap-2">
                            <Tag className="h-3.5 w-3.5 shrink-0 text-palm" />
                            <input
                              value={badgeVal}
                              onChange={(e) =>
                                setBadgeDrafts((prev) => ({
                                  ...prev,
                                  [slot.id]: e.target.value,
                                }))
                              }
                              placeholder="Selo do card (ex.: PREÁ • LIVE)"
                              className="flex-1 rounded-lg border border-deep/15 bg-mist px-3 py-1.5 text-xs text-deep outline-none focus:border-palm"
                            />
                            {badgeDrafts[slot.id] !== undefined &&
                              badgeDrafts[slot.id] !== slot.badge && (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => handleSaveBadge(slot)}
                                  className="rounded-lg bg-deep px-3 py-1.5 font-display text-[11px] font-medium text-white hover:bg-deep/90"
                                >
                                  Salvar selo
                                </button>
                              )}
                          </div>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-deep/[0.07] pt-4">
                        {slot.kind === "audio" ? (
                          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-deep px-4 py-2 font-display text-xs font-medium text-white transition hover:bg-deep/90">
                            <Music className="h-3.5 w-3.5 text-palm" />
                            {isBusy ? "Enviando..." : "Subir novo MP3"}
                            <input
                              type="file"
                              accept="audio/mpeg,audio/mp3,audio/mp4"
                              className="hidden"
                              disabled={isBusy}
                              onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (f) void handleDirectMediaUpload(slot, "audio", f);
                                e.currentTarget.value = "";
                              }}
                            />
                          </label>
                        ) : (
                          <>
                            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-deep px-4 py-2 font-display text-xs font-medium text-white transition hover:bg-deep/90">
                              <ImagePlus className="h-3.5 w-3.5 text-palm" />
                              Subir & Editar Foto
                              <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                className="hidden"
                                disabled={isBusy}
                                onChange={(e) => {
                                  const f = e.target.files?.[0];
                                  if (f) openEditorWithFile(slot, f);
                                  e.currentTarget.value = "";
                                }}
                              />
                            </label>

                            {slot.poster && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => openEditorWithCurrent(slot)}
                                className="inline-flex items-center gap-1.5 rounded-full border border-deep/15 bg-mist px-3.5 py-2 font-display text-xs font-medium text-deep transition hover:border-palm"
                              >
                                <Crop className="h-3.5 w-3.5 text-palm" />
                                Editar Foto Atual
                              </button>
                            )}

                            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-deep/15 bg-white px-3.5 py-2 font-display text-xs font-medium text-deep transition hover:border-palm">
                              <Film className="h-3.5 w-3.5 text-palm" />
                              {isBusy ? "Enviando..." : "Trocar Vídeo"}
                              <input
                                type="file"
                                accept="video/mp4,video/webm"
                                className="hidden"
                                disabled={isBusy}
                                onChange={(e) => {
                                  const f = e.target.files?.[0];
                                  if (f) void handleDirectMediaUpload(slot, "video", f);
                                  e.currentTarget.value = "";
                                }}
                              />
                            </label>
                          </>
                        )}

                        {slot.isCustomized && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleResetSlot(slot)}
                            className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-graphite/60 transition hover:text-red-600"
                          >
                            <RefreshCw className="h-3 w-3" /> Restaurar
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Interactive Canvas Image Editor Modal */}
      {editorTarget && (
        <ImageStudioModal
          sourceUrl={editorTarget.sourceUrl}
          slotTitle={editorTarget.slot.title}
          aspectLabel={editorTarget.slot.aspectLabel}
          targetWidth={editorTarget.slot.targetWidth}
          targetHeight={editorTarget.slot.targetHeight}
          defaultSlug={editorTarget.slot.id}
          saving={busySlot === editorTarget.slot.id}
          onClose={closeEditor}
          onSaveWebp={handleSaveEditedWebp}
        />
      )}
    </main>
  );
}
