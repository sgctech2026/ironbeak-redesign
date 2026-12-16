import { useEffect, useRef, useState } from "react";
import { Wind, Sprout, Target, Dumbbell, Activity, Zap, Droplets, FlaskConical, type LucideIcon } from "lucide-react";
import { KEY_ACTIVES } from "@/config/draft-content";

const ICONS: Record<string, LucideIcon> = { Wind, Sprout, Target, Dumbbell, Activity, Zap, Droplets };

type Active = (typeof KEY_ACTIVES)[number];

function ActiveCard({ a, index, visible }: { a: Active; index: number; visible: boolean }) {
  const Icon = ICONS[a.icon] ?? Wind;
  return (
    <div
      className={`ib-card ib-stack-card relative flex h-full min-h-[150px] items-start gap-4 overflow-hidden rounded-[18px] p-5 transition-[opacity,transform] duration-500 motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:transition-none md:min-h-[176px] md:p-6 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
      // Phones: each card sticks a little lower than the one before, so they pile up with a sliver showing.
      style={{ transitionDelay: `${index * 60}ms`, "--stack-top": `calc(var(--stack-base, 80px) + ${index * 14}px)` } as React.CSSProperties}
    >
      {/* Ingredient picture on the right, fading into the card on its left edge */}
      {a.img ? (
        <img
          src={a.img}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-[38%] object-cover [mask-image:linear-gradient(90deg,transparent_0%,#000_45%)]"
        />
      ) : null}
      <span
        aria-hidden
        className="relative flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-[linear-gradient(180deg,#ffe070_0%,#ffc107_55%,#f0a000_100%)] text-[#1a1000] shadow-[0_8px_20px_rgba(255,170,0,0.28)] md:size-14"
      >
        <Icon size={26} strokeWidth={2.1} />
      </span>
      <div className="relative min-w-0 pr-[27%]">
        <h3 className="text-[19px] font-black leading-[1.12] text-[color:var(--ib-text)] md:text-[22px]">{a.name}</h3>
        <p className="mt-1.5 text-[12px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--ib-gold)] md:text-[14px]">
          {a.role}
        </p>
        <p className="mt-2 text-[14px] leading-[1.45] text-[#E4E0DB] md:text-[15px]">{a.note}</p>
      </div>
    </div>
  );
}

export function Benefits() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const headRef = useRef<HTMLDivElement>(null);
  const [nav, setNav] = useState(64);
  const [stackBase, setStackBase] = useState(80);
  const [pull, setPull] = useState(0);

  // Phones: the heading sticks under the nav, and the cards stack just under the heading.
  useEffect(() => {
    const head = headRef.current;
    const navEl = document.querySelector<HTMLElement>("header.sticky");
    if (!head) return;
    const measure = () => {
      const n = navEl?.offsetHeight ?? 64;
      setNav(n);
      setStackBase(n + head.offsetHeight + 12);
      // The heading lets go at the same moment as the first card, so no card ever
      // slides up behind it: its sticky area ends one card (+ gap) before the grid does.
      const card = ref.current?.firstElementChild as HTMLElement | null;
      setPull(card ? card.offsetHeight + 12 : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(head);
    if (navEl) ro.observe(navEl);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className="ib-bg-red relative w-full overflow-x-clip px-5 py-14 md:px-8 md:py-20"
    >
      <div className="relative mx-auto max-w-[1440px]" style={{ "--stack-pull": `${pull}px` } as React.CSSProperties}>
        <div className="flow-root">
        <div
          ref={headRef}
          style={{ "--nav-h": `${nav}px` } as React.CSSProperties}
          className="ib-stack-head text-center"
        >
          <p className="ib-eyebrow text-[11px] font-extrabold uppercase tracking-[0.1em] md:tracking-[0.14em] text-[color:var(--ib-gold)] md:text-[15px] lg:text-[18px]">
            ANG NASA LOOB
          </p>
          <h2 className="mt-3 text-[28px] font-black uppercase leading-[1.1] tracking-tight text-[color:var(--ib-text)] md:text-[38px] lg:text-[48px]">
            Ito ang laman ng bawat patak
          </h2>
          <p className="mx-auto mt-3 max-w-[680px] text-[15px] font-medium leading-[1.5] text-white/90 md:text-[19px]">
            Para sa stamina, focus, lakas, at mas mabilis na recovery.
          </p>
        </div>

        <div
          ref={ref}
          style={{ "--stack-base": `${stackBase}px` } as React.CSSProperties}
          className="ib-stack-grid mt-9 grid auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 md:mt-10 md:gap-4 lg:grid-cols-3">
          {KEY_ACTIVES.map((a, i) => (
            <ActiveCard key={a.name} a={a} index={i} visible={visible} />
          ))}
        </div>
        </div>
        <div aria-hidden className="ib-stack-spacer" />

        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center gap-3">
            <FlaskConical size={22} strokeWidth={1.75} className="shrink-0 text-[color:var(--ib-gold)]" aria-hidden />
            <p className="text-[11px] font-bold uppercase tracking-[0.04em] text-white md:text-[14px]">
              Made in Thailand. Ginawa para sa gamefowl.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Benefits;