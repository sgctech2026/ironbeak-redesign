import { ShoppingBag, Truck, Droplets, Store } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CONTACT_REASONS } from "@/config/draft-content";

const ICONS: Record<string, LucideIcon> = { ShoppingBag, Truck, Droplets, Store };

export function ContactReasons() {
  return (
    <div className="w-full bg-[color:var(--ib-surface)]">
      <Section>
        <SectionHeading eyebrow="ANO ANG ITATANONG" title="Saan Kami Makakatulong" />
        <div className="mx-auto mt-8 grid max-w-[900px] grid-cols-1 gap-3 md:mt-10 md:grid-cols-2 md:gap-4">
          {CONTACT_REASONS.map((r) => {
            const Icon = ICONS[r.icon] ?? ShoppingBag;
            return (
              <div
                key={r.title}
                className="flex min-h-[92px] items-start gap-[14px] rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-bg)] p-5"
              >
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[color:var(--ib-border)]"
                  style={{ background: "var(--ib-surface-2)" }}
                >
                  <Icon size={20} className="text-[color:var(--ib-gold)]" aria-hidden />
                </div>
                <div>
                  <p className="text-[15px] font-black uppercase tracking-[0.06em] text-[color:var(--ib-gold)]">
                    {r.title}
                  </p>
                  <p className="mt-1 text-[15px] leading-[1.6] text-[color:var(--ib-text)] md:text-[16px]">
                    {r.text}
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

export default ContactReasons;