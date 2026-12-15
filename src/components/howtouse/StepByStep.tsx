import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Section } from "@/components/ui/Section";
import { CTAButton } from "@/components/ui/CTAButton";
import { HOW_TO_USE } from "@/config/draft-content";

export function StepByStep() {
  const steps = HOW_TO_USE["power-on"].steps;
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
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

  const half = 50 / steps.length;

  return (
    <div className="w-full bg-[color:var(--ib-surface)]">
      <Section className="px-6 py-20 md:px-8 md:py-[88px]">
        <div className="mx-auto max-w-[640px] text-center">
          <p className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-[color:var(--ib-gold)] md:text-[14px]">
            STEP BY STEP
          </p>
          <h2 className="mt-3 text-[28px] font-black uppercase leading-[1.12] tracking-tight text-[color:var(--ib-text)] md:text-[42px]">
            Paraan ng Paggamit
          </h2>
        </div>

        <div ref={rootRef}>
          {/* MOBILE timeline */}
          <div className="relative mx-auto mt-8 max-w-[520px] pb-6 md:hidden">
            <div className="relative space-y-[30px]">
              {steps.map((s, i) => (
                <div
                  key={s.label}
                  className="relative flex items-start gap-4"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0)" : "translateY(14px)",
                    transition: `opacity 550ms ease-out ${i * 80}ms, transform 550ms cubic-bezier(0.22, 1, 0.36, 1) ${i * 80}ms`,
                  }}
                >
                  {i < steps.length - 1 && (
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
                  <span
                    aria-hidden
                    className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[color:var(--ib-gold)] bg-[color:var(--ib-surface)] text-[17px] font-black leading-none text-[color:var(--ib-gold)] shadow-[0_0_24px_rgba(255,193,7,0.14)]"
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0 pt-1.5">
                    <h3 className="text-[16px] font-extrabold uppercase tracking-[0.04em] text-[color:var(--ib-text)]">
                      {s.label}
                    </h3>
                    <p className="mt-1.5 max-w-[360px] text-[15px] font-normal leading-[1.6] text-[color:var(--ib-muted)]">
                      {s.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="mt-[30px]"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(14px)",
                transition: `opacity 600ms ease-out ${steps.length * 80 + 80}ms, transform 600ms cubic-bezier(0.22, 1, 0.36, 1) ${steps.length * 80 + 80}ms`,
              }}
            >
              <Link to="/products">
                <CTAButton variant="primary" size="lg" fullWidth className="rounded-[18px] shadow-[0_8px_32px_rgba(255,59,48,0.28)]">
                  TINGNAN ANG PRODUKTO
                </CTAButton>
              </Link>
            </div>
          </div>

          {/* DESKTOP */}
          <div className="hidden md:block">
            <div className="relative mx-auto mt-16 max-w-[1080px]">
              <div
                aria-hidden
                className="pointer-events-none absolute top-0 z-0 h-px"
                style={{
                  left: `${half}%`,
                  right: `${half}%`,
                  background: "rgba(255,193,7,0.35)",
                  opacity: visible ? 1 : 0,
                  transition: "opacity 600ms ease-out",
                }}
              />
              <div
                className="grid items-stretch gap-7"
                style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
              >
                {steps.map((s, i) => (
                  <div
                    key={s.label}
                    className="relative z-10 flex h-full min-w-0 flex-col items-center px-5 pb-7 pt-10 text-center"
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: visible ? "translateY(0)" : "translateY(14px)",
                      transition: `opacity 550ms ease-out ${i * 80}ms, transform 550ms cubic-bezier(0.22, 1, 0.36, 1) ${i * 80}ms`,
                    }}
                  >
                    <span
                      aria-hidden
                      className="absolute left-1/2 top-0 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[18px] font-black text-[color:var(--ib-gold)]"
                      style={{ border: "1.5px solid var(--ib-gold)", background: "var(--ib-surface)" }}
                    >
                      {i + 1}
                    </span>
                    <h3 className="mt-4 text-[16px] font-extrabold uppercase tracking-[0.04em] text-[color:var(--ib-text)] md:text-[18px]">
                      {s.label}
                    </h3>
                    <p className="mt-2 text-[14px] font-normal leading-[1.6] text-[color:var(--ib-muted)] md:text-[15px]">
                      {s.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="mt-12 flex justify-center"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(14px)",
                transition: `opacity 600ms ease-out ${steps.length * 80 + 80}ms, transform 600ms cubic-bezier(0.22, 1, 0.36, 1) ${steps.length * 80 + 80}ms`,
              }}
            >
              <Link to="/products">
                <CTAButton variant="primary" size="lg" className="rounded-[18px] px-8">
                  TINGNAN ANG PRODUKTO
                </CTAButton>
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}

export default StepByStep;
