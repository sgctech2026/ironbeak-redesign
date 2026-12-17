import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "@tanstack/react-router";
import { ShoppingCart, X } from "lucide-react";
import { FREE_GIFT } from "@/config/promo";
import { peso } from "@/lib/format";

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
        className="ib-modal-panel relative w-full max-w-[420px] overflow-hidden rounded-[22px] border border-[rgba(255,59,48,0.5)] bg-[#120a0a] shadow-[0_0_60px_rgba(255,40,24,0.35),0_30px_80px_rgba(0,0,0,0.7)]"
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
          className="mx-auto block aspect-square max-h-[52vh] w-full object-contain"
        />
        <div className="px-5 pb-5 pt-4 text-center">
          <h2 id="promo-title" className="text-[22px] font-black uppercase leading-[1.1] text-white">
            3 Iron Beak Drops + Libreng Advantage
          </h2>
          <p className="mt-1.5 text-[14px] text-white/75">
            {peso(999)} lang, may kasamang {FREE_GIFT.name} ({peso(FREE_GIFT.worth)} ang halaga).
          </p>
          <Link
            to="/checkout"
            search={{ variant: "drops-3" }}
            data-autofocus
            onClick={close}
            className="ib-shimmer mt-4 inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-[var(--ib-radius)] bg-[color:var(--ib-cta)] px-5 text-[16px] font-black uppercase tracking-[0.04em] text-white shadow-[0_10px_30px_rgba(255,59,48,0.45)] transition-colors hover:bg-[color:var(--ib-cta-hover)]"
          >
            <ShoppingCart size={19} strokeWidth={2.5} aria-hidden />
            Kunin ang promo · {peso(999)}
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
