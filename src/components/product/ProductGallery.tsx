import { useEffect, useRef, useState, useCallback } from "react";
import { Pause, Play, ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import type { GalleryVideo } from "@/config/combo-media";

type Props = {
  productName: string;
  images?: string[] | null;
  videos?: GalleryVideo[] | null;
  loading?: boolean;
};

type MediaItem = { type: "image"; src: string } | { type: "video"; src: string; poster?: string };

function VideoStage({ item }: { item: Extract<MediaItem, { type: "video" }> }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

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
        muted={muted}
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
      <button
        type="button"
        onClick={() => setMuted((m) => !m)}
        aria-label={muted ? "Buksan ang tunog" : "Patayin ang tunog"}
        className="absolute right-[68px] bottom-3 flex h-[48px] w-[48px] items-center justify-center rounded-full border border-[color:var(--ib-gold)] text-[color:var(--ib-gold)] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--ib-gold)]"
        style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }}
      >
        {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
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
  const touchStart = useRef<{ x: number; y: number } | null>(null);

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
        <div className="mt-2 hidden gap-2 md:flex">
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
  const currentIndex = Math.max(0, list.findIndex((m) => m.src === selected));
  const step = (dir: 1 | -1) => {
    if (list.length < 2) return;
    setSelected(list[(currentIndex + dir + list.length) % list.length].src);
    pauseFor(5000);
  };
  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    // Horizontal swipe only; a mostly vertical move is the page scrolling.
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    step(dx < 0 ? 1 : -1);
  };
  const mainSrc = current && current.type === "image" && !failed[current.src] ? current.src : null;

  return (
    <div>
      <div
        className="relative touch-pan-y overflow-hidden rounded-[var(--ib-radius)] bg-[color:var(--ib-surface)]"
        style={{ boxShadow: "0 0 60px rgba(255,193,7,0.10)" }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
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

        {/* Mobile: dots instead of the thumbnail strip */}
        {list.length > 1 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center md:hidden">
            <div
              className="pointer-events-auto flex items-center gap-1.5 rounded-full px-2.5 py-1.5"
              style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)" }}
            >
              {list.map((m, i) => (
                <button
                  key={m.src + i}
                  type="button"
                  onClick={() => {
                    setSelected(m.src);
                    pauseFor(5000);
                  }}
                  aria-label={`${m.type === "video" ? "Video" : "Larawan"} ${i + 1} sa ${list.length}`}
                  aria-current={i === currentIndex}
                  className={`h-2 rounded-full transition-all duration-200 ${
                    i === currentIndex ? "w-5 bg-[color:var(--ib-gold)]" : "w-2 bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {list.length > 1 && (
        <div className="mt-4 hidden items-center gap-2 md:flex">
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
                      {m.poster ? (
                        <img
                          src={m.poster}
                          alt={`${productName} — video ${i + 1}`}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <video
                          src={`${m.src}#t=0.1`}
                          muted
                          playsInline
                          preload="metadata"
                          aria-hidden
                          className="pointer-events-none h-full w-full object-cover"
                        />
                      )}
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
