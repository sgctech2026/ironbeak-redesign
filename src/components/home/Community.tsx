import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ShoppingCart, Star, User, X } from "lucide-react";
import { SHOPEE_URL } from "@/config/official-pages";
import { useTestimonials } from "@/hooks/useTestimonials";
import { COMMUNITY_PHOTOS } from "@/config/shop-proof";

export const SHOPEE_RATING = "4.9";
export const SHOPEE_COUNT = 335;

function Lightbox({
  photos,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  photos: string[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "Tab") e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Mga litrato mula sa community"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/85 p-4 outline-none [backdrop-filter:blur(8px)]"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Isara"
        className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full border border-[color:var(--ib-border)] bg-[color:var(--ib-surface-2)] text-[color:var(--ib-text)] hover:border-[color:var(--ib-gold)] hover:text-[color:var(--ib-gold)]"
      >
        <X size={22} />
      </button>
      <img
        src={photos[index]}
        alt={`Litrato ${index + 1} sa ${photos.length}`}
        className="max-h-[72vh] w-auto max-w-full rounded-[16px] object-contain"
      />
      <div className="mt-5 flex items-center gap-4">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Nakaraang litrato"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[color:var(--ib-border)] bg-[color:var(--ib-surface-2)] text-[color:var(--ib-text)] hover:border-[color:var(--ib-gold)] hover:text-[color:var(--ib-gold)]"
        >
          <ChevronLeft size={22} />
        </button>
        <span className="text-[11px] font-semibold text-[color:var(--ib-muted)] md:text-[12px]">
          {index + 1} / {photos.length}
        </span>
        <button
          type="button"
          onClick={onNext}
          aria-label="Susunod na litrato"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[color:var(--ib-border)] bg-[color:var(--ib-surface-2)] text-[color:var(--ib-text)] hover:border-[color:var(--ib-gold)] hover:text-[color:var(--ib-gold)]"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  );
}

/** Customer photos: about 5 per view, gold-ring arrows on the sides, page dots below. */
function PhotoCarousel({ photos, onOpen }: { photos: string[]; onOpen: (i: number) => void }) {
  const rail = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  const measure = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const n = Math.max(1, Math.ceil((el.scrollWidth - 4) / el.clientWidth));
    setPages(n);
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    setPage(atEnd ? n - 1 : Math.round(el.scrollLeft / el.clientWidth));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, photos.length]);

  const go = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && el.scrollLeft <= 4) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  const arrow =
    "absolute top-1/2 z-10 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[color:var(--ib-gold)] bg-black/30 text-[color:var(--ib-gold)] transition-colors hover:bg-[color:var(--ib-gold)] hover:text-black md:flex lg:size-14";

  return (
    <div>
      <div className="text-center">
        <p className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--ib-gold)] md:gap-5 md:text-[15px] lg:text-[18px]">
          <span aria-hidden className="h-[2px] w-8 bg-[color:var(--ib-gold)] md:w-16" />
          Tunay na Feedback
          <span aria-hidden className="h-[2px] w-8 bg-[color:var(--ib-gold)] md:w-16" />
        </p>
        <h3 className="mt-3 text-[26px] font-black uppercase italic leading-[1.1] tracking-tight text-white md:text-[38px] lg:text-[48px]">
          Kuha mismo ng mga <span className="ib-text-gold pr-1">Customer</span>
        </h3>
      </div>

      <div className="relative mx-auto mt-8 max-w-[1400px] md:mt-10 md:px-16 lg:px-20">
        <button type="button" onClick={() => go(-1)} aria-label="Nakaraang mga litrato" className={`${arrow} left-0`}>
          <ChevronLeft size={26} strokeWidth={2.5} />
        </button>
        <div
          ref={rail}
          onScroll={measure}
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto py-2 [-ms-overflow-style:none] [scrollbar-width:none] md:gap-4 [&::-webkit-scrollbar]:hidden"
        >
          {photos.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => onOpen(i)}
              className="group aspect-[3/4] w-[calc((100%-12px)/2)] shrink-0 snap-start overflow-hidden rounded-[18px] border-2 border-[rgba(255,193,7,0.8)] shadow-[0_0_18px_rgba(255,170,30,0.25)] transition-transform duration-200 sm:w-[calc((100%-24px)/3)] md:w-[calc((100%-48px)/4)] lg:w-[calc((100%-64px)/5)] [@media(hover:hover)]:hover:-translate-y-1"
            >
              <img
                src={src}
                alt={`Litrato mula sa customer ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-105"
              />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Susunod na mga litrato" className={`${arrow} right-0`}>
          <ChevronRight size={26} strokeWidth={2.5} />
        </button>
      </div>

      {pages > 1 && (
        /* Phones: arrows + page counter (too many pages for dots) */
        <div className="mt-5 flex items-center justify-center gap-5 md:hidden">
          <button type="button" onClick={() => go(-1)} aria-label="Nakaraang mga litrato" className="flex size-11 items-center justify-center rounded-full border-2 border-[color:var(--ib-gold)] text-[color:var(--ib-gold)]">
            <ChevronLeft size={22} strokeWidth={2.5} />
          </button>
          <span className="min-w-[56px] text-center text-[14px] font-bold text-white/85">
            {page + 1} / {pages}
          </span>
          <button type="button" onClick={() => go(1)} aria-label="Susunod na mga litrato" className="flex size-11 items-center justify-center rounded-full border-2 border-[color:var(--ib-gold)] text-[color:var(--ib-gold)]">
            <ChevronRight size={22} strokeWidth={2.5} />
          </button>
        </div>
      )}
      {pages > 1 && (
        <div className="mt-6 hidden items-center justify-center gap-2 md:flex">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Pahina ${i + 1}`}
              aria-current={i === page}
              onClick={() => rail.current?.scrollTo({ left: i * rail.current.clientWidth, behavior: "smooth" })}
              className={`h-2.5 rounded-full transition-all duration-200 ${i === page ? "w-11 bg-[color:var(--ib-gold)]" : "w-10 bg-white/20 hover:bg-white/35"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function Community() {
  const { testimonials, loading, error } = useTestimonials();
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  // Horizontal offset (px) of the review card during a swipe.
  const [slide, setSlide] = useState(0);
  const [visible, setVisible] = useState(true);
  const dragX = useRef<number | null>(null);
  const [animate, setAnimate] = useState(true);
  const busy = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
    },
    [],
  );

  const photos = useMemo(
    () => {
      const fromReviews = testimonials.map((t) => t.image_url).filter((u): u is string => !!u);
      return Array.from(new Set([...COMMUNITY_PHOTOS, ...fromReviews]));
    },
    [testimonials],
  );

  // Featured carousel shows a focused set (dots stay readable); gallery still uses all photos.
  const featured = useMemo(
    () => testimonials.filter((t) => t.body?.trim()).slice(0, 8),
    [testimonials],
  );
  const total = featured.length;

  const goTo = useCallback(
    (target: number, dir: 1 | -1) => {
      if (total < 1) return;
      const next = ((target % total) + total) % total;
      if (busy.current) return;
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        setActive(next);
        return;
      }
      busy.current = true;
      // Swipe: slide the current review out, swap it, slide the next one in
      // from the opposite side.
      setAnimate(true);
      setSlide(-dir * 60);
      setVisible(false);
      timers.current.push(
        setTimeout(() => {
          setAnimate(false);
          setActive(next);
          setSlide(dir * 60);
        }, 220),
        setTimeout(() => {
          setAnimate(true);
          setSlide(0);
          setVisible(true);
        }, 250),
        setTimeout(() => {
          busy.current = false;
        }, 520),
      );
    },
    [total],
  );

  const prev = useCallback(() => goTo(active - 1, -1), [goTo, active]);
  const next = useCallback(() => goTo(active + 1, 1), [goTo, active]);

  if (error) return null;

  if (loading) {
    return (
      <section className="w-full bg-[color:var(--ib-bg)] px-5 py-14 md:px-8 md:py-24">
        <div className="mx-auto max-w-[900px] animate-pulse motion-reduce:animate-none">
          <div className="mx-auto h-4 w-28 rounded bg-[color:var(--ib-surface-2)]" />
          <div className="mx-auto mt-4 h-9 w-4/5 rounded bg-[color:var(--ib-surface-2)]" />
          <div className="mx-auto mt-8 h-32 w-full max-w-[680px] rounded-[24px] bg-[color:var(--ib-surface)]" />
          <div className="mx-auto mt-10 grid max-w-[720px] grid-cols-2 gap-3 md:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-[16px] bg-[color:var(--ib-surface)]" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (total === 0) return null;

  const t = featured[Math.min(active, total - 1)]!;
  const name = t.author?.trim() || "Customer";

  const navBtn =
    "flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#141313] text-white transition-colors [@media(hover:hover)]:hover:border-[color:var(--ib-gold)] [@media(hover:hover)]:hover:text-[color:var(--ib-gold)]";

  return (
    <section
      id="mga-review"
      className="ib-sec ib-bg-b relative w-full scroll-mt-[100px] overflow-hidden px-5 py-14 md:px-8 md:py-20 lg:py-24"
    >
      {/* Section background fades from grey into black at the bottom */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-[linear-gradient(180deg,transparent_0%,var(--ib-bg)_100%)]"
      />
      <div className="relative mx-auto max-w-[1420px]">
        <div className="text-center">
          <p className="ib-eyebrow text-[11px] font-extrabold uppercase tracking-[0.1em] text-[color:var(--ib-gold)] md:text-[15px] md:tracking-[0.14em] lg:text-[18px]">
            Community
          </p>
          <h2 className="mt-3 text-[28px] font-black uppercase italic leading-[1.1] tracking-tight text-[color:var(--ib-text)] md:text-[38px] lg:text-[48px]">
            Sabi ng mga <span className="ib-text-gold pr-1">kapwa sabungero</span>
          </h2>
          <p className="mt-3 text-[15px] leading-[1.5] text-white/85 md:text-[18px]">
            Tunay na feedback mula sa aming Shopee community.
          </p>
        </div>

        <div className="mx-auto mt-8 grid max-w-[1320px] grid-cols-1 gap-4 md:mt-10 md:grid-cols-[minmax(220px,300px)_1fr] md:gap-5">
          {/* Rating */}
          <div className="ib-card flex flex-row items-center justify-center gap-4 rounded-[18px] px-6 py-5 md:flex-col md:gap-3 md:py-8">
            <p className="ib-text-gold text-[56px] font-black leading-none md:text-[84px]">{SHOPEE_RATING}</p>
            <div className="flex flex-col items-start gap-1.5 md:items-center">
              <div className="flex items-center gap-1" aria-label={`${SHOPEE_RATING} sa 5 bituin`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-6 text-[color:var(--ib-gold)] md:size-8" fill="currentColor" strokeWidth={0} aria-hidden />
                ))}
              </div>
              <p className="text-[12px] font-semibold text-white/70 md:text-[13px]">
                <a href={SHOPEE_URL} target="_blank" rel="noopener noreferrer" className="inline-block py-2 underline decoration-white/30 underline-offset-2 hover:text-white">
                  Rating sa Shopee
                </a>
              </p>
            </div>
          </div>

          {/* Review (swipes between testimonials; drag or swipe on touch) */}
          <div
            className="ib-card h-full touch-pan-y select-none overflow-hidden rounded-[18px] md:min-h-[200px]"
            onPointerDown={(e) => {
              dragX.current = e.clientX;
            }}
            onPointerUp={(e) => {
              if (dragX.current == null) return;
              const dx = e.clientX - dragX.current;
              dragX.current = null;
              if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
            }}
            onPointerCancel={() => {
              dragX.current = null;
            }}
          >
            <div
              className="h-full p-5 md:p-8"
              style={{
                transform: `translateX(${slide}px)`,
                opacity: visible ? 1 : 0,
                transition: animate
                  ? "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease"
                  : "none",
              }}
              aria-live="polite"
            >
              <div className="flex h-full flex-col gap-5 md:flex-row md:items-center md:gap-8">
                {/* Reviewer */}
                <div className="flex shrink-0 items-center gap-4 md:w-[300px] lg:w-[340px]">
                  {t.avatar_url ? (
                    <img
                      src={t.avatar_url}
                      alt=""
                      className="size-16 shrink-0 rounded-full object-cover ring-2 ring-[color:var(--ib-gold)] ring-offset-2 ring-offset-[#151414] md:size-[84px]"
                      loading="lazy"
                    />
                  ) : (
                    <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[color:var(--ib-surface-2)] ring-2 ring-[color:var(--ib-gold)] md:size-[84px]">
                      <User size={30} className="text-[color:var(--ib-gold)]" aria-hidden />
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="line-clamp-2 text-[18px] font-extrabold leading-[1.2] text-white md:text-[21px] lg:text-[22px]">{name}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {t.variation && (
                        <span className="inline-flex max-w-[170px] items-center gap-1.5 rounded-full border border-[color:var(--ib-gold)] px-3 py-1 text-[11px] font-bold uppercase text-[color:var(--ib-gold)] md:text-[12px]">
                          <ShoppingCart size={13} strokeWidth={2.5} className="shrink-0" aria-hidden />
                          <span className="truncate">{t.variation}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <span aria-hidden className="hidden w-px self-stretch bg-white/15 md:block" />

                {/* Quote */}
                <blockquote className="relative min-w-0 flex-1 border-t border-white/10 pt-4 md:border-t-0 md:pt-0">
                  <span aria-hidden className="absolute -left-1 -top-1 font-serif text-[44px] font-black leading-none text-[color:var(--ib-gold)] md:-left-2 md:-top-3 md:text-[60px]">
                    “
                  </span>
                  <p className="line-clamp-6 px-7 text-[16px] font-medium italic leading-[1.5] text-white md:line-clamp-4 md:px-10 md:text-[19px]">
                    {t.body}
                  </p>
                  <span aria-hidden className="absolute -bottom-6 right-0 font-serif text-[44px] font-black leading-none text-[color:var(--ib-gold)] md:-bottom-8 md:text-[60px]">
                    ”
                  </span>
                </blockquote>
              </div>
            </div>
          </div>
        </div>

        {total > 1 && (
          <div className="mt-6 flex items-center justify-center gap-5">
            <button type="button" onClick={prev} aria-label="Nakaraang review" className={navBtn}>
              <ChevronLeft size={22} />
            </button>
            <div className="flex max-w-[240px] flex-wrap items-center justify-center gap-2">
              {featured.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => goTo(i, i >= active ? 1 : -1)}
                  aria-label={`Review ${i + 1}`}
                  aria-current={i === active}
                  className={`relative h-2 rounded-full transition-all duration-200 after:absolute after:-inset-x-1 after:-inset-y-3 after:content-[''] ${
                    i === active ? "w-5 bg-[color:var(--ib-gold)]" : "w-2 bg-white/25 hover:bg-white/45"
                  }`}
                />
              ))}
            </div>
            <button type="button" onClick={next} aria-label="Susunod na review" className={navBtn}>
              <ChevronRight size={22} />
            </button>
          </div>
        )}

        {photos.length > 0 ? (
          /* Full-width maroon band (edges curve inward) with a photo carousel inside */
          <div className="ib-bg-red ib-curve-in relative left-1/2 my-16 w-screen -translate-x-1/2 px-4 py-16 md:my-24 md:px-8 md:py-24 lg:my-28">
            <PhotoCarousel photos={photos} onOpen={setLightbox} />
          </div>
        ) : null}
      </div>

      {lightbox !== null && photos.length > 0 ? (
        <Lightbox
          photos={photos}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onPrev={() => setLightbox((i) => ((i ?? 0) - 1 + photos.length) % photos.length)}
          onNext={() => setLightbox((i) => ((i ?? 0) + 1) % photos.length)}
        />
      ) : null}
    </section>
  );
}

export default Community;
