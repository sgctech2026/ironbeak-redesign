import { Link } from "@tanstack/react-router";
import { Crosshair, Dumbbell, RotateCcw, ShoppingCart, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { HERO_SLIDES } from "@/config/draft-content";

/**
 * What the bird gets out of it. Wording stays at "suporta / tulong" level and
 * comes from the existing product benefit copy (no win or cure claims).
 * Layout: copy on the left; bottles on the right with the four outcomes
 * floating around them (stacked under the bottles on small screens).
 */
type Outcome = {
  icon: LucideIcon;
  /** Which product the outcome comes from. */
  from: string;
  title: string;
  sub: string;
  /** Desktop corner around the bottles. */
  pos: string;
  align: "left" | "right";
};

const OUTCOMES: Outcome[] = [
  { icon: Zap, from: "Drops", title: "Mas Matibay", sub: "Suporta sa stamina at endurance", pos: "xl:left-0 xl:top-[6%]", align: "left" },
  { icon: Crosshair, from: "Drops", title: "Alerto", sub: "Suporta sa focus at reaction", pos: "xl:right-0 xl:top-[2%]", align: "right" },
  { icon: RotateCcw, from: "Drops", title: "Mabilis Makabawi", sub: "Tulong sa recovery pagkatapos ng ensayo", pos: "xl:left-0 xl:bottom-[10%]", align: "left" },
  { icon: Dumbbell, from: "Power On", title: "Malakas Kumain", sub: "Suporta sa gana, bulto at resistensya", pos: "xl:right-0 xl:bottom-[16%]", align: "right" },
];

function OutcomeBadge({ icon: Icon, from, title, sub, pos, align }: Outcome) {
  const right = align === "right";
  return (
    <li
      className={`flex items-center gap-3 xl:absolute xl:z-10 xl:max-w-[235px] ${pos} ${right ? "xl:flex-row-reverse xl:text-right" : ""}`}
    >
      <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-[color:var(--ib-gold)]/35 bg-[radial-gradient(circle_at_35%_30%,#2a2218_0%,#120f0c_70%)] text-[color:var(--ib-gold)] shadow-[0_10px_30px_rgba(0,0,0,0.55),0_0_24px_rgba(255,193,7,0.18)] md:size-16">
        <Icon size={26} strokeWidth={1.9} aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="block text-[10px] font-extrabold uppercase tracking-[0.22em] text-[color:var(--ib-gold)]/70 md:text-[11px]">
          {from}
        </span>
        <span className="mt-0.5 block text-[14px] font-black uppercase tracking-[0.06em] text-white md:text-[16px]">{title}</span>
        <span className="mt-0.5 block text-[12px] leading-[1.4] text-white/65 md:text-[14px]">{sub}</span>
      </span>
    </li>
  );
}

/** `className` sets the section background so neighbours never match (default ib-bg-a). */
export function OutcomeBenefits({ className = "ib-bg-a" }: { className?: string }) {
  const combo = HERO_SLIDES.find((s) => s.slug === "combo") ?? HERO_SLIDES[0]!;

  return (
    <div className={`ib-sec ${className} w-full overflow-hidden`}>
      <section className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 py-14 md:px-8 md:py-20 xl:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] xl:gap-8 xl:py-24">
        {/* Copy */}
        <div className="text-center xl:text-left">
          <p className="inline-block rounded-full border border-[color:var(--ib-gold)]/45 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.24em] text-[color:var(--ib-gold)] md:text-[12px]">
            Ang Makukuha ng Manok Mo
          </p>
          <h2 className="mt-5 text-[28px] font-black uppercase leading-[1.02] tracking-tight md:text-[38px] xl:text-[40px] 2xl:text-[48px]">
            <span className="block text-[color:var(--ib-text)]">Handa sa Ensayo,</span>
            <span className="ib-text-gold block">Handa sa Laban.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[460px] text-[15px] leading-[1.6] text-white/75 md:text-[18px] xl:mx-0">
            Ito ang dahilan kung bakit binabalik-balikan ng mga suki.
          </p>
          <div className="mt-8 flex justify-center xl:justify-start">
            <Link
              to="/products"
              className="ib-cta-gold ib-shimmer inline-flex min-h-[58px] items-center justify-center gap-3 whitespace-nowrap rounded-full px-9 text-[16px] font-black uppercase tracking-[0.04em] text-[#1a1000] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 md:text-[18px]"
            >
              <ShoppingCart size={22} strokeWidth={2.75} aria-hidden />
              I-Order Na (COD)
            </Link>
          </div>
        </div>

        {/* Bottles with the outcomes around them */}
        <div className="relative xl:h-[520px]">
          <div className="relative flex justify-center xl:absolute xl:inset-0 xl:items-center">
            <span
              aria-hidden
              className="ib-cta-halo absolute left-1/2 top-1/2 size-[240px] -translate-x-1/2 -translate-y-1/2 rounded-full md:size-[360px]"
            />
            <img
              src={combo.img}
              alt="Iron Beak Drops at Power On"
              loading="lazy"
              decoding="async"
              className="ib-float relative h-[230px] w-auto object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.6)] md:h-[320px] xl:h-[330px]"
            />
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:mt-0">
            {OUTCOMES.map((o) => (
              <OutcomeBadge key={o.title} {...o} />
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export default OutcomeBenefits;
