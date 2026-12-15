import { Globe, Truck, PhoneCall, MessageCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WHY_US } from "@/config/draft-content";

const ICONS: Record<string, LucideIcon> = { Globe, Truck, PhoneCall, MessageCircle };

export function WhyUs() {
  return (
    <div className="w-full bg-[color:var(--ib-surface)]">
      <Section>
        <SectionHeading eyebrow="BAKIT KAMI" title="Ano ang Aasahan Mo" />
        <div className="mx-auto mt-8 grid max-w-[900px] grid-cols-1 gap-3 md:mt-10 md:grid-cols-2 md:gap-4">
          {WHY_US.map((w) => {
            const Icon = ICONS[w.icon] ?? Truck;
            return (
              <div
                key={w.title}
                className="flex min-h-[96px] items-start gap-[14px] rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-bg)] p-5"
              >
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[color:var(--ib-border)]"
                  style={{ background: "var(--ib-surface-2)" }}
                >
                  <Icon size={22} className="text-[color:var(--ib-gold)]" aria-hidden />
                </div>
                <div>
                  <p className="text-[15px] font-black uppercase tracking-[0.06em] text-[color:var(--ib-gold)] md:text-[16px]">
                    {w.title}
                  </p>
                  <p className="mt-1 text-[15px] leading-[1.6] text-[color:var(--ib-text)] md:text-[16px]">
                    {w.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}

export default WhyUs;