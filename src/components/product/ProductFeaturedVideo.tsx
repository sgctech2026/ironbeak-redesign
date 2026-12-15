import { useCallback, useEffect, useRef, useState } from "react";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GALLERY_VIDEOS_BY_SLUG } from "@/config/combo-media";
import type { Product } from "@/types/catalog";

function VideoPlaceholder({ label = "[Video — idadagdag]" }: { label?: string }) {
  return (
    <div className="relative flex aspect-[9/16] w-full flex-col items-center justify-center rounded-[16px] border border-dashed border-[color:var(--ib-border)] bg-[color:var(--ib-surface-2)]">
      <span
        className="flex h-[56px] w-[56px] items-center justify-center rounded-full border border-[color:var(--ib-gold)]"
        style={{ background: "rgba(255,193,7,0.12)" }}
      >
        <Play size={36} className="text-[color:var(--ib-gold)]" />
      </span>
      <span className="mt-3 text-[13px] text-[color:var(--ib-muted)]">{label}</span>
    </div>
  );
}

function PlayBadge() {
  return (
    <span
      className="relative flex h-[64px] w-[64px] items-center justify-center rounded-full border-2 border-[color:var(--ib-gold)] shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-110"
      style={{
        background:
          "radial-gradient(circle at 30% 25%, rgba(255,193,7,0.35), rgba(0,0,0,0.55))",
        backdropFilter: "blur(4px)",
      }}
    >
      <Play size={28} fill="currentColor" className="ml-[3px] text-[color:var(--ib-gold)]" />
    </span>
  );
}

function VideoSlide({
  url,
  index,
  registerRef,
  onPlay,
}: {
  url: string;
  index: number;
  registerRef: (el: HTMLVideoElement | null) => void;
  onPlay: (index: number) => void;
}) {
  const [failed, setFailed] = useState(false);
  const [started, setStarted] = useState(false);
  const localRef = useRef<HTMLVideoElement | null>(null);

  if (failed) return <VideoPlaceholder label="[Video hindi ma-load]" />;

  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[16px] border border-[color:var(--ib-border)] bg-[color:var(--ib-surface-2)]">
      <video
        ref={(el) => {
          localRef.current = el;
          registerRef(el);
        }}
        src={url}
        playsInline
        muted={!started}
        preload="metadata"
        controls={started}
        loop
        className="h-full w-full object-cover"
        onPlay={() => {
          setStarted(true);
          onPlay(index);
        }}
        onPause={() => {
          if (localRef.current && localRef.current.currentTime === 0) setStarted(false);
        }}
        onError={() => setFailed(true)}
      />
      {!started && (
        <button
          type="button"
          aria-label={`I-play ang video ${index + 1}`}
          onClick={() => {
            const el = localRef.current;
            if (!el) return;
            el.muted = false;
            el.volume = 1;
            void el.play().catch(() => {
              el.muted = true;
              void el.play();
            });
          }}
          className="group absolute inset-0 flex items-center justify-center focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--ib-gold)]"
          style={{
            background: "linear-gradient(180deg, rgba(0,0,0,0.15), rgba(0,0,0,0.55))",
          }}
        >
          <PlayBadge />
        </button>
      )}
    </div>
  );
}

