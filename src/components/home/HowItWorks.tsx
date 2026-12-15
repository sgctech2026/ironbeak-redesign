import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronRight, FileText, PackageCheck, ShoppingCart, Truck, type LucideIcon } from "lucide-react";

const STEPS: { title: string; desc: string; icon: LucideIcon }[] = [
  { title: "Pumili", desc: "Piliin ang produkto o bundle na bagay sa alaga mo.", icon: ShoppingCart },
  { title: "Mag-Fill Up", desc: "Ilagay ang pangalan, number, at address.", icon: FileText },
  { title: "Bayad Pagdating", desc: "Bayaran ang order kapag natanggap na.", icon: PackageCheck },
];
const LAST = STEPS.length - 1;
/** Final stop after the last step: the end of the rail, at the order button. */
const END = STEPS.length;

/** Truck travel time between checkpoints, and the pause at each one while autoplaying. */
const DRIVE_MS = 900;
const PAUSE_MS = 450;

// useLayoutEffect warns during SSR; fall back to useEffect on the server.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * "Paano mag-order" as a delivery tracker. Each step has a checkpoint on the
 * rail right under its icon. When the card comes into view the truck drives
 * checkpoint to checkpoint, and a step only gets its check once the truck has
 * arrived there. Clicking a step drives the truck to it (forwards or back),
 * and the checks follow.
 */
