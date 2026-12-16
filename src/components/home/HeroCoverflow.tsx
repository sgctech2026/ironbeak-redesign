import { useCallback, useEffect, useRef, useState } from "react";
import { HERO_SLIDES } from "@/config/draft-content";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

export function HeroCoverflow({ active, setActive }: { active: number, setActive: (i: number) => void }) {
  const slides = HERO_SLIDES;
  const total = slides.length;
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const dragX = useRef<number | null>(null);
  const resumeTimer = useRef<number | null>(null);

  const pauseThenResume = useCallback(() => {
    setPaused(true);
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setPaused(false), 3000);
  }, []);

  useEffect(
    () => () => {
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    },
    [],
  );

  const go = (dir: number) => {
    pauseThenResume();
    setActive((active + dir + total) % total);
  };

  useEffect(() => {
    if (reduced || paused || total < 2) return;
    const t = window.setInterval(() => setActive((active + 1) % total), 4500);
    return () => window.clearInterval(t);
  }, [reduced, paused, total, active, setActive]);

  const offsetOf = (i: number) => {
    let d = i - active;
    if (d > total / 2) d -= total;
    if (d < -total / 2) d += total;
    return d;
  };

  return (
    <div
      className="relative w-full select-none"
      onPointerDown={(e) => {
        dragX.current = e.clientX;
        pauseThenResume();
      }}
      onPointerUp={(e) => {
        if (dragX.current == null) return;
        const dx = e.clientX - dragX.current;
        dragX.current = null;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      }}
    >
      <div
        className="relative mx-auto h-[330px] w-full md:h-[560px]"
        style={{ perspective: reduced ? undefined : "1100px" }}
      >
        {/* Warm glow ring behind the bottles, tying them to the page's red/gold look. */}
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 size-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full md:size-[440px]">
          <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,90,30,0.38)_0%,rgba(200,30,20,0.18)_45%,transparent_70%)] blur-[6px]" />
          <span className="absolute inset-[6%] rounded-full border-2 border-[rgba(255,120,40,0.55)] shadow-[0_0_40px_rgba(255,90,30,0.45),inset_0_0_30px_rgba(255,90,30,0.25)]" />
        </div>
        {/* Contact shadow so the bottles sit on the floor instead of floating. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-[14%] -bottom-3 h-[40px] rounded-[50%]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 40%, transparent 70%)",
          }}
        />
        {slides.map((s, i) => {
          const d = offsetOf(i);
          const isActive = d === 0;
          const visible = Math.abs(d) <= 1;
          const style: React.CSSProperties = reduced
            ? {
                opacity: isActive ? 1 : 0,
                transition: "opacity 380ms ease",
                pointerEvents: isActive ? "auto" : "none",
              }
            : {
                transform: `translate(-50%, -50%) translateX(${d * 38}%) translateZ(${
                  isActive ? 0 : -220
                }px) rotateY(${d * -32}deg) scale(${isActive ? 1 : 0.78})`,
                filter: isActive ? "none" : "blur(1.5px) brightness(0.7)",
                opacity: visible ? (isActive ? 1 : 0.75) : 0,
                zIndex: isActive ? 3 : 1,
                transition:
                  "transform 380ms ease, opacity 380ms ease, filter 380ms ease",
                pointerEvents: visible ? "auto" : "none",
              };
          return (
            <button
              key={i}
              type="button"
              aria-label={`Larawan ${i + 1} sa ${total}`}
              aria-current={isActive ? "true" : undefined}
              tabIndex={isActive ? -1 : 0}
              onClick={() => {
                if (!isActive) {
                  pauseThenResume();
                  setActive(i);
                }
              }}
              className="absolute left-1/2 top-1/2 block h-full w-[72%] cursor-pointer md:w-[70%]"
              style={{
                ...(reduced
                  ? { transform: "translate(-50%, -50%)" }
                  : { transformStyle: "preserve-3d" }),
                ...style,
              }}
            >
              <img
                src={s.img}
                alt={s.headline}
                className="h-full w-full rounded-[20px] object-contain"
                style={{
                  filter: isActive
                    ? "drop-shadow(0 18px 22px rgba(0,0,0,0.6))"
                    : undefined,
                }}
                loading="eager"
                fetchPriority={isActive ? "high" : "low"}
                decoding="async"
                draggable={false}
              />
            </button>
          );
        })}
      </div>

      <div className="relative z-10 mt-2 flex items-center justify-center">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Pumunta sa larawan ${i + 1}`}
            aria-current={i === active ? "true" : undefined}
            onClick={() => {
              pauseThenResume();
              setActive(i);
            }}
            className="flex size-7 items-center justify-center"
          >
            <span
              className={`block h-[7px] w-[7px] rounded-full transition-colors motion-reduce:transition-none ${
                i === active
                  ? "bg-[color:var(--ib-gold)]"
                  : "bg-[color:var(--ib-border)] opacity-40"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default HeroCoverflow;