export function ProductFeaturedVideo({ product }: { product?: Product }) {
  const dbVideos = product?.featured_videos ?? [];
  const fallback = (product ? GALLERY_VIDEOS_BY_SLUG[product.slug] : null) ?? [];
  const originalVideos = dbVideos.length > 0 ? dbVideos : fallback.map((v) => v.src);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // For mobile loop, we prepend and append items
  // We'll use 3 items original, so [2, 0, 1, 2, 0] for loop padding
  const isLoopNeeded = originalVideos.length > 1;
  const loopVideos = isLoopNeeded 
    ? [originalVideos[originalVideos.length - 1], ...originalVideos, originalVideos[0]]
    : originalVideos;

  const pauseOthers = useCallback((keepIdxInLoop: number) => {
    // Map loop index to original index
    const originalIdx = isLoopNeeded ? (keepIdxInLoop - 1 + originalVideos.length) % originalVideos.length : keepIdxInLoop;
    
    videoRefs.current.forEach((el, i) => {
      if (el && i !== keepIdxInLoop && !el.paused) el.pause();
    });
  }, [isLoopNeeded, originalVideos.length]);

  const goTo = useCallback((i: number, smooth = true) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[i] as HTMLElement | undefined;
    if (!slide) return;
    
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ 
      left: slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2, 
      behavior: smooth && !reduce ? "smooth" : "auto" 
    });
  }, []);

  // Initial scroll to middle element if looping
  useEffect(() => {
    if (isLoopNeeded && trackRef.current) {
      // Start at index 1 (the first real item)
      goTo(1, false);
      setActiveIndex(1);
    }
  }, [isLoopNeeded, goTo]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !isLoopNeeded) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const center = track.scrollLeft + track.clientWidth / 2;
        let best = 0;
        let bestDist = Infinity;
        
        Array.from(track.children).forEach((child, i) => {
          const el = child as HTMLElement;
          const c = el.offsetLeft + el.offsetWidth / 2;
          const d = Math.abs(c - center);
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
        });

        // Loop logic
        if (best === 0) {
          // Scrolled to prepended clone (last item) -> jump to real last item
          track.scrollLeft = (track.children[originalVideos.length] as HTMLElement).offsetLeft - (track.clientWidth - (track.children[originalVideos.length] as HTMLElement).offsetWidth) / 2;
          return;
        } else if (best === loopVideos.length - 1) {
          // Scrolled to appended clone (first item) -> jump to real first item
          track.scrollLeft = (track.children[1] as HTMLElement).offsetLeft - (track.clientWidth - (track.children[1] as HTMLElement).offsetWidth) / 2;
          return;
        }

        setActiveIndex((prev) => {
          if (prev !== best) pauseOthers(best);
          return best;
        });
      });
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [isLoopNeeded, loopVideos.length, originalVideos.length, pauseOthers]);

  const displayVideos = originalVideos.length === 0 ? [] : originalVideos;

  return (
    <div className="w-full bg-[color:var(--ib-surface)]">
      <Section>
        <SectionHeading eyebrow="PANOORIN" title="Featured Video" align="left" />

        {displayVideos.length === 0 ? (
          <div className="mt-6 max-w-[280px]">
            <VideoPlaceholder />
          </div>
        ) : (
          <div className="relative mt-8">
            {/* Desktop Grid: Show all 3 side-by-side, centered */}
            <div className="hidden md:grid md:grid-cols-3 md:justify-center md:gap-6">
              {originalVideos.map((url, i) => (
                <div key={"dt-" + url + i} className="mx-auto w-full max-w-[320px]">
                  <VideoSlide
                    url={url}
                    index={i}
                    registerRef={(el) => (videoRefs.current[i + 100] = el)} // Use separate offset for desktop refs
                    onPlay={(idx) => {
                      // On desktop, pause others in the desktop set
                      videoRefs.current.forEach((el, refIdx) => {
                        if (refIdx >= 100 && refIdx !== idx + 100 && el && !el.paused) el.pause();
                      });
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Mobile Carousel: Looping, center-snap */}
            <div className="relative -mx-5 md:hidden">
              <div
                ref={trackRef}
                className="flex snap-x snap-mandatory overflow-x-auto overflow-y-hidden pb-4 no-scrollbar"
                style={{
                  WebkitOverflowScrolling: "touch",
                  scrollSnapType: "x mandatory",
                }}
              >
                {loopVideos.map((url, i) => (
                  <div
                    key={"mb-" + url + i}
                    className="w-[75%] flex-none snap-center px-2"
                  >
                    <VideoSlide
                      url={url}
                      index={i}
                      registerRef={(el) => (videoRefs.current[i] = el)}
                      onPlay={(idx) => {
                        setActiveIndex(idx);
                        pauseOthers(idx);
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Mobile Arrows */}
              {isLoopNeeded && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      goTo(activeIndex - 1);
                      pauseOthers(activeIndex - 1);
                    }}
                    className="absolute left-2 top-[calc(50%-20px)] z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[color:var(--ib-border)] bg-black/40 text-[color:var(--ib-gold)] backdrop-blur-md transition-all active:scale-90"
                    aria-label="Nakaraang video"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      goTo(activeIndex + 1);
                      pauseOthers(activeIndex + 1);
                    }}
                    className="absolute right-2 top-[calc(50%-20px)] z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[color:var(--ib-border)] bg-black/40 text-[color:var(--ib-gold)] backdrop-blur-md transition-all active:scale-90"
                    aria-label="Susunod na video"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}

              {/* Dot Indicators for Mobile */}
              {isLoopNeeded && (
                <div className="mt-2 flex items-center justify-center gap-2">
                  {originalVideos.map((_, i) => {
                    const currentOriginalIdx = (activeIndex - 1 + originalVideos.length) % originalVideos.length;
                    return (
                      <div
                        key={"dot-" + i}
                        className={`h-2 w-2 rounded-full transition-colors duration-200 ${
                          i === currentOriginalIdx 
                            ? "bg-[color:var(--ib-gold)]" 
                            : "bg-[color:var(--ib-border)]"
                        }`}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        <p className="mt-6 text-[13px] text-[color:var(--ib-muted)]">
          {displayVideos.length === 0 ? "Idadagdag ang mga video ng produkto." : "Mga video ng produkto."}
        </p>
      </Section>
    </div>
  );
}

export default ProductFeaturedVideo;
