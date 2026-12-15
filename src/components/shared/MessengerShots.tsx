import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, MessageCircle, X } from "lucide-react";
import { MESSENGER_SHOTS, SHOW_PROOF_PLACEHOLDERS } from "@/config/shop-proof";

function Placeholder({ label, className }: { label: string; className: string }) {
  return (
    <div className={`flex shrink-0 flex-col items-center justify-center gap-2 rounded-[16px] border-2 border-dashed border-white/20 bg-white/[0.03] p-3 text-center ${className}`}>
      <MessageCircle size={26} className="text-white/40" aria-hidden />
      <span className="text-[12px] font-bold text-white/50">{label}</span>
    </div>
  );
}

/** Messenger review graphics as an endless carousel; click one to enlarge. Used on Shop and Home. */
export function MessengerShots({ className = "ib-bg-a" }: { className?: string }) {
  const [shot, setShot] = useState<number | null>(null);
  const n = MESSENGER_SHOTS.length;
  const step = useCallback((d: number) => setShot((i) => (i == null ? i : (i + d + n) % n)), [n]);
  const showChats = n > 0 || SHOW_PROOF_PLACEHOLDERS;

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
      <section className="mx-auto max-w-[1200px] px-5 py-12 md:px-8 md:py-16">
        <div className="text-center">
          <p className="ib-eyebrow text-[11px] font-extrabold uppercase tracking-[0.14em] text-[color:var(--ib-gold)] md:text-[13px]">Mensahe mula sa mga suki</p>
          <h2 className="mt-2 text-[26px] font-black uppercase leading-[1.1] text-white md:text-[38px]">Hindi kami ang nag-type nito.</h2>
        </div>
        {/* Messenger screenshots */}
        {showChats && (
          <>
            {MESSENGER_SHOTS.length > 0 ? (
              <div className="ib-photo-marquee -mx-5 mt-8 md:mx-0" style={{ ["--ib-photo-duration" as string]: `${n * 5}s` }}>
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
