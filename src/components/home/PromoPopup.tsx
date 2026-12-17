import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Gift, X } from "lucide-react";
import { peso } from "@/lib/format";
import { FREE_GIFT } from "@/config/promo";
import { PromoMath } from "@/components/promo/PromoMath";

/** Promo pop-up shown each time the home page loads (after a short pause). Off when the promo is off. */
export function PromoPopup({ delayMs = 1200 }: { delayMs?: number }) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!FREE_GIFT.active) return;
    const t = window.setTimeout(() => setOpen(true), delayMs);
    return () => window.clearTimeout(t);
  }, [delayMs]);

  // Escape, focus on the order button, simple focus trap, body scroll lock while open.
  useEffect(() => {
    if (!open) return;
    const back = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !panel) return;
      const items = [...panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")];
      if (!items.length) return;
      const first = items[0]!;
      const last = items[items.length - 1]!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      back?.focus?.();
    };
  }, [open, close]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
      <div aria-hidden onClick={close} className="ib-modal-backdrop absolute inset-0 bg-black/75 backdrop-blur-[6px]" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="promo-title"
        className="ib-modal-panel relative max-h-[calc(100dvh-32px)] w-full max-w-[420px] overflow-y-auto rounded-[22px] md:grid md:max-w-[880px] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center md:overflow-hidden border border-[rgba(255,59,48,0.5)] bg-[#120a0a] shadow-[0_0_60px_rgba(255,40,24,0.35),0_30px_80px_rgba(0,0,0,0.7)]"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Isara"
          className="absolute right-2.5 top-2.5 z-10 flex size-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
        >
          <X size={22} />
        </button>
        <img
          src={FREE_GIFT.banner}
          alt="3 bote ng Iron Beak Drops sa ₱999 na may libreng Advantage by Iron Beak"
          width={1080}
          height={1080}
          className="mx-auto block aspect-square max-h-[38vh] w-full object-contain md:h-full md:max-h-[min(440px,calc(100dvh-32px))] md:object-cover"
        />
        <div className="px-5 pb-4 pt-3 text-center md:px-8 md:py-8 md:text-left">
          <h2 id="promo-title" className="text-[22px] font-black uppercase leading-[1.1] text-white md:pr-8 md:text-[28px]">
            3 Iron Beak Drops + Libreng Advantage
          </h2>
          <PromoMath compact className="mt-3" />
          <Link
            to="/checkout"
            search={{ variant: "drops-3" }}
            data-autofocus
            onClick={close}
            className="ib-promo-cta mt-4 block w-full outline-none focus-visible:ring-4 focus-visible:ring-white/70"
          >
            <span className="ib-promo-cta__inner flex min-h-[62px] items-center gap-2.5 py-2 pl-2 pr-3 min-[380px]:gap-3 min-[380px]:pr-4">
              <span className="ib-promo-cta__gift flex size-10 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(180deg,#ffe070,#f0a000)] text-[#7a0f08] shadow-[0_2px_8px_rgba(0,0,0,0.35)]">
                <Gift size={22} strokeWidth={2.5} aria-hidden />
              </span>
              <span className="min-w-0 flex-1 text-left leading-tight">
                <span className="block whitespace-nowrap text-[14px] font-black min-[380px]:text-[16px] uppercase tracking-[0.02em] text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.35)]">
                  Kunin ang promo
                </span>
                <span className="mt-0.5 block whitespace-nowrap text-[11px] font-bold min-[380px]:text-[12px] text-white/90">
                  {peso(FREE_GIFT.price)} · Libre ang Advantage
                </span>
              </span>
              <span className="ib-promo-cta__arrow flex size-8 shrink-0 items-center justify-center rounded-full bg-white/20">
                <ChevronRight size={20} strokeWidth={3} className="text-white" aria-hidden />
              </span>
            </span>
          </Link>
          <button
            type="button"
            onClick={close}
            className="mt-3 text-[14px] font-semibold text-white/60 underline underline-offset-4 hover:text-white"
          >
            Mamaya na lang
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
