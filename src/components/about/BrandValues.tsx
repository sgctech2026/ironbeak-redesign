import { Zap, Bird, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BRAND_VALUES } from "@/config/draft-content";

const ICONS: Record<string, LucideIcon> = { Zap, Bird, ShieldCheck };

export function BrandValues() {
  return (
    <div className="w-full bg-[color:var(--ib-bg)]">
      <Section>
        <SectionHeading eyebrow="BRAND VALUES" title="Ang Pinaninindigan Namin" />
        <div className="mx-auto mt-8 grid max-w-[960px] grid-cols-1 gap-3 md:mt-10 md:grid-cols-3 md:gap-5">
          {BRAND_VALUES.map((v) => {
            const Icon = ICONS[v.icon] ?? Zap;
            return (
              <div
                key={v.title}
                className="rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-surface)] p-6 text-center transition-all duration-[180ms] motion-reduce:transition-none [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[color:var(--ib-gold)]"
              >
                <Icon size={34} className="mx-auto text-[color:var(--ib-gold)]" aria-hidden />
                <h3 className="mt-[14px] text-[20px] font-black uppercase tracking-tight text-[color:var(--ib-text)] md:text-[24px]">
                  {v.title}
                </h3>
                <p className="mt-[10px] text-[15px] leading-[1.6] text-[color:var(--ib-muted)] md:text-[16px]">
                  {v.text}
                </p>
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}

export default BrandValues;