export function HowItWorks() {
  const cardRef = useRef<HTMLDivElement>(null);
  const hRailRef = useRef<HTMLDivElement>(null);
  const vRailRef = useRef<HTMLSpanElement>(null);
  const tileRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const [vertical, setVertical] = useState(false);
  const [points, setPoints] = useState<number[]>([]); // checkpoint offsets along the rail, px
  const [target, setTarget] = useState(-1); // where the truck is heading (-1 = start)
  const [reached, setReached] = useState(-1); // last checkpoint the truck has arrived at
  const [dest, setDest] = useState(-1); // final stop; the truck halts at every checkpoint on the way
  const [autoplay, setAutoplay] = useState(false);
  const [reduced, setReduced] = useState(false);

  // Checkpoint positions: the centre of each step icon, measured along the rail.
  const measure = useCallback(() => {
    const isVertical = !window.matchMedia("(min-width: 768px)").matches;
    setVertical(isVertical);
    const rail = (isVertical ? vRailRef.current : hRailRef.current)?.getBoundingClientRect();
    if (!rail) return;
    setPoints([
      ...tileRefs.current.map((t) => {
        const b = t?.getBoundingClientRect();
        if (!b) return 0;
        return isVertical ? b.top + b.height / 2 - rail.top : b.left + b.width / 2 - rail.left;
      }),
      isVertical ? rail.height : rail.width,
    ]);
  }, []);

  useIsoLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (cardRef.current) ro.observe(cardRef.current);
    return () => ro.disconnect();
  }, [measure]);

  // Start once the card's middle has risen above 60% of the screen height.
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      setTarget(END);
      setReached(END);
      setDest(END);
      return;
    }
    let started = false;
    let timer: number | undefined;
    const check = () => {
      if (started) return;
      const r = el.getBoundingClientRect();
      if (r.bottom > 0 && r.top + r.height / 2 <= window.innerHeight * 0.6) {
        started = true;
        window.removeEventListener("scroll", check);
        window.removeEventListener("resize", check);
        timer = window.setTimeout(() => {
          setAutoplay(true);
          setDest(END);
          setTarget(0);
        }, 350);
      }
    };
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    check();
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  // Arrival: the check appears only after the drive to the checkpoint finishes.
  useEffect(() => {
    if (target === reached) return;
    const t = window.setTimeout(() => setReached(target), reduced ? 0 : DRIVE_MS);
    return () => window.clearTimeout(t);
  }, [target, reached, reduced]);

  // After arriving, carry on toward the destination one checkpoint at a time,
  // so every step on the way gets its check as the truck reaches it.
  useEffect(() => {
    if (reached !== target) return;
    if (target < dest) {
      const t = window.setTimeout(() => setTarget(target + 1), autoplay ? PAUSE_MS : 120);
      return () => window.clearTimeout(t);
    }
    if (target > dest) {
      // Destination changed to a step behind the truck while it was moving.
      setReached(dest);
      setTarget(dest);
    }
  }, [reached, target, dest, autoplay]);

  const goTo = (i: number) => {
    setAutoplay(false);
    setDest(i);
    // Driving back: steps the truck leaves behind lose their check straight away.
    if (i < reached && target === reached) {
      setReached(i);
      setTarget(i);
    }
  };

  const pos = target < 0 ? 0 : (points[target] ?? 0);
  const arrived = reached === END && target === END;

  const cta = (
    <Link
      to="/products"
      hash="buy-box"
      data-arrived={arrived}
      className="ib-ord-cta ib-shimmer group inline-flex min-h-[58px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[color:var(--ib-cta)] px-8 text-[16px] font-extrabold uppercase tracking-[0.04em] text-white transition-colors duration-150 hover:bg-[color:var(--ib-cta-hover)] sm:w-auto md:text-[17px]"
    >
      Simulan ang Order
      <ChevronRight size={20} strokeWidth={3} className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden />
    </Link>
  );

  return (
    <div className="ib-sec ib-bg-a relative w-full px-4 py-14 md:px-8 md:py-20 lg:py-24">
      <div
        ref={cardRef}
        className="ib-ord ib-card relative mx-auto max-w-[1420px] overflow-hidden rounded-[24px] px-5 py-8 md:px-10 md:py-10 lg:px-12"
        style={{ ["--ib-drive" as string]: reduced ? "0ms" : `${DRIVE_MS}ms` }}
      >
        <span aria-hidden data-on={arrived} className="ib-ord-glow pointer-events-none absolute inset-0" />

        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(200px,240px)_1px_1fr] lg:gap-9 xl:gap-12">
          {/* Heading (+ CTA on desktop) */}
          <div className="text-center lg:text-left">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[color:var(--ib-gold)] md:text-[15px]">
              Paano Mag-order?
            </p>
            <h2 className="mt-2 text-[30px] font-black leading-[1.08] tracking-tight text-white md:text-[40px] lg:text-[38px] xl:text-[42px]">
              Tatlong Hakbang Lang
            </h2>
          </div>

          <span aria-hidden className="hidden h-full min-h-[120px] w-px bg-white/15 lg:block" />

          {/* Steps + rail, with the order button in its own column on desktop so
              the rail spans exactly the width of the three steps. */}
          <div className="lg:grid lg:grid-cols-[1fr_auto] lg:items-center lg:gap-8">
          <div className="relative min-w-0">
            <ol className="relative grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-5">
              {/* Vertical rail (phones): runs through the step icons */}
              <span ref={vRailRef} aria-hidden className="absolute -top-2 bottom-6 left-6 w-[3px] -translate-x-1/2 rounded-full bg-white/10 md:hidden">
                <span className="ib-ord-vfill absolute inset-x-0 top-0 rounded-full" style={{ height: vertical ? pos : 0 }} />
              </span>

              {STEPS.map((s, i) => {
                const Icon = s.icon;
                const done = i <= reached;
                const heading = !done && i === target;
                return (
                  <li key={s.title} className="relative">
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Hakbang ${i + 1}: ${s.title}${done ? ", tapos na" : ""}`}
                      data-done={done}
                      data-heading={heading}
                      className="ib-ord-step group flex w-full items-start gap-4 rounded-[16px] text-left outline-none md:flex-col md:items-center md:gap-3 md:text-center focus-visible:ring-2 focus-visible:ring-[color:var(--ib-gold)] focus-visible:ring-offset-4 focus-visible:ring-offset-[#151414]"
                    >
                      <span
                        ref={(el) => {
                          tileRefs.current[i] = el;
                        }}
                        className="ib-ord-tile relative z-10 flex size-12 shrink-0 items-center justify-center rounded-[14px] md:size-14"
                      >
                        <Icon strokeWidth={2.25} className="size-6 md:size-7" aria-hidden />
                        <span aria-hidden className="ib-ord-check absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-[color:var(--ib-success)] text-black">
                          <Check size={12} strokeWidth={4} />
                        </span>
                      </span>
                      <span className="min-w-0 pt-0.5">
                        <span className="block text-[11px] font-extrabold uppercase tracking-[0.12em] text-white/45">
                          Hakbang {i + 1}
                        </span>
                        <span className="ib-ord-title mt-0.5 block text-[18px] font-extrabold leading-[1.2] md:text-[19px] lg:text-[21px]">
                          {s.title}
                        </span>
                        <span className="mt-1.5 block text-[14px] leading-[1.5] text-white/70 md:text-[15px]">{s.desc}</span>
                      </span>
                    </button>
                    {i < LAST && (
                      <ArrowRight
                        aria-hidden
                        size={20}
                        strokeWidth={2.5}
                        data-on={i + 1 <= reached}
                        className="ib-ord-arrow absolute -right-[20px] top-[18px] hidden md:block"
                      />
                    )}
                  </li>
                );
              })}
            </ol>

            {/* Horizontal rail (tablet and up): checkpoints under each step icon,
                ending at the order button the truck drives up to. */}
            <div ref={hRailRef} aria-hidden className="relative mt-8 hidden h-[3px] rounded-full bg-white/10 md:block">
              <span className="ib-ord-fill absolute inset-y-0 left-0 rounded-full" style={{ width: vertical ? 0 : pos }} />
              <span className="absolute left-0 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[color:var(--ib-gold)]" />
              {!vertical &&
                points.slice(0, STEPS.length).map((x, i) => (
                  <span
                    key={i}
                    data-done={i <= reached}
                    className="ib-ord-point absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{ left: x }}
                  />
                ))}
              <span
                className="ib-ord-truck absolute top-1/2 flex size-10 items-center justify-center rounded-full border border-[color:var(--ib-gold)] bg-[#141313] text-[color:var(--ib-gold)]"
                data-moving={target !== reached}
                style={{ left: vertical ? 0 : pos }}
              >
                <Truck size={20} strokeWidth={2.25} className="ib-ord-truck-icon" />
              </span>
            </div>
            <p className="mt-4 hidden text-center text-[12px] text-white/40 md:block">I-click ang hakbang para makita ang byahe.</p>
          </div>
          <div className="hidden lg:block">{cta}</div>
          </div>

          {/* CTA (phones and tablets) */}
          <div className="flex justify-center lg:hidden">{cta}</div>
        </div>
      </div>
    </div>
  );
}

export default HowItWorks;
