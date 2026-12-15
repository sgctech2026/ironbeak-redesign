import { ImageOff } from "lucide-react";

type Aspect = "square" | "4/5" | "16/9";

const ASPECT: Record<Aspect, string> = {
  square: "aspect-square",
  "4/5": "aspect-[4/5]",
  "16/9": "aspect-[16/9]",
};

export function ImagePlaceholder({
  label,
  aspect = "square",
  className = "",
}: {
  label: string;
  aspect?: Aspect;
  className?: string;
}) {
  return (
    <div className={`flex w-full flex-col items-center justify-center gap-2 rounded-[var(--ib-radius)] border border-dashed border-[color:var(--ib-border)] bg-[color:var(--ib-surface2)] p-6 ${ASPECT[aspect]} ${className}`}>
      <ImageOff size={32} className="text-[color:var(--ib-muted)]" aria-hidden />
      <span className="text-center text-[12px] text-[color:var(--ib-muted)]">{label}</span>
    </div>
  );
}

export default ImagePlaceholder;