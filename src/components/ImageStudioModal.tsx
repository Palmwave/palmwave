"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Check,
  FlipHorizontal2,
  RotateCcw,
  RotateCw,
  SlidersHorizontal,
  X,
  ZoomIn,
} from "lucide-react";

interface ImageStudioModalProps {
  sourceUrl: string;
  slotTitle: string;
  aspectLabel: string;
  targetWidth: number;
  targetHeight: number;
  defaultSlug: string;
  saving?: boolean;
  onClose: () => void;
  onSaveWebp: (blob: Blob, slug: string) => Promise<void>;
}

export default function ImageStudioModal({
  sourceUrl,
  slotTitle,
  aspectLabel,
  targetWidth,
  targetHeight,
  defaultSlug,
  saving = false,
  onClose,
  onSaveWebp,
}: ImageStudioModalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const [loaded, setLoaded] = useState(false);
  const [loadErr, setLoadErr] = useState("");
  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(0); // normalized offset in output pixels
  const [panY, setPanY] = useState(0);
  const [rotation, setRotation] = useState(0); // 0, 90, 180, 270
  const [flipX, setFlipX] = useState(false);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [warmth, setWarmth] = useState(0); // -30 to +30
  const [slug, setSlug] = useState(defaultSlug);
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef<{ x: number; y: number; px: number; py: number }>({
    x: 0,
    y: 0,
    px: 0,
    py: 0,
  });

  const outW = targetWidth || 1200;
  const outH = targetHeight || 1500;

  useEffect(() => {
    setLoaded(false);
    setLoadErr("");
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      imgRef.current = img;
      setZoom(1);
      setPanX(0);
      setPanY(0);
      setRotation(0);
      setFlipX(false);
      setLoaded(true);
    };
    img.onerror = () => {
      setLoadErr("Não foi possível carregar esta imagem para edição.");
    };
    img.src = sourceUrl;
  }, [sourceUrl]);

  const drawToCanvas = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number, showGrid: boolean) => {
      const img = imgRef.current;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#132435";
      ctx.fillRect(0, 0, w, h);
      if (!img) return;

      const rotRad = (rotation * Math.PI) / 180;
      const swapped = rotation % 180 !== 0;
      const srcW = swapped ? img.naturalHeight : img.naturalWidth;
      const srcH = swapped ? img.naturalWidth : img.naturalHeight;

      // Cover scale so at zoom=1 the image fills the entire target aspect frame
      const coverScale = Math.max(w / srcW, h / srcH) * zoom;

      ctx.save();
      ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`;
      ctx.translate(w / 2 + panX, h / 2 + panY);
      ctx.rotate(rotRad);
      ctx.scale(flipX ? -coverScale : coverScale, coverScale);
      ctx.drawImage(
        img,
        -img.naturalWidth / 2,
        -img.naturalHeight / 2,
        img.naturalWidth,
        img.naturalHeight
      );
      ctx.restore();

      // Subtle coastal warmth / cool tint overlay
      if (warmth !== 0) {
        ctx.save();
        ctx.globalCompositeOperation = "soft-light";
        if (warmth > 0) {
          ctx.fillStyle = `rgba(255, 176, 88, ${(warmth / 100).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(110, 193, 228, ${(Math.abs(warmth) / 100).toFixed(3)})`;
        }
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }

      if (showGrid) {
        ctx.save();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.32)";
        ctx.lineWidth = Math.max(1, w / 600);
        ctx.beginPath();
        ctx.moveTo(w / 3, 0);
        ctx.lineTo(w / 3, h);
        ctx.moveTo((2 * w) / 3, 0);
        ctx.lineTo((2 * w) / 3, h);
        ctx.moveTo(0, h / 3);
        ctx.lineTo(w, h / 3);
        ctx.moveTo(0, (2 * h) / 3);
        ctx.lineTo(w, (2 * h) / 3);
        ctx.stroke();
        ctx.restore();
      }
    },
    [rotation, zoom, brightness, contrast, saturation, warmth, panX, panY, flipX]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !loaded) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    drawToCanvas(ctx, outW, outH, dragging);
  }, [loaded, drawToCanvas, outW, outH, dragging]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY, px: panX, py: panY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragging || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const ratioX = outW / rect.width;
    const ratioY = outH / rect.height;
    const dx = (e.clientX - dragStart.current.x) * ratioX;
    const dy = (e.clientY - dragStart.current.y) * ratioY;
    setPanX(dragStart.current.px + dx);
    setPanY(dragStart.current.py + dy);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const resetAdjustments = () => {
    setZoom(1);
    setPanX(0);
    setPanY(0);
    setRotation(0);
    setFlipX(false);
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
    setWarmth(0);
  };

  const handleExport = async () => {
    if (!loaded || saving) return;
    const offscreen = document.createElement("canvas");
    offscreen.width = outW;
    offscreen.height = outH;
    const ctx = offscreen.getContext("2d");
    if (!ctx) return;
    drawToCanvas(ctx, outW, outH, false);

    const blob = await new Promise<Blob | null>((resolve) =>
      offscreen.toBlob((b) => resolve(b), "image/webp", 0.86)
    );
    if (!blob) return;
    await onSaveWebp(blob, slug || defaultSlug);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-deepDark/85 p-4 backdrop-blur-md"
    >
      <div className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-deep text-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-widest text-palm">
              Editor Visual Palmwave · {aspectLabel} ({outW}×{outH}px WebP)
            </p>
            <h3 className="font-display text-lg font-semibold text-white">
              {slotTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/15 p-2 text-white/75 transition hover:border-palm hover:text-white"
            aria-label="Fechar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="grid flex-1 gap-6 overflow-y-auto p-6 lg:grid-cols-12">
          {/* Interactive Canvas Viewport */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-deepDark/80 p-4 lg:col-span-7">
            {loadErr ? (
              <p className="text-sm text-red-300">{loadErr}</p>
            ) : (
              <>
                <div className="relative flex max-h-[56vh] w-full items-center justify-center overflow-hidden">
                  <canvas
                    ref={canvasRef}
                    width={outW}
                    height={outH}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    onWheel={(e) => {
                      e.preventDefault();
                      setZoom((z) =>
                        Math.min(3, Math.max(1, Number((z - e.deltaY * 0.001).toFixed(2))))
                      );
                    }}
                    className="max-h-[54vh] w-auto max-w-full cursor-grab touch-none rounded-xl border border-palm/40 shadow-lg active:cursor-grabbing"
                  />
                </div>
                <p className="mt-3 text-xs text-white/55">
                  Arraste a imagem para enquadrar · Use o controle de zoom ou a roda do mouse
                </p>
              </>
            )}
          </div>

          {/* Controls Sidebar */}
          <div className="flex flex-col justify-between space-y-5 lg:col-span-5">
            <div className="space-y-4">
              {/* Transform tools */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRotation((r) => (r + 270) % 360)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-medium transition hover:border-palm"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-palm" /> Girar -90°
                </button>
                <button
                  type="button"
                  onClick={() => setRotation((r) => (r + 90) % 360)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-medium transition hover:border-palm"
                >
                  <RotateCw className="h-3.5 w-3.5 text-palm" /> Girar +90°
                </button>
                <button
                  type="button"
                  onClick={() => setFlipX((f) => !f)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                    flipX
                      ? "border-palm bg-palm/20 text-palm"
                      : "border-white/15 bg-white/[0.04] hover:border-palm"
                  }`}
                >
                  <FlipHorizontal2 className="h-3.5 w-3.5 text-palm" /> Espelhar
                </button>
                <button
                  type="button"
                  onClick={resetAdjustments}
                  className="ml-auto text-xs font-medium text-palm underline underline-offset-4 hover:text-white"
                >
                  Resetar
                </button>
              </div>

              {/* Zoom */}
              <div>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 text-white/80">
                    <ZoomIn className="h-3.5 w-3.5 text-palm" /> Zoom
                  </span>
                  <span className="font-mono text-palm">{zoom.toFixed(2)}x</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={0.02}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full accent-[#6EC1E4]"
                />
              </div>

              {/* Light & Vibe Adjustments */}
              <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wider text-palm">
                  <SlidersHorizontal className="h-3.5 w-3.5" /> Luz & Vibe
                </p>

                <div>
                  <div className="flex justify-between text-xs text-white/75">
                    <span>Brilho</span>
                    <span>{brightness}%</span>
                  </div>
                  <input
                    type="range"
                    min={65}
                    max={135}
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className="w-full accent-[#6EC1E4]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-white/75">
                    <span>Contraste</span>
                    <span>{contrast}%</span>
                  </div>
                  <input
                    type="range"
                    min={65}
                    max={135}
                    value={contrast}
                    onChange={(e) => setContrast(Number(e.target.value))}
                    className="w-full accent-[#6EC1E4]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-white/75">
                    <span>Saturação</span>
                    <span>{saturation}%</span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={150}
                    value={saturation}
                    onChange={(e) => setSaturation(Number(e.target.value))}
                    className="w-full accent-[#6EC1E4]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-white/75">
                    <span>Temperatura (Oceano ↔ Pôr do Sol)</span>
                    <span>{warmth > 0 ? `+${warmth}` : warmth}</span>
                  </div>
                  <input
                    type="range"
                    min={-30}
                    max={30}
                    value={warmth}
                    onChange={(e) => setWarmth(Number(e.target.value))}
                    className="w-full accent-[#6EC1E4]"
                  />
                </div>
              </div>

              {/* Vibe Slug Name */}
              <div>
                <label className="mb-1 block text-xs font-medium text-white/75">
                  Nome do arquivo (vibe do conteúdo)
                </label>
                <input
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="ex.: kite-sunset-tatajuba"
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-xs text-white outline-none focus:border-palm"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={onClose}
                disabled={saving}
                className="rounded-full border border-white/15 px-5 py-2.5 font-display text-xs font-medium text-white/80 transition hover:border-white/40"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleExport}
                disabled={!loaded || saving}
                className="inline-flex items-center gap-2 rounded-full bg-palm px-6 py-2.5 font-display text-xs font-semibold text-deep transition hover:bg-white disabled:opacity-50"
              >
                <Check className="h-4 w-4" />
                {saving ? "Publicando WebP..." : "Salvar & Publicar em WebP"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
