import { AlertTriangle, FileQuestion } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DraftBadge } from "@/components/DraftBadge";
import { HOW_TO_USE } from "@/config/draft-content";

export function ProductHowToUse({ slug }: { slug: string }) {
  const entry = HOW_TO_USE[slug];
  if (!entry) return null;

  return (
    <div className="w-full bg-[color:var(--ib-bg)]">
      <Section>
        <SectionHeading eyebrow="PAANO GAMITIN" title={entry.headline} />

        <div className="mx-auto mt-8 max-w-[900px] md:mt-10">
          {entry.steps.length === 0 ? (
            <div className="flex flex-col items-center rounded-[var(--ib-radius)] border border-dashed border-[color:var(--ib-border)] bg-[color:var(--ib-surface)] p-7 text-center">
              <FileQuestion size={28} className="text-[color:var(--ib-muted)]" aria-hidden />
              <p className="mt-3 flex flex-wrap items-center justify-center gap-1 text-[15px] text-[color:var(--ib-muted)]">
                Ang dosage guide para sa produktong ito ay idadagdag pa.
                <DraftBadge />
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
              {entry.steps.map((s, i) => (
                <div
                  key={s.label}
                  className="rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-surface)] p-[18px]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--ib-gold)] text-[16px] font-black text-[#0D0D0D]">
                    {i + 1}
                  </span>
                  <p className="mt-3 text-[14px] font-extrabold uppercase tracking-[0.08em] text-[color:var(--ib-gold)]">
                    {s.label}
                  </p>
                  <p className="mt-1.5 text-[15px] leading-[1.6] text-[color:var(--ib-text)] md:text-[16px]">
                    {s.text}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div
            className="mt-5 rounded-[var(--ib-radius)] p-[18px]"
            style={{ background: "rgba(255,59,48,0.08)", border: "1px solid rgba(255,59,48,0.35)" }}
          >
            <div className="flex items-center gap-2">
              <AlertTriangle size={20} className="text-[color:var(--ib-cta)]" aria-hidden />
              <p className="text-[14px] font-black uppercase tracking-wide text-[color:var(--ib-text)]">
                PAALALA
              </p>
            </div>
            <ul className="mt-3 space-y-2">
              {entry.warnings.map((w) => (
                <li key={w} className="flex items-start gap-2 text-[14px] text-[color:var(--ib-text)]">
                  <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-[color:var(--ib-muted)]" />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </div>
  );
}

export default ProductHowToUse;