import { Link } from "@tanstack/react-router";
import { Crosshair, Dumbbell, RotateCcw, ShoppingCart, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { HERO_SLIDES } from "@/config/draft-content";

/**
 * What the bird gets out of it. Wording stays at "suporta / tulong" level and
 * comes from the existing product benefit copy (no win or cure claims).
 */
type Outcome = { icon: LucideIcon; title: string; sub: string };

const LEFT: Outcome[] = [
  { icon: Zap, title: "Mas Matibay sa Laban", sub: "Suporta sa stamina at endurance" },
  { icon: RotateCcw, title: "Mabilis Makabawi", sub: "Tulong sa recovery pagkatapos ng ensayo" },
];
const RIGHT: Outcome[] = [
  { icon: Crosshair, title: "Alerto at Nakatutok", sub: "Suporta sa focus at reaction" },
  { icon: Dumbbell, title: "Malakas Kumain, Maganda ang Katawan", sub: "Suporta sa gana, bulto at resistensya" },
];

function OutcomeCard({ icon: Icon, title, sub }: Outcome) {
  return (
    <li className="ib-card group flex h-full flex-col items-center rounded-[20px] border border-white/10 bg-[linear-gradient(170deg,rgba(28,22,20,0.9)_0%,rgba(12,10,10,0.95)_100%)] p-4 text-center transition-[border-color,transform] duration-200 md:p-6 [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-[color:var(--ib-gold)]/70">
      <span className="flex size-12 items-center justify-center rounded-[14px] bg-[linear-gradient(180deg,#ffe070_0%,#ffc107_55%,#f0a000_100%)] text-[#1a1000] shadow-[0_8px_22px_rgba(255,170,0,0.3)] md:size-14">
        <Icon size={26} strokeWidth={2.25} aria-hidden />
      </span>
      <h3 className="mt-3 text-[15px] font-extrabold leading-[1.2] text-white md:mt-4 md:text-[19px]">{title}</h3>
      <p className="mt-1.5 text-[13px] leading-[1.45] text-white/70 md:text-[15px]">{sub}</p>
    </li>
  );
}

/** `className` sets the section background so neighbours never match (default ib-bg-a). */
export function OutcomeBenefits({ className = "ib-bg-a" }: { className?: string }) {
  const combo = HERO_SLIDES.find((s) => s.slug === "combo") ?? HERO_SLIDES[0]!;

  return (
    <div className={`ib-sec ${className} w-full overflow-hidden`}>
      <section className="mx-auto max-w-[1240px] px-5 py-14 md:px-8 md:py-20 lg:py-24">
        <div className="text-center">
          <p className="ib-eyebrow text-[11px] font-extrabold uppercase tracking-[0.1em] text-[color:var(--ib-gold)] md:text-[15px] md:tracking-[0.14em] lg:text-[18px]">
            Ang Makukuha ng Manok Mo
          </p>
          <h2 className="mt-3 text-[30px] font-black uppercase leading-[1.05] tracking-tight text-[color:var(--ib-text)] md:text-[44px] lg:text-[56px]">
            Handa sa Ensayo, Handa sa Laban
          </h2>
          <p className="mx-auto mt-3 max-w-[560px] text-[15px] leading-[1.55] text-white/75 md:text-[18px]">
            Ito ang dahilan kung bakit binabalik-balikan ng mga suki.
          </p>
        </div>

        <div className="mt-10 grid items-center gap-6 md:mt-14 lg:grid-cols-[1fr_minmax(300px,380px)_1fr] lg:gap-8">
          {/* Bottles: first on mobile, centre on desktop */}
          <div className="relative flex justify-center lg:order-2">
            <span
              aria-hidden
              className="ib-cta-halo absolute left-1/2 top-1/2 size-[240px] -translate-x-1/2 -translate-y-1/2 rounded-full md:size-[380px]"
            />
            <img
              src={combo.img}
              alt="Iron Beak Drops at Power On"
              loading="lazy"
              decoding="async"
              className="ib-float relative h-[220px] w-auto object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.6)] md:h-[340px] lg:h-[380px]"
            />
          </div>

          <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:order-1 lg:grid-cols-1">
            {LEFT.map((o) => (
              <OutcomeCard key={o.title} {...o} />
            ))}
          </ul>
          <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:order-3 lg:grid-cols-1">
            {RIGHT.map((o) => (
              <OutcomeCard key={o.title} {...o} />
            ))}
          </ul>
        </div>

        <div className="mt-10 flex justify-center md:mt-14">
          <Link
            to="/products"
            className="ib-cta-gold ib-shimmer inline-flex min-h-[58px] items-center justify-center gap-3 whitespace-nowrap rounded-full px-9 text-[16px] font-black uppercase tracking-[0.04em] text-[#1a1000] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 md:text-[18px]"
          >
            <ShoppingCart size={22} strokeWidth={2.75} aria-hidden />
            I-Order Na (COD)
          </Link>
        </div>
      </section>
    </div>
  );
}

export default OutcomeBenefits;
