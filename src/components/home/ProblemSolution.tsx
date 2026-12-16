import { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronRight,
  MoveHorizontal,
  Dumbbell,
  RefreshCw,
  ShieldCheck,
  Target,
  Utensils,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { WHY_IRONBEAK } from "@/config/draft-content";

/** One icon per problem, in the same order as WHY_IRONBEAK. */
const ICONS: LucideIcon[] = [Zap, RefreshCw, ShieldCheck, Utensils, Dumbbell, Target];

/** Problem photo and matching "tugon" photo for each item, keyed by item.n. */
const IMG = (n: string, kind: "problema" | "tugon") => `/images/problems/${n}-${kind}.webp`;

function Card({
  item,
  index,
  className = "",
}: {
  item: (typeof WHY_IRONBEAK)[number];
  index: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  // Tapped/clicked open. On pointer devices hovering also reveals (pure CSS).
  const [open, setOpen] = useState(false);
  const Icon = ICONS[index % ICONS.length]!;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;
    if (reduced) setShown(true);

    let timer: number | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        if (!e) return;
        if (e.isIntersecting) setShown(true);
        // Phones have no hover, so play the reveal once the card is well in view.
        if (touch && e.intersectionRatio >= 0.6) {
          timer = window.setTimeout(() => setOpen(true), 450);
          io.disconnect();
        }
      },
      { threshold: [0.15, 0.6] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-open={open}
      className={`ib-card ib-card-hover ib-ba-card group relative flex h-full flex-col overflow-hidden rounded-[18px] transition-all duration-300 motion-reduce:transition-none ${className}`}
      style={{
        opacity: shown ? 1 : 0,
        // Leave transform unset once shown so the CSS hover lift can apply.
        transform: shown ? undefined : "translateY(12px)",
        transitionDelay: `${(index % 3) * 70}ms`,
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-pressed={open}
        aria-label={`${item.problem}: ${open ? "ipakita ang problema" : `ipakita ang tugon, ${item.solution}`}`}
        className="ib-ba relative block aspect-[16/10] w-full overflow-hidden focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-[color:var(--ib-gold)]"
      >
        <img
          src={IMG(item.n, "problema")}
          alt={item.problem}
          width={960}
          height={600}
          loading="lazy"
          decoding="async"
          className="ib-ba-before absolute inset-0 h-full w-full object-cover"
        />
        <img
          src={IMG(item.n, "tugon")}
          alt={item.solution}
          width={960}
          height={600}
          loading="lazy"
          decoding="async"
          className="ib-ba-after absolute inset-0 h-full w-full object-cover"
        />
        <span aria-hidden className="ib-ba-edge" />
        <span aria-hidden className="ib-ba-shade" />

        {/* State pill: PROBLEMA swaps to TUGON with the wipe. */}
        <span aria-hidden className="absolute left-3 top-3 md:left-4 md:top-4">
          <span className="ib-ba-pill ib-ba-pill--before">Problema</span>
          <span className="ib-ba-pill ib-ba-pill--after">Tugon</span>
        </span>

        {/* Hint chip */}
        <span
          aria-hidden
          className="ib-ba-hint absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-white backdrop-blur-sm md:bottom-4 md:right-4"
        >
          <MoveHorizontal size={14} strokeWidth={2.5} />
          <span className="ib-hint-pointer">Tingnan ang tugon</span>
          <span className="ib-hint-touch">I-tap</span>
        </span>
        {/* Same chip on the TUGON side, so it is clear a tap flips it back */}
        <span
          aria-hidden
          className="ib-ba-hint--after absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-white backdrop-blur-sm md:bottom-4 md:right-4"
        >
          <MoveHorizontal size={14} strokeWidth={2.5} />
          <span className="ib-hint-pointer">Tingnan ang problema</span>
          <span className="ib-hint-touch">I-tap</span>
        </span>
      </button>

      {/* Two text blocks share one grid cell so the card height never jumps;
          only the one that matches the photo is visible. */}
      <div className="grid flex-1 p-5 md:p-6 lg:p-7">
        <div className="ib-ba-text ib-ba-text--before [grid-area:1/1]">
          <div className="flex items-center gap-4">
            <span aria-hidden className="ib-icon-tile flex size-12 shrink-0 items-center justify-center rounded-[12px] lg:size-14">
              <Icon strokeWidth={2.25} className="size-6 text-[color:var(--ib-gold)] lg:size-7" />
            </span>
            <h3 className="text-[20px] font-bold leading-[1.2] tracking-[-0.01em] text-[color:var(--ib-text)] md:text-[21px] lg:text-[23px]">
              {item.problem}
            </h3>
          </div>
          <p className="mt-4 text-[15px] leading-[1.5] text-[#EEEBE7] md:text-[16px] lg:text-[17px]">{item.problemDesc}</p>
        </div>

        <div className="ib-ba-text ib-ba-text--after [grid-area:1/1]">
          <div className="flex items-center gap-4">
            <span aria-hidden className="ib-icon-tile ib-icon-tile--gold flex size-12 shrink-0 items-center justify-center rounded-[12px] lg:size-14">
              <Check strokeWidth={3} className="size-6 text-[#1a1200] lg:size-7" />
            </span>
            <h3 className="text-[20px] font-bold leading-[1.2] tracking-[-0.01em] text-[color:var(--ib-gold)] md:text-[21px] lg:text-[23px]">
              {item.solution}
            </h3>
          </div>
          <p className="mt-4 text-[15px] leading-[1.5] text-[#EEEBE7] md:text-[16px] lg:text-[17px]">{item.solutionDesc}</p>
        </div>
      </div>
    </div>
  );
}

export function ProblemSolution() {
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  // Desktop always shows every card. On mobile the list starts at three so the
  // section stays short, and the button reveals the rest.
  const showToggle = WHY_IRONBEAK.length > 3;

  const handleToggle = () => {
    const next = !expanded;
    setExpanded(next);
    if (!next && sectionRef.current) {
      const reduced =
        typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() => {
        sectionRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      });
    }
  };

  return (
    <div className="ib-sec ib-bg-a relative w-full overflow-hidden">
      <section ref={sectionRef} className="relative mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20 lg:py-24">
        <p className="ib-eyebrow text-[11px] font-extrabold uppercase tracking-[0.1em] md:tracking-[0.14em] text-[color:var(--ib-gold)] md:text-[15px] lg:text-[18px]">
          Mga Karaniwang Problema
        </p>
        <h2 className="mx-auto mt-3 text-center text-[28px] md:whitespace-nowrap font-black uppercase leading-[1.1] tracking-tight text-[color:var(--ib-text)] md:text-[38px] lg:text-[48px]">
          Ganito ba ang manok mo?
        </h2>
        <p className="mx-auto mt-3 max-w-[560px] text-center text-[15px] leading-[1.5] text-[#CFCBC6] md:text-[17px]">
          <span className="ib-hint-pointer">I-hover ang larawan para makita ang tugon ng Iron Beak.</span>
          <span className="ib-hint-touch">I-tap ang larawan para makita ang tugon ng Iron Beak.</span>
        </p>
        <div className="mt-8 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-2 md:gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-8">
          {WHY_IRONBEAK.map((item, i) => (
            <Card
              key={item.n}
              item={item}
              index={i}
              className={i >= 3 && !expanded ? "hidden md:block" : ""}
            />
          ))}
        </div>
        {showToggle && (
          <button
            type="button"
            onClick={handleToggle}
            aria-expanded={expanded}
            className="mx-auto mt-8 flex min-h-[50px] items-center md:hidden justify-center gap-2 rounded-full border-2 border-[color:var(--ib-gold)] bg-transparent px-8 text-[15px] font-extrabold uppercase tracking-[0.04em] text-[color:var(--ib-gold)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--ib-gold)] motion-reduce:transition-none [@media(hover:hover)]:hover:bg-[color:var(--ib-gold)] [@media(hover:hover)]:hover:text-black"
          >
            {expanded ? "Ipakita Lang ang Tatlo" : "Alamin Pa"}
            <ChevronRight
              size={20}
              strokeWidth={3}
              className={`shrink-0 transition-transform duration-200 motion-reduce:transition-none ${expanded ? "-rotate-90" : ""}`}
              aria-hidden
            />
          </button>
        )}
      </section>
    </div>
  );
}

export default ProblemSolution;
