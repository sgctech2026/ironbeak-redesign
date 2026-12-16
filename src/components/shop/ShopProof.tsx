import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ImageIcon, Play, PlayCircle, Star } from "lucide-react";
import { VideoModal } from "@/components/shop/VideoModal";
import { SHOPEE_RATING } from "@/components/home/Community";
import { SHOW_PROOF_PLACEHOLDERS, TESTIMONIAL_VIDEOS } from "@/config/shop-proof";
import { useTestimonials } from "@/hooks/useTestimonials";

function Placeholder({ icon: Icon, label, className }: { icon: typeof ImageIcon; label: string; className: string }) {
  return (
    <div className={`flex shrink-0 flex-col items-center justify-center gap-2 rounded-[16px] border-2 border-dashed border-white/20 bg-white/[0.03] p-3 text-center ${className}`}>
      <Icon size={26} className="text-white/40" aria-hidden />
      <span className="text-[12px] font-bold text-white/50">{label}</span>
    </div>
  );
}

/** Reviews with photos and customer videos. */
export function ShopProof() {
  const { testimonials } = useTestimonials();
  const withPhoto = useMemo(() => testimonials.filter((t) => t.body?.trim() && t.image_url), [testimonials]);
  const cards = useMemo(
    () => withPhoto.slice(0, 12),
    [withPhoto],
  );
  const showVideos = TESTIMONIAL_VIDEOS.length > 0 || SHOW_PROOF_PLACEHOLDERS;

  // Review row: arrows on both sides (swipe still works), disabled at each end.
  const rowRef = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [openVideo, setOpenVideo] = useState<number | null>(null);
  const updateEdge = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);
  useEffect(() => {
    updateEdge();
    window.addEventListener("resize", updateEdge);
    return () => window.removeEventListener("resize", updateEdge);
  }, [updateEdge, cards.length]);
  const scrollRow = (dir: 1 | -1) => {
    const el = rowRef.current;
    if (!el) return;
    const item = el.querySelector("li");
    const gap = parseFloat(getComputedStyle(el).columnGap) || 12;
    const stepPx = item ? item.getBoundingClientRect().width + gap : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * stepPx, behavior: "smooth" });
  };
  // Customer videos: the row drifts on its own, but it is a real scroller, so a finger can
  // swipe it either way. Drifting pauses while touched/hovered or while a video is open.
  const vidRef = useRef<HTMLDivElement>(null);
  const holdUntil = useRef(0);
  const hovering = useRef(false);
  useEffect(() => {
    const el = vidRef.current;
    if (!el || TESTIMONIAL_VIDEOS.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = performance.now();
    let pos = el.scrollLeft;
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      const half = el.scrollWidth / 2; // one copy of the list
      const busy = hovering.current || now < holdUntil.current || openVideo != null;
      if (busy) {
        pos = el.scrollLeft;
      } else if (half > 0) {
        pos += (half / (TESTIMONIAL_VIDEOS.length * 6)) * (dt / 1000);
        el.scrollLeft = pos;
      }
      // Seamless loop in both directions
      if (half > 0 && el.scrollLeft >= half) { pos = el.scrollLeft - half; el.scrollLeft = pos; }
      else if (half > 0 && el.scrollLeft <= 0 && busy) { pos = el.scrollLeft + half; el.scrollLeft = pos; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [openVideo]);
  const hold = () => { holdUntil.current = performance.now() + 2500; };

  const arrowCls =
    "absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-[color:var(--ib-gold)] bg-black/70 text-[color:var(--ib-gold)] backdrop-blur-sm transition-opacity hover:bg-black/85 disabled:pointer-events-none disabled:opacity-0";

  return (
    <div id="mga-review" className="ib-sec ib-bg-b w-full scroll-mt-[90px]">
      <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-8 md:py-16">
        <div className="text-center">
          <p className="ib-eyebrow text-[11px] font-extrabold uppercase tracking-[0.14em] text-[color:var(--ib-gold)] md:text-[13px]">Mga totoong review</p>
          <h2 className="mt-2 text-[26px] font-black uppercase leading-[1.1] text-white md:text-[38px]">Subok na ng mga <span className="whitespace-nowrap">Ka-IBgan</span></h2>
          {/* Phones: rating on one line, the note under it. Desktop: one line. */}
          <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[14px] text-white/70 md:text-[15px]">
            <span className="flex gap-0.5" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} className="fill-[color:var(--ib-gold)] text-[color:var(--ib-gold)]" />
              ))}
            </span>
            <span className="whitespace-nowrap">
              <span className="font-bold text-white">{SHOPEE_RATING}</span> Overall Rating
            </span>
            <span className="basis-full md:basis-auto">
              <span className="hidden md:inline">· </span>mga review mula sa aming mga customer
            </span>
          </p>
        </div>

        {/* Customer videos: endless loop; tap one to play it in a popup */}
        {showVideos && (
          <div className="mt-8">
            {TESTIMONIAL_VIDEOS.length > 0 ? (
              <div
                ref={vidRef}
                onTouchStart={hold}
                onTouchMove={hold}
                onTouchEnd={hold}
                onWheel={hold}
                onMouseEnter={() => (hovering.current = true)}
                onMouseLeave={() => (hovering.current = false)}
                className="ib-photo-marquee -mx-5 mt-4 !overflow-x-auto [scrollbar-width:none] md:mx-0 [&::-webkit-scrollbar]:hidden"
              >
                <ul className="flex w-max py-1">
                  {[0, 1].map((copy) =>
                    TESTIMONIAL_VIDEOS.map((v, i) => (
                      <li key={`${v.src}-${copy}`} aria-hidden={copy === 1 || undefined} className="mr-3 w-[180px] shrink-0 md:mr-4 md:w-[200px]">
                        <button
                          type="button"
                          tabIndex={copy === 1 ? -1 : undefined}
                          onClick={() => setOpenVideo(i)}
                          aria-label={copy === 0 ? `I-play ang video ng customer ${i + 1}` : undefined}
                          className="group relative block w-full overflow-hidden rounded-[16px] border border-white/10 bg-black transition-colors hover:border-[color:var(--ib-gold)]"
                        >
                          <video
                            src={v.poster ? v.src : `${v.src}#t=0.1`}
                            poster={v.poster}
                            muted
                            playsInline
                            preload="metadata"
                            aria-hidden
                            className="pointer-events-none aspect-[9/16] w-full object-cover"
                          />
                          <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-transform group-hover:scale-110">
                            <Play size={26} className="ml-1 fill-white" aria-hidden />
                          </span>
                        </button>
                        {v.name && <p className="mt-1.5 text-center text-[13px] font-bold text-white">{v.name}</p>}
                      </li>
                    )),
                  )}
                </ul>
              </div>
            ) : (
              <ul className="-mx-5 mt-4 flex gap-3 overflow-x-auto px-5 md:mx-0 md:px-0">
                {Array.from({ length: 5 }).map((_, i) => (
                  <li key={i} className="w-[150px] shrink-0 md:w-[170px]">
                    <Placeholder icon={PlayCircle} label="Testimonial video (9:16)" className="aspect-[9/16] w-full" />
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Review cards with photos: arrows on both sides, swipe still works */}
        {cards.length > 0 && (
          <div className="relative mt-10">
            <button type="button" onClick={() => scrollRow(-1)} disabled={edge.start} aria-label="Nakaraang review" className={`${arrowCls} -left-4 md:-left-2`}>
              <ChevronLeft size={22} />
            </button>
            <button type="button" onClick={() => scrollRow(1)} disabled={edge.end} aria-label="Susunod na review" className={`${arrowCls} -right-4 md:-right-2`}>
              <ChevronRight size={22} />
            </button>
            <ul
              ref={rowRef}
              onScroll={updateEdge}
              className="-mx-5 flex snap-x snap-mandatory gap-12 overflow-x-auto px-12 py-1 md:mx-0 md:gap-4 md:scroll-px-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {cards.map((t) => (
                <li
                  key={t.id}
                  className="flex w-[calc(100vw-96px)] max-w-[340px] shrink-0 snap-center flex-col md:w-[260px] md:max-w-none md:snap-start overflow-hidden rounded-[18px] border border-white/10 bg-[color:var(--ib-surface)]"
                >
                  <img src={t.image_url!} alt={`Larawan mula kay ${t.author ?? "customer"}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex gap-0.5" aria-label="5 bituin">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={13} className="fill-[color:var(--ib-gold)] text-[color:var(--ib-gold)]" aria-hidden />
                      ))}
                    </div>
                    <p className="mt-2 line-clamp-5 text-[14px] leading-[1.5] text-white/90">“{t.body}”</p>
                    <p className="mt-auto pt-3 text-[13px] font-bold text-white">{t.author ?? "Customer"}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {openVideo != null && (
        <VideoModal videos={TESTIMONIAL_VIDEOS} index={openVideo} onChange={setOpenVideo} onClose={() => setOpenVideo(null)} />
      )}

    </div>
  );
}

export default ShopProof;
