import { useEffect, useState } from "react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

type Props = {
  images: string[];
  alt: string;
  className?: string;
  intervalMs?: number;
  aspectClass?: string;
  fit?: "cover" | "contain";
};

export function CardSlideshow({
  images,
  alt,
  className = "",
  intervalMs = 3000,
  aspectClass = "",
  fit = "cover",
}: Props) {
  const [i, setI] = useState(0);
  const [aspectPadding, setAspectPadding] = useState<string | null>(null);

  useEffect(() => {
    if (images.length === 0) return;
    const img = new Image();
    img.onload = () => {
      const ratio = img.naturalHeight / img.naturalWidth;
      setAspectPadding(`${ratio * 100}%`);
    };
    img.onerror = () => setAspectPadding(null);
    img.src = images[0];
  }, [images[0]]);

  useEffect(() => {
    if (images.length < 2) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % images.length), intervalMs);
    return () => window.clearInterval(t);
  }, [images.length, intervalMs]);

  if (images.length === 0) return <ImagePlaceholder label={alt} aspect="square" />;

  const naturalStyle = aspectPadding && !aspectClass ? { paddingBottom: aspectPadding } : undefined;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-lg border border-[color:var(--ib-border)] bg-[color:var(--ib-surface-2)] ${aspectClass} ${className}`}
      style={naturalStyle}
    >
      {images.map((src, idx) => (
        <img
          key={src}
          src={src}
          alt={idx === 0 ? alt : ""}
          loading={idx === 0 ? "eager" : "lazy"}
          aria-hidden={idx !== i}
          className={`absolute inset-0 h-full w-full ${
            fit === "contain" ? "object-contain" : "object-cover"
          } transition-opacity duration-700 motion-reduce:transition-none ${
            idx === i ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      {images.length > 1 && (
        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
          {images.map((src, idx) => (
            <span
              key={src}
              className={`h-1.5 w-1.5 rounded-full ${
                idx === i ? "bg-[color:var(--ib-gold)]" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default CardSlideshow;
