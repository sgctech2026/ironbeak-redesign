import {
  Activity, Bone, Droplets, Dumbbell, Feather, ShieldPlus, Sprout,
  Target, Wind, Zap,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { KEY_ACTIVES, POWER_ON_ACTIVES } from "@/config/draft-content";

const ICONS: Record<string, LucideIcon> = {
  Wind, Target, Dumbbell, Activity, Zap, Droplets,
  ShieldPlus, Bone, Sprout, Feather,
};

export function ProductActives({ slug }: { slug: string }) {
  const actives = slug === "power-on" ? POWER_ON_ACTIVES : KEY_ACTIVES;
  return (
    <div className="w-full bg-[color:var(--ib-surface)]">
      <Section>
        <SectionHeading eyebrow="KEY ACTIVES" title="ANO ANG NASA LOOB" />
        <div className="mx-auto mt-8 grid max-w-[900px] grid-cols-2 gap-3 md:mt-10 md:grid-cols-3 md:gap-5">
          {actives.map((a) => {
            const Icon = ICONS[a.icon] ?? Zap;
            return (
              <div
                key={a.name}
                className="rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-bg)] p-4 md:p-5"
              >
                <Icon size={30} className="text-[color:var(--ib-gold)]" aria-hidden />
                <p className="mt-3 text-[17px] font-black uppercase text-[color:var(--ib-text)] md:text-[20px]">
                  {a.role}
                </p>
                <p className="mt-1 text-[13px] font-bold text-[color:var(--ib-gold)]">{a.name}</p>
                <p className="mt-2 text-[13px] text-[color:var(--ib-muted)] md:text-[14px]">{a.note}</p>
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}

export default ProductActives;