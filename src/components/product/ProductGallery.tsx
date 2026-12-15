import { useEffect, useRef, useState, useCallback } from "react";
import { Pause, Play, ChevronLeft, ChevronRight } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import type { GalleryVideo } from "@/config/combo-media";

type Props = {
  productName: string;
  images?: string[] | null;
  videos?: GalleryVideo[] | null;
  loading?: boolean;
};

type MediaItem = { type: "image"; src: string } | { type: "video"; src: string; poster: string };

function VideoStage({ item }: { item: Extract<MediaItem, { type: "video" }> }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(true);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) void el.play();
    else el.pause();
  };

  return (
    <div className="relative">
      <video
        ref={ref}
        src={item.src}
        poster={item.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="aspect-square w-full object-contain"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "I-pause ang video" : "I-play ang video"}
        className="absolute bottom-3 right-3 flex h-[48px] w-[48px] items-center justify-center rounded-full border border-[color:var(--ib-gold)] text-[color:var(--ib-gold)] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--ib-gold)]"
        style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }}
      >
        {playing ? <Pause size={22} /> : <Play size={22} className="ml-[2px]" />}
      </button>
    </div>
  );
}

export function ProductGallery({ productName, images, videos, loading }: Props) {
  const list: MediaItem[] = [
    ...(images ?? []).filter(Boolean).map((src) => ({ type: "image" as const, src })),
    ...(videos ?? []).map((v) => ({ type: "video" as const, src: v.src, poster: v.poster })),
  ];
  const [selected, setSelected] = useState<string | null>(list[0]?.src ?? null);
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const [paused, setPaused] = useState(false);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setSelected(list[0]?.src ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [list.map((m) => m.src).join("|")]);

  const srcKey = list.map((m) => m.src).join("|");
  const currentIsVideo = list.find((m) => m.src === selected)?.type === "video";

  // auto-cycle
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (list.length < 2 || paused || currentIsVideo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setSelected((prev) => {
        const items = srcKey.split("|");
        const i = items.indexOf(prev ?? "");
        return items[(i + 1) % items.length] ?? prev;
      });
    }, 3000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [srcKey, paused, currentIsVideo, list.length]);

  // keep active thumbnail visible — adjusts ONLY the strip's horizontal scrollLeft
  useEffect(() => {
    const strip = stripRef.current;
    const el = strip?.querySelector<HTMLElement>('[data-active="true"]');
    if (!strip || !el) return;
    const left = el.offsetLeft;
    const right = left + el.offsetWidth;
    const viewLeft = strip.scrollLeft;
    const viewRight = viewLeft + strip.clientWidth;
    let next = viewLeft;
    if (left < viewLeft) next = left - 8;
    else if (right > viewRight) next = right - strip.clientWidth + 8;
    if (next !== viewLeft) {
      strip.scrollLeft = Math.max(0, next);
    }
  }, [selected]);

  const scrollStrip = useCallback((dir: "left" | "right") => {
    const strip = stripRef.current;
    if (!strip) return;
    const scrollAmount = strip.clientWidth * 0.8;
    strip.scrollBy({
      left: dir === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  }, []);

  useEffect(() => () => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
  }, []);

  const pauseFor = (ms: number) => {
    setPaused(true);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), ms);
  };

  if (loading) {
    return (
      <div>
        <div className="aspect-square w-full animate-pulse rounded-[var(--ib-radius)] bg-[color:var(--ib-surface-2)] motion-reduce:animate-none" />
        <div className="mt-2 flex gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-16 w-16 shrink-0 animate-pulse rounded-lg bg-[color:var(--ib-surface-2)] motion-reduce:animate-none"
            />
          ))}
        </div>
      </div>
    );
  }

  const current = list.find((m) => m.src === selected) ?? null;
  const mainSrc = current && current.type === "image" && !failed[current.src] ? current.src : null;

  return (
    <div>
      <div
        className="overflow-hidden rounded-[var(--ib-radius)] bg-[color:var(--ib-surface)]"
        style={{ boxShadow: "0 0 60px rgba(255,193,7,0.10)" }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {current && current.type === "video" ? (
          <VideoStage key={current.src} item={current} />
        ) : mainSrc ? (
          <img
            key={mainSrc}
            src={mainSrc}
            alt={`${productName} — larawan`}
            aria-current="true"
            loading="eager"
            onError={() => setFailed((f) => ({ ...f, [mainSrc]: true }))}
            className="aspect-square w-full object-contain animate-fade-in motion-reduce:animate-none"
          />
        ) : (
          <ImagePlaceholder label={`${productName} — main`} aspect="square" />
        )}
      </div>

      {list.length > 1 && (
        <div className="mt-4 flex items-center gap-2">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={() => scrollStrip("left")}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[color:var(--ib-border)] bg-[color:var(--ib-surface)] text-[color:var(--ib-gold)] transition-all hover:border-[color:var(--ib-gold)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ib-gold)] active:scale-95 disabled:opacity-30"
            aria-label="I-scroll pabalik"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Middle Strip */}
          <div
            ref={stripRef}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="flex snap-x gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {list.map((m, i) => {
              const src = m.src;
              const isSel = src === selected;
              return (
                <button
                  key={src + i}
                  type="button"
                  aria-label={m.type === "video" ? `Video ${i + 1}` : `Larawan ${i + 1}`}
                  aria-pressed={isSel}
                  data-active={isSel ? "true" : "false"}
                  onClick={() => {
                    setSelected(src);
                    pauseFor(5000);
                  }}
                  className={`relative shrink-0 snap-start overflow-hidden rounded-lg bg-[color:var(--ib-surface)] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--ib-gold)] 
                    w-[calc((100%-24px)/4)] aspect-square 
                    sm:h-16 sm:w-16 ${
                    isSel
                      ? "border-2 border-[color:var(--ib-gold)]"
                      : "border border-[color:var(--ib-border)]"
                  }`}
                >
                  {m.type === "video" ? (
                    <>
                      <img
                        src={m.poster}
                        alt={`${productName} — video ${i + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <span
                        className="absolute inset-0 flex items-center justify-center"
                        style={{ background: "rgba(0,0,0,0.35)" }}
                      >
                        <Play size={18} fill="currentColor" className="text-[color:var(--ib-gold)]" />
                      </span>
                    </>
                  ) : failed[src] ? (
                    <ImagePlaceholder label="Thumb" aspect="square" className="!p-1 !border-0 !gap-0" />
                  ) : (
                    <img
                      src={src}
                      alt={`${productName} — larawan ${i + 1}`}
                      loading="lazy"
                      onError={() => setFailed((f) => ({ ...f, [src]: true }))}
                      className="h-full w-full object-contain"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => scrollStrip("right")}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[color:var(--ib-border)] bg-[color:var(--ib-surface)] text-[color:var(--ib-gold)] transition-all hover:border-[color:var(--ib-gold)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ib-gold)] active:scale-95 disabled:opacity-30"
            aria-label="I-scroll pasulong"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductGallery;
