import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight, FileText, PackageCheck, ShoppingCart, type LucideIcon } from "lucide-react";

export const HOW_TO_ORDER_STEPS = [
  { n: 1, title: "PUMILI", desc: "Piliin ang produkto o bundle na bagay sa alaga mo." },
  { n: 2, title: "MAG-FILL UP", desc: "Ilagay ang pangalan, number, at address. Wala nang ibang tanong." },
  { n: 3, title: "BAYAD PAGDATING", desc: "Tatawagan ka namin para kumpirmahin. Bayad ka lang pagdating ng padala." },
];
const STEPS = HOW_TO_ORDER_STEPS;
const STEP_ICONS: LucideIcon[] = [ShoppingCart, FileText, PackageCheck];
const CTA_PILL =
  "ib-shimmer inline-flex min-h-[54px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[color:var(--ib-cta)] px-9 text-[15px] font-extrabold uppercase tracking-[0.04em] text-white transition-all duration-150 hover:-translate-y-px hover:bg-[color:var(--ib-cta-hover)] active:translate-y-0 md:text-[16px]";

export function HowToOrderSteps() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={timelineRef}>
      {/* ---------- MOBILE (unchanged) ---------- */}
      <div className="relative mx-auto mt-8 max-w-[520px] pb-6 md:hidden">
      <div className="relative space-y-[30px]">
        {STEPS.map((s, i) => (
          <div
            key={s.n}
            className="relative flex items-start gap-4"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(14px)",
              transition: `opacity 550ms ease-out ${i * 120}ms, transform 550ms cubic-bezier(0.22, 1, 0.36, 1) ${i * 120}ms`,
            }}
          >
            {/* Connecting line: this badge center → next badge center */}
            {i < STEPS.length - 1 && (
              <span
                aria-hidden
                className="pointer-events-none absolute left-[19px] top-5 bottom-[-50px] z-0 w-[2px]"
                style={{
                  background:
                    i === 0
                      ? "linear-gradient(to bottom, rgba(255,193,7,0) 0%, rgba(255,193,7,0.4) 22%)"
                      : "rgba(255,193,7,0.4)",
                }}
              />
            )}
            {/* Number badge */}
            <span
              aria-hidden
              className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[color:var(--ib-gold)] bg-[color:var(--ib-bg)] text-[color:var(--ib-gold)] shadow-[0_0_24px_rgba(255,193,7,0.14)]"
            >
              {(() => {
                const Icon = STEP_ICONS[i] ?? ShoppingCart;
                return <Icon size={19} strokeWidth={2.25} />;
              })()}
            </span>

            {/* Content */}
            <div className="pt-1.5">
              <h3 className="text-[16px] font-extrabold uppercase tracking-[0.04em] text-[color:var(--ib-text)] md:text-[18px]">
                {s.title}
              </h3>
              <p className="mt-1.5 max-w-[360px] text-[15px] font-normal leading-[1.6] text-[color:var(--ib-muted)] md:text-[15px]">
                {s.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div
        className="mt-[30px]"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(14px)",
          transition: `opacity 600ms ease-out ${STEPS.length * 120 + 80}ms, transform 600ms cubic-bezier(0.22, 1, 0.36, 1) ${STEPS.length * 120 + 80}ms`,
        }}
      >
        <Link to="/products" search={{ product: "power-on" }} hash="buy-box" className={`${CTA_PILL} w-full`}>
          Simulan ang Order
          <ChevronRight size={20} strokeWidth={3} aria-hidden />
        </Link>
      </div>
      </div>

      {/* ---------- DESKTOP ---------- */}
      <div className="hidden md:block">
        <div className="relative mx-auto mt-[72px] max-w-[1080px]">
          {/* Connecting line: badge center of card 1 → badge center of card 3 */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[16.666%] right-[16.666%] top-0 z-0 h-px"
            style={{
              background: "rgba(255,193,7,0.6)",
              opacity: visible ? 1 : 0,
              transition: "opacity 600ms ease-out",
            }}
          />
          <div className="grid grid-cols-3 items-stretch gap-7">
          {STEPS.map((s, i) => (
            <div
              key={s.n}
              className="relative z-10 flex h-full flex-col items-center px-7 pb-7 pt-10 text-center"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(14px)",
                transition: `opacity 550ms ease-out ${i * 80}ms, transform 550ms cubic-bezier(0.22, 1, 0.36, 1) ${i * 80}ms`,
              }}
            >
              <span
                aria-hidden
                className="absolute left-1/2 top-0 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[color:var(--ib-gold)] shadow-[0_0_26px_rgba(255,193,7,0.16)]"
                style={{ border: "2px solid var(--ib-gold)", background: "#0b0a0a" }}
              >
                {(() => {
                  const Icon = STEP_ICONS[i] ?? ShoppingCart;
                  return <Icon size={28} strokeWidth={2} />;
                })()}
              </span>
              <h3 className="mt-6 text-[16px] font-extrabold uppercase tracking-[0.04em] text-[color:var(--ib-text)] md:text-[20px]">
                {s.title}
              </h3>
              <p className="mt-2 text-[14px] font-normal leading-[1.6] text-[#D6D2CD] md:text-[16px]">{s.desc}</p>
            </div>
          ))}
          </div>
        </div>

        <div
          className="mt-12 flex justify-center"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(14px)",
            transition: `opacity 600ms ease-out ${STEPS.length * 80 + 80}ms, transform 600ms cubic-bezier(0.22, 1, 0.36, 1) ${STEPS.length * 80 + 80}ms`,
          }}
        >
          <Link to="/products" className={CTA_PILL}>
            Simulan ang Order
            <ChevronRight size={20} strokeWidth={3} aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HowToOrderSteps;
