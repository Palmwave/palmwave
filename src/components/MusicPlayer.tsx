"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SITE } from "@/lib/config";

export default function MusicPlayer() {
  const { t } = useI18n();
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);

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
      <audio ref={audio} src={SITE.audioSrc} loop preload="none" />
      <button
        onClick={toggle}
        title={missing ? t.ui.music.missing : undefined}
        className="group flex items-center gap-2.5 rounded-full border border-white/15 bg-deep/95 py-1.5 pl-1.5 pr-4 font-display text-xs font-medium text-white shadow-lg shadow-deep/20 backdrop-blur-md transition hover:border-palm/50"
      >
        <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-palm text-deep transition group-hover:scale-105">
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />}
          {playing && <span className="absolute inset-0 animate-ping rounded-full bg-palm/50" />}
        </span>
        <span className="tracking-wide">
          {missing ? t.ui.music.missing : playing ? t.ui.music.playing : t.hero.musicLabel}
        </span>
      </button>
    </div>
  );
}
