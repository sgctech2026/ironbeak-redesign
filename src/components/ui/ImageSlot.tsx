import { ImageIcon, PlayCircle } from "lucide-react";

/**
 * Marked placeholder for media that has not been produced yet. It states what
 * the image should show and its size, so whoever makes it knows the brief.
 * Replace the slot with the real <img>/<video> once it exists.
 */
export function ImageSlot({
  label,
  hint,
  kind = "image",
  className = "",
}: {
  /** What the picture should show. */
  label: string;
  /** Recommended size/format, e.g. "1200 × 900, JPG/WebP". */
  hint?: string;
  kind?: "image" | "video";
  className?: string;
}) {
  const Icon = kind === "video" ? PlayCircle : ImageIcon;
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={`ib-slot relative flex flex-col items-center justify-center gap-2 overflow-hidden rounded-[18px] border-2 border-dashed border-[rgba(255,193,7,0.35)] p-5 text-center ${className}`}
    >
      <span className="absolute left-3 top-3 rounded-full bg-[color:var(--ib-gold)] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.08em] text-black">
        {kind === "video" ? "Video placeholder" : "Larawan placeholder"}
      </span>
      <Icon size={34} strokeWidth={1.75} className="text-[color:var(--ib-gold)]" aria-hidden />
      <p className="max-w-[300px] text-[14px] font-bold leading-[1.4] text-white/85">{label}</p>
      {hint && <p className="text-[12px] text-white/50">{hint}</p>}
    </div>
  );
}

export default ImageSlot;
