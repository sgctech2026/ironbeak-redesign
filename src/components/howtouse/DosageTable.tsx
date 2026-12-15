import { useEffect, useRef, useState } from "react";
import {
  Activity,
  AlertTriangle,
  CalendarDays,
  CalendarRange,
  Check,
  Droplet,
  Weight,
} from "lucide-react";
import { Section } from "@/components/ui/Section";

const CARD_STYLE: React.CSSProperties = {
  background: "linear-gradient(180deg, #151515, #0D0D0D)",
  border: "1px solid rgba(255,193,7,0.15)",
  boxShadow: "0 16px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,193,7,0.06)",
};

function IconCircle({ children, caution = false }: { children: React.ReactNode; caution?: boolean }) {
  const accent = caution ? "var(--ib-cta)" : "var(--ib-gold)";

  return (
    <span
      aria-hidden
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
      style={{
        background: "#111111",
        border: `1.5px solid color-mix(in srgb, ${accent} 55%, transparent)`,
        boxShadow: `0 0 18px color-mix(in srgb, ${accent} 12%, transparent)`,
      }}
    >
      {children}
    </span>
  );
}

function CardTitle({ icon, title, caution = false }: { icon: React.ReactNode; title: string; caution?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <IconCircle caution={caution}>{icon}</IconCircle>
      <h3
        className={`min-w-0 text-[16px] font-extrabold uppercase leading-[1.3] tracking-[0.05em] md:text-[18px] ${
          caution ? "text-[color:var(--ib-cta)]" : "text-[color:var(--ib-text)]"
        }`}
      >
        {title}
      </h3>
    </div>
  );
}

const VALUE_CLS =
  "whitespace-nowrap text-[28px] font-black leading-[1.05] tracking-tight text-[color:var(--ib-gold)] md:text-[32px]";

function TimelineStep({
  label,
  detail,
  isLast,
}: {
  label: string;
  detail: string;
  isLast?: boolean;
}) {
  return (
    <li className="relative flex items-start gap-4 pb-6 last:pb-0">
      <span className="relative flex w-4 shrink-0 flex-col items-center">
        <span
          aria-hidden
          className="mt-[6px] h-3.5 w-3.5 rounded-full"
          style={{ background: "var(--ib-gold)", boxShadow: "0 0 12px rgba(255,193,7,0.35)" }}
        />
        {!isLast && (
          <span
            aria-hidden
            className="absolute left-1/2 top-[24px] h-[calc(100%-8px)] w-[2px] -translate-x-1/2"
            style={{ background: "rgba(255,193,7,0.25)" }}
          />
        )}
      </span>
      <span className="min-w-0">
        <span className="block text-[13px] font-extrabold uppercase tracking-[0.05em] text-[color:var(--ib-text)] md:text-[14px]">
          {label}
        </span>
        <span className="mt-1 block text-[15px] leading-[1.6] text-[color:var(--ib-muted)] md:text-[16px]">
          {detail}
        </span>
      </span>
    </li>
  );
}

const PROGRAMS = {
  "14 Araw": [
    { label: "Araw 1–13 · Pre-Conditioning", detail: "Ibigay araw-araw, diretso sa bibig." },
    { label: "Araw 14 · Pointing", detail: "Ibigay 30 minuto bago ang laban." },
  ],
  "21 Araw": [
    { label: "Araw 1–20 · Pre-Conditioning", detail: "Ibigay araw-araw, diretso sa bibig." },
    { label: "Araw 21 · Pointing", detail: "Ibigay 30 minuto bago ang laban." },
  ],
} as const;

type ProgramKey = keyof typeof PROGRAMS;

