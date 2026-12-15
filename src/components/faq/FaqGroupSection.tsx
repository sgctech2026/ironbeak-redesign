import { ShoppingBag, Truck, Package, Droplets } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Accordion } from "@/components/shared/Accordion";
import type { FaqGroup } from "@/config/draft-content";

const ICONS: Record<string, LucideIcon> = { ShoppingBag, Truck, Package, Droplets };

export function FaqGroupSection({
  group,
  tone,
  defaultOpenIndex = null,
}: {
  group: FaqGroup;
  tone: "onDark" | "onSurface";
  defaultOpenIndex?: number | null;
}) {
  const Icon = ICONS[group.icon] ?? Package;
  const bg = tone === "onDark" ? "var(--ib-bg)" : "var(--ib-surface)";
  return (
    <div className="w-full" style={{ background: bg }}>
      <Section id={group.id} className="scroll-mt-[110px]">
        <div className="mx-auto max-w-[820px]">
          <div className="mb-5 flex items-center gap-3">
            <Icon size={24} className="text-[color:var(--ib-gold)]" aria-hidden />
            <h2 className="text-[22px] font-black uppercase tracking-tight text-[color:var(--ib-text)] md:text-[30px]">
              {group.title}
            </h2>
          </div>
          <Accordion items={group.items} tone={tone} defaultOpenIndex={defaultOpenIndex} />
        </div>
      </Section>
    </div>
  );
}

export default FaqGroupSection;