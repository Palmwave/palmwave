"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SITE } from "@/lib/config";

export default function MusicPlayer({ audioSrc }: { audioSrc?: string } = {}) {
  const { t } = useI18n();
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);
  const resolvedSrc = audioSrc || SITE.audioSrc;

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    const onErr = () => {
      setMissing(true);
      setPlaying(false);
    };
    a.addEventListener("error", onErr);
    return () => a.removeEventListener("error", onErr);
  }, []);

  const toggle = async () => {
    const a = audio.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
      return;
    }
    try {
      await a.play();
      setPlaying(true);
      setMissing(false);
    } catch {
      setMissing(true);
    }
  };

  return (
    <div className="fixed bottom-5 left-5 z-50">
      <audio ref={audio} src={resolvedSrc} loop preload="none" />
      <button
        type="button"
        onClick={toggle}
        title={missing ? t.ui.music.missing : undefined}
        className="group flex items-center gap-2.5 rounded-full border border-white/15 bg-deep/95 py-1.5 pl-1.5 pr-4 font-display text-xs font-medium text-white shadow-lg shadow-deep/20 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-palm/60"
      >
        <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-palm text-deep transition-transform duration-300 group-hover:scale-105">
          {playing ? (
            <Pause className="h-3.5 w-3.5" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
          )}
          {playing && (
            <span className="absolute inset-0 animate-ping rounded-full bg-palm/50" />
          )}
        </span>

        <span className="tracking-wide">
          {missing
            ? t.ui.music.missing
            : playing
            ? t.ui.music.playing
            : t.hero.musicLabel}
        </span>

        {/* Animated coastal soundwave equalizer */}
        <span
          aria-hidden="true"
          className="ml-0.5 flex h-3.5 items-end gap-[2px]"
        >
          <span
            className={`w-[2px] origin-bottom rounded-full bg-palm transition-all ${
              playing ? "eq-bar-1 h-3.5" : "h-1.5 opacity-50 group-hover:h-2.5"
            }`}
          />
          <span
            className={`w-[2px] origin-bottom rounded-full bg-palm transition-all ${
              playing ? "eq-bar-2 h-3.5" : "h-2.5 opacity-60 group-hover:h-3"
            }`}
          />
          <span
            className={`w-[2px] origin-bottom rounded-full bg-palm transition-all ${
              playing ? "eq-bar-3 h-3.5" : "h-1 opacity-50 group-hover:h-2"
            }`}
          />
          <span
            className={`w-[2px] origin-bottom rounded-full bg-palm transition-all ${
              playing ? "eq-bar-4 h-3.5" : "h-2 opacity-60 group-hover:h-3"
            }`}
          />
        </span>
      </button>
    </div>
  );
}
