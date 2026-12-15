import { useCallback, useEffect, useMemo, useState } from "react";
import { Check, ChevronLeft, ChevronRight, ImageIcon, MessageCircle, PlayCircle, Star, X } from "lucide-react";
import { SHOPEE_RATING } from "@/components/home/Community";
import { MESSENGER_SHOTS, SHOW_PROOF_PLACEHOLDERS, TESTIMONIAL_VIDEOS } from "@/config/shop-proof";
import { useTestimonials } from "@/hooks/useTestimonials";

const FILTERS = [
  { key: "all", label: "Lahat" },
  { key: "gamefowl-drops", label: "Drops" },
  { key: "power-on", label: "Power On" },
  { key: "combo", label: "Combo" },
] as const;
type FilterKey = (typeof FILTERS)[number]["key"];

function Placeholder({ icon: Icon, label, className }: { icon: typeof ImageIcon; label: string; className: string }) {
  return (
    <div className={`flex shrink-0 flex-col items-center justify-center gap-2 rounded-[16px] border-2 border-dashed border-white/20 bg-white/[0.03] p-3 text-center ${className}`}>
      <Icon size={26} className="text-white/40" aria-hidden />
      <span className="text-[12px] font-bold text-white/50">{label}</span>
    </div>
  );
}

/** Reviews with photos, customer videos and Messenger screenshots. */
export function ShopProof() {
  const { testimonials } = useTestimonials();
  const [filter, setFilter] = useState<FilterKey>("all");
  const [shot, setShot] = useState<number | null>(null);
  const n = MESSENGER_SHOTS.length;
  const step = useCallback((d: number) => setShot((i) => (i == null ? i : (i + d + n) % n)), [n]);

  useEffect(() => {
    if (shot == null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShot(null);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [shot, step]);

  const withPhoto = useMemo(() => testimonials.filter((t) => t.body?.trim() && t.image_url), [testimonials]);
  const cards = useMemo(
    () => (filter === "all" ? withPhoto : withPhoto.filter((t) => t.product_id === filter)).slice(0, 12),
    [withPhoto, filter],
  );
  const showVideos = TESTIMONIAL_VIDEOS.length > 0 || SHOW_PROOF_PLACEHOLDERS;
  const showChats = MESSENGER_SHOTS.length > 0 || SHOW_PROOF_PLACEHOLDERS;

  return (
    <div id="mga-review" className="ib-sec ib-bg-b w-full scroll-mt-[90px]">
      <section className="mx-auto max-w-[1200px] px-5 py-12 md:px-8 md:py-16">
        <div className="text-center">
          <p className="ib-eyebrow text-[11px] font-extrabold uppercase tracking-[0.14em] text-[color:var(--ib-gold)] md:text-[13px]">Mga totoong sabungero</p>
          <h2 className="mt-2 text-[26px] font-black uppercase leading-[1.1] text-white md:text-[38px]">Sabi ng mga gumamit</h2>
          <p className="mt-2 flex items-center justify-center gap-2 text-[14px] text-white/70 md:text-[15px]">
            <span className="flex gap-0.5" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} className="fill-[color:var(--ib-gold)] text-[color:var(--ib-gold)]" />
              ))}
            </span>
            {SHOPEE_RATING} sa Shopee · mga review mula sa aming mga customer
          </p>
        </div>

        <div role="tablist" aria-label="Salain ang review" className="mt-6 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={filter === f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-full border px-4 py-1.5 text-[13px] font-bold transition-colors ${
                filter === f.key ? "border-white bg-white text-black" : "border-white/20 text-white/80 hover:border-white/50"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Review cards with photos: endless loop */}
        {cards.length > 0 && (
          <div key={filter} className="ib-photo-marquee -mx-5 mt-6 md:mx-0" style={{ ["--ib-photo-duration" as string]: `${cards.length * 6}s` }}>
            <ul className="ib-photo-track !gap-0 py-1">
              {[0, 1].map((copy) =>
                cards.map((t) => (
                  <li
                    key={`${t.id}-${copy}`}
                    aria-hidden={copy === 1 || undefined}
                    className="mr-3 flex w-[250px] shrink-0 flex-col overflow-hidden rounded-[18px] border border-white/10 bg-[color:var(--ib-surface)] md:mr-4 md:w-[260px]"
                  >
                    <img src={t.image_url!} alt={copy === 0 ? `Larawan mula kay ${t.author ?? "customer"}` : ""} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex gap-0.5" aria-label="5 bituin">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={13} className="fill-[color:var(--ib-gold)] text-[color:var(--ib-gold)]" aria-hidden />
                        ))}
                      </div>
                      <p className="mt-2 line-clamp-5 text-[14px] leading-[1.5] text-white/90">“{t.body}”</p>
                      <p className="mt-auto pt-3 text-[13px] font-bold text-white">
                        {t.author ?? "Customer"}
                        <span className="ml-1.5 inline-flex items-center gap-1 font-semibold text-[color:var(--ib-success)]">
                          <Check size={12} strokeWidth={3} aria-hidden />
                          Verified buyer
                        </span>
                      </p>
                    </div>
                  </li>
                )),
              )}
            </ul>
          </div>
        )}

        {/* Customer videos */}
        {showVideos && (
          <div className="mt-10">
            <h3 className="text-center text-[18px] font-black uppercase text-white md:text-[22px]">Sa video</h3>
            <ul className="-mx-5 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 md:mx-0 md:px-0 [scrollbar-width:thin]">
              {TESTIMONIAL_VIDEOS.length > 0
                ? TESTIMONIAL_VIDEOS.map((v, i) => (
                    <li key={v.src} className="w-[180px] shrink-0 snap-start md:w-[200px]">
                      <video
                        src={v.poster ? v.src : `${v.src}#t=0.1`}
                        poster={v.poster}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={`Video ng customer ${i + 1}`}
                        className="aspect-[9/16] w-full rounded-[16px] border border-white/10 bg-black object-cover"
                      />
                      {v.name && <p className="mt-1.5 text-center text-[13px] font-bold text-white">{v.name}</p>}
                    </li>
                  ))
                : Array.from({ length: 5 }).map((_, i) => (
                    <li key={i} className="w-[150px] shrink-0 md:w-[170px]">
                      <Placeholder icon={PlayCircle} label="Testimonial video (9:16)" className="aspect-[9/16] w-full" />
                    </li>
                  ))}
            </ul>
          </div>
        )}

        {/* Messenger screenshots */}
        {showChats && (
          <div className="mt-10">
            <h3 className="text-center text-[18px] font-black uppercase text-white md:text-[22px]">Mula sa aming Messenger</h3>
            {MESSENGER_SHOTS.length > 0 ? (
              <div className="ib-photo-marquee -mx-5 mt-4 md:mx-0" style={{ ["--ib-photo-duration" as string]: `${n * 5}s` }}>
                <ul className="ib-photo-track !gap-0 py-1">
                  {[0, 1].map((copy) =>
                    MESSENGER_SHOTS.map((src, i) => (
                      <li key={`${src}-${copy}`} aria-hidden={copy === 1 || undefined} className="mr-3 w-[240px] shrink-0 md:mr-4 md:w-[280px]">
                        <button
                          type="button"
                          tabIndex={copy === 1 ? -1 : undefined}
                          onClick={() => setShot(i)}
                          aria-label={`Buksan ang review ${i + 1} sa ${n}`}
                          className="block w-full overflow-hidden rounded-[16px] border border-white/10 transition-colors hover:border-[color:var(--ib-gold)]"
                        >
                          <img src={src} alt={copy === 0 ? `Review ng customer sa Messenger ${i + 1}` : ""} loading="lazy" width={1080} height={1080} className="aspect-square w-full object-cover" />
                        </button>
                      </li>
                    )),
                  )}
                </ul>
              </div>
            ) : (
              <ul className="-mx-5 mt-4 flex gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:justify-center md:px-0">
                {Array.from({ length: 5 }).map((_, i) => (
                  <li key={i} className="w-[170px] shrink-0 md:w-[190px]">
                    <Placeholder icon={MessageCircle} label="Messenger screenshot (takpan ang pangalan)" className="aspect-[9/16] w-full" />
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </section>

      {shot != null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Review ng customer"
          onClick={() => setShot(null)}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4 [backdrop-filter:blur(6px)]"
        >
          <button type="button" onClick={() => setShot(null)} aria-label="Isara" className="absolute right-4 top-4 flex size-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:border-[color:var(--ib-gold)]">
            <X size={22} />
          </button>
          <img
            src={MESSENGER_SHOTS[shot]}
            alt={`Review ng customer sa Messenger ${shot + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[78vh] w-auto max-w-full rounded-[16px] object-contain"
          />
          <div className="mt-4 flex items-center gap-4" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => step(-1)} aria-label="Nakaraan" className="flex size-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:border-[color:var(--ib-gold)]">
              <ChevronLeft size={22} />
            </button>
            <span className="text-[13px] font-semibold text-white/70">
              {shot + 1} / {n}
            </span>
            <button type="button" onClick={() => step(1)} aria-label="Susunod" className="flex size-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:border-[color:var(--ib-gold)]">
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ShopProof;
