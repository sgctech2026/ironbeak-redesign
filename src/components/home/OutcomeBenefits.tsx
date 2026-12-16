import { Link } from "@tanstack/react-router";
import { BicepsFlexed, ChevronRight, History, ShieldCheck, ShoppingCart, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { HERO_SLIDES } from "@/config/draft-content";

/**
 * What the bird gets out of it. Wording stays at "suporta / tulong" level
 * (no win or cure claims). Layout: copy on the left; bottles on the right
 * inside a glowing ring, with the four outcomes in glass cards around them
 * (stacked under the bottles below 1280px).
 */
type Outcome = {
  icon: LucideIcon;
  title: string;
  sub: string;
  /** Desktop corner around the bottles. */
  pos: string;
  side: "left" | "right";
};

const OUTCOMES: Outcome[] = [
  { icon: Zap, title: "Mas Matibay", sub: "Suporta sa resistensya at tibay.", pos: "xl:left-0 xl:top-[4%]", side: "left" },
  { icon: ShieldCheck, title: "Alerto", sub: "Suporta sa focus at reaction.", pos: "xl:right-0 xl:top-[4%]", side: "right" },
  {
    icon: History,
    title: "Mabilis Makabawi",
    sub: "Tulong sa recovery pagkatapos ng ensayo at laban.",
    pos: "xl:left-0 xl:top-[50%]",
    side: "left",
  },
  { icon: BicepsFlexed, title: "Malakas Kumain", sub: "Suporta sa gana, bulto at performance.", pos: "xl:right-0 xl:top-[50%]", side: "right" },
];

function OutcomeCard({ icon: Icon, title, sub, pos, side }: Outcome) {
  const left = side === "left";
  return (
    <li className={`relative flex items-center xl:absolute xl:z-10 xl:w-[280px] ${pos}`}>
      {/* Gold icon ring, half over the card's left edge */}
      <span className="relative z-10 flex size-[72px] shrink-0 items-center justify-center rounded-full border-2 border-[color:var(--ib-gold)] bg-[radial-gradient(circle_at_35%_30%,#2c1d0c_0%,#0f0b08_75%)] text-[color:var(--ib-gold)] shadow-[0_0_26px_rgba(255,170,0,0.35),inset_0_0_14px_rgba(255,170,0,0.18)] md:size-[84px]">
        <Icon size={36} strokeWidth={2} aria-hidden />
      </span>
      <span className="-ml-8 flex min-h-[112px] flex-1 flex-col justify-center rounded-[22px] border border-[color:var(--ib-gold)]/35 bg-[linear-gradient(135deg,rgba(40,24,14,0.78)_0%,rgba(12,9,8,0.82)_100%)] py-4 pl-12 pr-5 backdrop-blur-[2px] md:pl-14">
        <span className="block text-[17px] font-black uppercase leading-[1.1] tracking-[0.01em] text-white md:text-[22px]">
          {title}
        </span>
        <span className="mt-1.5 block text-[14px] leading-[1.45] text-white/85 md:text-[16px]">{sub}</span>
      </span>
      {/* Connector dot pointing at the bottles (desktop only) */}
      <span
        aria-hidden
        className={`absolute top-[calc(100%+14px)] hidden size-2.5 rounded-full bg-[color:var(--ib-gold)] shadow-[0_0_10px_rgba(255,170,0,0.8)] xl:block ${
          left ? "right-2" : "left-2"
        }`}
      />
      <span
        aria-hidden
        className={`absolute top-full hidden h-[18px] w-px bg-[color:var(--ib-gold)]/70 xl:block ${left ? "right-[13px]" : "left-[13px]"}`}
      />
    </li>
  );
}

/** `className` sets the section background so neighbours never match (default ib-bg-a). */
export function OutcomeBenefits({ className = "ib-bg-a" }: { className?: string }) {
  const combo = HERO_SLIDES.find((s) => s.slug === "combo") ?? HERO_SLIDES[0]!;

  return (
    <div className={`ib-sec ${className} w-full overflow-hidden`}>
      <section className="mx-auto grid max-w-[1360px] items-center gap-10 px-5 py-14 md:px-8 md:py-20 xl:grid-cols-[minmax(0,0.62fr)_minmax(0,1.38fr)] xl:gap-6 xl:py-24">
        {/* Copy */}
        <div className="text-center xl:text-left">
          <p className="inline-block rounded-full border-2 border-[color:var(--ib-gold)] px-5 py-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[color:var(--ib-gold)] md:text-[14px]">
            Ang Nakukuha ng Manok Mo
          </p>
          <h2 className="mt-5 text-[28px] font-black uppercase italic leading-[1.02] tracking-tight md:text-[38px] xl:text-[44px] 2xl:text-[52px]">
            <span className="block text-[color:var(--ib-text)]">Handa sa Ensayo,</span>
            <span className="ib-text-gold block">Handa sa Laban.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[440px] text-[15px] leading-[1.55] text-white/90 md:text-[19px] xl:mx-0">
            Ito ang dahilan kung bakit binabalik-balikan ng mga sabungero.
          </p>
          <div className="mt-8 flex justify-center xl:justify-start">
            <Link
              to="/products"
              className="ib-cta-gold ib-shimmer group inline-flex min-h-[60px] items-center justify-center gap-3 whitespace-nowrap rounded-full px-9 text-[16px] font-black uppercase tracking-[0.04em] text-[#1a1000] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 md:text-[19px]"
            >
              <ShoppingCart size={24} strokeWidth={2.5} aria-hidden />
              I-Order Na (COD)
              <ChevronRight size={22} strokeWidth={3} className="transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>

        {/* Bottles inside a glowing ring, outcomes around them */}
        <div className="relative xl:h-[560px]">
          <div className="relative flex justify-center xl:absolute xl:inset-0 xl:items-center">
            <span
              aria-hidden
              className="absolute left-1/2 top-1/2 size-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,60,20,0.38)_0%,rgba(160,10,0,0.18)_45%,transparent_70%)] md:size-[400px]"
            />
            <span
              aria-hidden
              className="absolute left-1/2 top-1/2 hidden size-[440px] -translate-x-1/2 -translate-y-[54%] rounded-full border-2 border-[rgba(255,120,40,0.55)] shadow-[0_0_40px_rgba(255,80,20,0.35),inset_0_0_40px_rgba(255,80,20,0.2)] xl:block"
            />
            <img
              src={combo.img}
              alt="Iron Beak Drops at Power On"
              loading="lazy"
              decoding="async"
              className="ib-float relative h-[240px] w-auto object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.65)] md:h-[330px] xl:h-[380px]"
            />
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:mt-0">
            {OUTCOMES.map((o) => (
              <OutcomeCard key={o.title} {...o} />
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export default OutcomeBenefits;
