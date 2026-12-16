import { Camera, Video, Ruler } from "lucide-react";

/** Visual Media Blueprint Placeholder Box — used for every media container on Phase 2 pages. */
export default function MediaBlueprint({
  id,
  format,
  aspect,
  resolution,
  brief,
  video = false,
  className = "",
}: {
  id: string;
  format: string;
  aspect: string;
  resolution: string;
  brief: string;
  video?: boolean;
  className?: string;
}) {
  const Icon = video ? Video : Camera;
  return (
    <div
      className={`relative flex ${aspect} w-full flex-col justify-between overflow-hidden rounded-2xl border-2 border-dashed border-palm/80 bg-mist p-5 text-deep ${className}`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="rounded-md bg-deep px-2.5 py-1 font-mono text-[10px] font-semibold leading-tight text-white sm:text-xs">
          [{id} | {format}]
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-palm px-2.5 py-1 font-display text-[10px] font-semibold text-deep">
          <Icon className="h-3 w-3" /> {format.split("|")[0].trim().split(" ")[0]}
        </span>
      </div>
      <div className="space-y-2">
        <p className="inline-flex items-center gap-1.5 font-display text-[11px] font-semibold text-deep/80">
          <Ruler className="h-3.5 w-3.5 text-palm" /> {resolution}
        </p>
        <p className="text-xs leading-relaxed text-graphite/85 sm:text-sm">
          <span className="font-semibold text-deep">Brief: </span>
          {brief}
        </p>
        <p className="font-mono text-[10px] text-graphite/50">
          Upload to /public/media/{id}
        </p>
      </div>
    </div>
  );
}
