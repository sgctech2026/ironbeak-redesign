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
          <h2 className="mt-3 text-[30px] font-black leading-[1.1] tracking-tight text-[color:var(--ib-text)] md:text-[44px] lg:text-[56px]">
            Sabi ng mga kapwa sabungero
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
                <a href={SHOPEE_URL} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-2 hover:text-white">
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
                  className={`h-2 rounded-full transition-all duration-200 ${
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
          /* Maroon band sized to about 5 photos; top and bottom edges curve inward toward the middle */
          <div className="ib-bg-red ib-curve-in relative mx-auto mt-12 max-w-[1320px] overflow-hidden rounded-[24px] px-4 py-16 md:mt-16 md:px-8 md:py-24">
            <h3 className="mb-6 text-center text-[22px] font-extrabold text-white md:text-[32px]">
              Kuha mismo ng mga customer
            </h3>
            <div
              className="ib-photo-marquee relative mx-auto w-full max-w-[1248px]"
              style={{ ["--ib-photo-duration" as string]: `${Math.max(30, photos.length * 5)}s` }}
            >
              <div className="ib-photo-track">
                {[...photos, ...photos].map((src, i) => (
                  <button
                    key={`${src}-${i}`}
                    type="button"
                    onClick={() => setLightbox(i % photos.length)}
                    aria-hidden={i >= photos.length}
                    tabIndex={i >= photos.length ? -1 : 0}
                    className="group aspect-[3/4] w-[180px] shrink-0 overflow-hidden rounded-[16px] border-2 border-white/20 transition-[border-color,transform] duration-200 md:w-[240px] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-[color:var(--ib-gold)]"
                  >
                    <img
                      src={src}
                      alt={`Litrato mula sa customer ${(i % photos.length) + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            </div>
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
