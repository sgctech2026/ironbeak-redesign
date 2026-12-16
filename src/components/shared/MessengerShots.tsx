import { useCallback, useEffect, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, MessageCircle, X } from "lucide-react";
import { MESSENGER_SHOTS, SHOW_PROOF_PLACEHOLDERS } from "@/config/shop-proof";
import { useDriftScroll } from "@/hooks/useDriftScroll";

function Placeholder({ label, className }: { label: string; className: string }) {
  return (
    <div className={`flex shrink-0 flex-col items-center justify-center gap-2 rounded-[16px] border-2 border-dashed border-white/20 bg-white/[0.03] p-3 text-center ${className}`}>
      <MessageCircle size={26} className="text-white/40" aria-hidden />
      <span className="text-[12px] font-bold text-white/50">{label}</span>
    </div>
  );
}

/**
 * Messenger review graphics; click one to enlarge. Used on Shop and Home.
 * layout "marquee": endless moving row. layout "grid": still grid, 2 rows (5 across on desktop,
 * 2 across and 3 rows on mobile) with a button to show the rest.
 */
export function MessengerShots({ className = "ib-bg-a", layout = "marquee" }: { className?: string; layout?: "marquee" | "grid" }) {
  const [shot, setShot] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const n = MESSENGER_SHOTS.length;
  const step = useCallback((d: number) => setShot((i) => (i == null ? i : (i + d + n) % n)), [n]);
  const showChats = n > 0 || SHOW_PROOF_PLACEHOLDERS;
  // Marquee row: drifts on its own, swipeable either way, pauses while a shot is open.
  const drift = useDriftScroll<HTMLDivElement>(layout === "marquee" ? n * 5 : 0, shot != null);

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

  if (!showChats) return null;

  return (
    <div className={`ib-sec w-full ${className}`}>
      <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-8 md:py-16">
        <div className="text-center">
          <p className="ib-eyebrow text-[11px] font-extrabold uppercase tracking-[0.14em] text-[color:var(--ib-gold)] md:text-[13px]">Mensahe mula sa mga suki</p>
          <h2 className="mt-3 text-[28px] font-black uppercase leading-[1.1] tracking-tight text-white md:text-[38px] lg:text-[48px]">Mensahe mula sa mga <span className="whitespace-nowrap">Ka-IBgan</span></h2>
        </div>
        {/* Messenger screenshots */}
        {showChats && (
          <>
            {MESSENGER_SHOTS.length > 0 && layout === "grid" ? (
              <>
                <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
                  {MESSENGER_SHOTS.map((src, i) => (
                    <li key={src} className={showAll ? "" : i >= 10 ? "hidden" : i >= 6 ? "hidden md:block" : ""}>
                      <button
                        type="button"
                        onClick={() => setShot(i)}
                        aria-label={`Buksan ang review ${i + 1} sa ${n}`}
                        className="block w-full overflow-hidden rounded-[14px] border border-white/10 transition-colors hover:border-[color:var(--ib-gold)]"
                      >
                        <img src={src} alt={`Review ng customer sa Messenger ${i + 1}`} loading="lazy" width={1080} height={1080} className="aspect-square w-full object-cover" />
                      </button>
                    </li>
                  ))}
                </ul>
                {n > 6 && (
                  <div className={`mt-6 text-center ${n <= 10 ? "md:hidden" : ""}`}>
                    <button
                      type="button"
                      onClick={() => setShowAll((v) => !v)}
                      aria-expanded={showAll}
                      className="inline-flex items-center gap-2 rounded-full border border-[color:var(--ib-gold)] px-5 py-2.5 text-[14px] font-bold text-[color:var(--ib-gold)] transition-colors hover:bg-[color:var(--ib-gold)] hover:text-black"
                    >
                      {showAll ? "Itago" : `Tingnan lahat (${n})`}
                      <ChevronDown size={16} className={`transition-transform ${showAll ? "rotate-180" : ""}`} aria-hidden />
                    </button>
                  </div>
                )}
              </>
            ) : MESSENGER_SHOTS.length > 0 ? (
              <div
                ref={drift.ref}
                {...drift.handlers}
                className="ib-photo-marquee -mx-5 mt-8 !overflow-x-auto [scrollbar-width:none] md:mx-0 [&::-webkit-scrollbar]:hidden"
              >
                <ul className="flex w-max py-1">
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
              <ul className="-mx-5 mt-8 flex gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:justify-center md:px-0">
                {Array.from({ length: 5 }).map((_, i) => (
                  <li key={i} className="w-[170px] shrink-0 md:w-[190px]">
                    <Placeholder label="Messenger screenshot (takpan ang pangalan)" className="aspect-[9/16] w-full" />
                  </li>
                ))}
              </ul>
            )}
          </>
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

export default MessengerShots;
