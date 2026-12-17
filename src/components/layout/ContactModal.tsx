import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Facebook, MessageSquareText, Phone, X, type LucideIcon } from "lucide-react";
import { useSettings } from "@/hooks/useSettings";
import { CONTACT_FALLBACK } from "@/config/draft-content";

type Option = { icon: LucideIcon; title: string; desc: string; href: string; external?: boolean; tone: "fb" | "gold" };

export function ContactModal({ onClose }: { onClose: () => void }) {
  const { settings } = useSettings();
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const messenger = settings.contact_messenger || (CONTACT_FALLBACK.messengerUrl !== "#" ? CONTACT_FALLBACK.messengerUrl : null);
  const phone = settings.contact_phone || CONTACT_FALLBACK.phoneDisplay;
  const digits = phone ? phone.replace(/[^\d+]/g, "") : "";

  const options: Option[] = [
    ...(messenger
      ? [{ icon: Facebook, title: "Facebook Messenger", desc: "Pinakamabilis na sagot. Message mo lang kami.", href: messenger, external: true, tone: "fb" as const }]
      : []),
    ...(digits
      ? [
          { icon: Phone, title: "Tumawag", desc: `Para sa order at tanong: ${phone}`, href: `tel:${digits}`, tone: "gold" as const },
          { icon: MessageSquareText, title: "Mag-text", desc: "I-text ang tanong mo, sasagutin ka namin.", href: `sms:${digits}`, tone: "gold" as const },
        ]
      : []),
  ];

  // Focus, Escape, a simple focus trap, and body scroll lock while open.
  useEffect(() => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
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
      document.body.style.overflow = prevOverflow;
      returnFocus.current?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-[120] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div aria-hidden onClick={onClose} className="ib-modal-backdrop absolute inset-0 bg-black/70 backdrop-blur-[6px]" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        className="ib-modal-panel relative w-full max-w-[480px] overflow-hidden rounded-t-[24px] border border-white/12 bg-[#121111] shadow-[0_30px_80px_rgba(0,0,0,0.6)] sm:rounded-[24px]"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-40"
          style={{ background: "radial-gradient(ellipse 70% 100% at 50% 0%, rgba(205,22,14,0.35), transparent 75%)" }}
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Isara"
          className="absolute right-3 top-3 z-10 flex size-10 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X size={22} />
        </button>

        <div className="relative px-5 pb-6 pt-7 sm:px-7 sm:pb-7 sm:pt-8">
          <span aria-hidden className="mx-auto mb-4 block h-1 w-10 rounded-full bg-white/20 sm:hidden" />
          <p className="text-center text-[12px] font-extrabold uppercase tracking-[0.14em] text-[color:var(--ib-gold)]">
            Makipag-ugnayan
          </p>
          <h2 id="contact-title" className="mt-2 text-center text-[26px] font-black leading-[1.1] text-white sm:text-[30px]">
            Kausapin Mo Kami
          </h2>
          <p className="mx-auto mt-2 max-w-[340px] text-center text-[14px] leading-[1.5] text-white/70 sm:text-[15px]">
            May tanong sa order, padala, o paggamit? Piliin kung paano mo kami gustong kausapin.
          </p>

          <ul className="mt-6 space-y-3">
            {options.map((o, i) => {
              const Icon = o.icon;
              return (
                <li key={o.title}>
                  <a
                    href={o.href}
                    {...(o.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    {...(i === 0 ? { "data-autofocus": true } : {})}
                    className="group flex items-center gap-4 rounded-[16px] border border-white/12 bg-white/[0.03] p-4 outline-none transition-colors hover:border-[color:var(--ib-gold)] hover:bg-white/[0.06] focus-visible:border-[color:var(--ib-gold)]"
                  >
                    <span
                      aria-hidden
                      className={`flex size-12 shrink-0 items-center justify-center rounded-[12px] ${
                        o.tone === "fb" ? "bg-[#1877F2] text-white" : "ib-icon-tile--gold text-[#241500]"
                      }`}
                    >
                      <Icon size={22} strokeWidth={2.25} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[16px] font-extrabold text-white">{o.title}</span>
                      <span className="mt-0.5 block text-[13px] leading-[1.4] text-white/65 sm:text-[14px]">{o.desc}</span>
                    </span>
                    <ChevronRight size={20} className="shrink-0 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:text-[color:var(--ib-gold)]" aria-hidden />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 border-t border-white/10 pt-5 text-center">
            <p className="text-[13px] text-white/60 sm:text-[14px]">Handa ka nang umorder? Hindi mo na kailangang mag-message.</p>
            <Link
              to="/products"
              onClick={onClose}
              className="ib-cta-fx mt-3 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[color:var(--ib-cta)] px-6 text-[15px] font-extrabold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[color:var(--ib-cta-hover)]"
            >
              I-Order Na (COD)
            </Link>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default ContactModal;