export function DosageTable() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [tab, setTab] = useState<ProgramKey>("14 Araw");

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
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const fade = (i: number): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(20px)",
    transition: `opacity 500ms ease-out ${i * 110}ms, transform 500ms cubic-bezier(0.22,1,0.36,1) ${i * 110}ms`,
  });

  const cardCls =
    "ib-dose-card flex h-full flex-col rounded-[24px] p-6 transition-[transform,border-color,box-shadow] duration-300 md:hover:-translate-y-1 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 motion-reduce:md:hover:translate-y-0";

  return (
    <div
      className="relative w-full overflow-hidden bg-[color:var(--ib-bg)]"
      style={{
        boxShadow:
          "inset 0 12px 24px -12px color-mix(in srgb, var(--ib-cta) 35%, transparent), inset 0 -12px 24px -12px color-mix(in srgb, var(--ib-cta) 35%, transparent)",
      }}
    >
      <Section>
        <div className="text-center">
          <p className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-[color:var(--ib-gold)] md:text-[14px]">
            GABAY SA PAGGAMIT
          </p>
          <h2 className="mt-3 text-[28px] font-black uppercase leading-[1.05] tracking-tight text-[color:var(--ib-text)] md:text-[44px]">
            TAMANG DOSAGE
          </h2>
        </div>

        <div ref={rootRef} className="mx-auto mt-9 max-w-[900px] md:mt-12">
          <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 md:gap-6">
            {/* CARD 1 — Weight */}
            <article className={cardCls} style={{ ...CARD_STYLE, ...fade(0) }}>
              <CardTitle
                icon={<Weight size={19} className="text-[color:var(--ib-gold)]" />}
                title="Dosage Batay sa Timbang"
              />
              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[color:var(--ib-muted)]">
                    Hanggang 1.7 kg
                  </p>
                  <p className={`mt-2 ${VALUE_CLS}`}>3 Drops</p>
                </div>
                <div
                  className="min-w-0 pl-3"
                  style={{ borderLeft: "1px solid var(--ib-border)" }}
                >
                  <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[color:var(--ib-muted)]">
                    1.8 kg pataas
                  </p>
                  <p className={`mt-2 ${VALUE_CLS}`}>5 Drops</p>
                </div>
              </div>
              <div className="mt-7 flex items-start gap-2.5">
                <Droplet size={17} className="mt-[2px] shrink-0 text-[color:var(--ib-gold)]" aria-hidden />
                <p className="text-[15px] leading-[1.6] text-[color:var(--ib-muted)] md:text-[16px]">
                  Direktang ipatak sa bibig.
                </p>
              </div>
            </article>

            {/* CARD 2 — 7-Day */}
            <article className={cardCls} style={{ ...CARD_STYLE, ...fade(1) }}>
              <CardTitle
                icon={<CalendarDays size={19} className="text-[color:var(--ib-gold)]" />}
                title="7-Araw na Program"
              />
              <ol className="mt-7">
                <TimelineStep label="Araw 1–6 · Pre-Conditioning" detail="Ibigay araw-araw, diretso sa bibig." />
                <TimelineStep label="Araw 7 · Pointing" detail="Ibigay 30 minuto bago ang laban." isLast />
              </ol>
            </article>

            {/* CARD 3 — 14 / 21 Day */}
            <article className={cardCls} style={{ ...CARD_STYLE, ...fade(2) }}>
              <CardTitle
                icon={<CalendarRange size={19} className="text-[color:var(--ib-gold)]" />}
                title="14-Araw at 21-Araw na Program"
              />
              <div
                role="tablist"
                aria-label="Programa"
                className="mt-6 grid grid-cols-2 gap-2 rounded-full p-1"
                style={{ background: "#111111", border: "1px solid var(--ib-border)" }}
              >
                {(Object.keys(PROGRAMS) as ProgramKey[]).map((k) => {
                  const active = k === tab;
                  return (
                    <button
                      key={k}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTab(k)}
                      className="min-h-[48px] rounded-full text-[15px] font-extrabold uppercase tracking-[0.08em] transition-colors duration-200 motion-reduce:transition-none"
                      style={
                        active
                          ? { background: "var(--ib-gold)", color: "#0D0D0D" }
                          : { background: "transparent", color: "var(--ib-muted)" }
                      }
                    >
                      {k}
                    </button>
                  );
                })}
              </div>
              <ol className="mt-7">
                {PROGRAMS[tab].map((s, i, arr) => (
                  <TimelineStep key={s.label} label={s.label} detail={s.detail} isLast={i === arr.length - 1} />
                ))}
              </ol>
            </article>

            {/* CARD 4 — Maintenance */}
            <article className={cardCls} style={{ ...CARD_STYLE, ...fade(3) }}>
              <CardTitle
                icon={<Activity size={19} className="text-[color:var(--ib-gold)]" />}
                title="Daily Maintenance"
              />
              <p className={`mt-7 ${VALUE_CLS}`}>3 DROPS</p>
              <p className="mt-2 text-[15px] leading-[1.6] text-[color:var(--ib-muted)] md:text-[16px]">araw-araw</p>
              <ul className="mt-6 space-y-3">
                {["Enerhiya", "Focus", "Endurance"].map((b) => (
                  <li key={b} className="flex items-center gap-3">
                    <Check size={18} className="shrink-0 text-[color:var(--ib-gold)]" aria-hidden />
                    <span className="text-[15px] font-semibold text-[color:var(--ib-text)] md:text-[16px]">{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          {/* PAALALA */}
          <div
            className="relative mt-6 overflow-hidden rounded-[24px] p-6 md:mt-8"
            style={{
              background: "linear-gradient(180deg, #151515, #0D0D0D)",
              border: "1px solid rgba(255,59,48,0.25)",
              boxShadow: "0 16px 40px rgba(0,0,0,0.5), 0 0 32px rgba(255,193,7,0.07)",
              ...fade(4),
            }}
          >
            <span
              aria-hidden
              className="absolute inset-y-0 left-0 w-[3px] rounded-full bg-[color:var(--ib-cta)]"
            />
            <CardTitle
              caution
              icon={<AlertTriangle size={19} className="text-[color:var(--ib-cta)]" />}
              title="Paalala"
            />
            <ul className="mt-6 space-y-4">
              {[
                "Huwag ihalo sa inuming tubig — diretso sa bibig lang, para maiwasan ang kontaminasyon.",
                "Para lang sa malusog at properly-conditioned na manok; ang maling paggamit ay maaaring makaapekto sa [kumpletuhin].",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <Check size={18} className="mt-[3px] shrink-0 text-[color:var(--ib-gold)]" aria-hidden />
                  <span className="text-[15px] leading-[1.6] text-[color:var(--ib-muted)] md:text-[16px]">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </div>
  );
}

export default DosageTable;
