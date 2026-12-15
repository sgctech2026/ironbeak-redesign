import { useEffect, useRef, useState } from "react";
import { Wind, Target, Dumbbell, Activity, Zap, Droplets, Globe, type LucideIcon } from "lucide-react";
import { KEY_ACTIVES } from "@/config/draft-content";

const ICONS: Record<string, LucideIcon> = { Wind, Target, Dumbbell, Activity, Zap, Droplets };

type Active = (typeof KEY_ACTIVES)[number];

function ActiveCard({ a, index, visible }: { a: Active; index: number; visible: boolean }) {
  const Icon = ICONS[a.icon] ?? Wind;
  return (
    <div
      className={`ib-card flex h-full items-center gap-4 rounded-[16px] p-4 transition-[opacity,transform] duration-500 motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:transition-none md:p-5 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <span aria-hidden className="ib-icon-tile flex h-14 w-14 shrink-0 items-center justify-center rounded-[12px]">
        <Icon size={28} strokeWidth={2} className="text-[color:var(--ib-gold)]" />
      </span>
      <div className="min-w-0">
        <h3 className="text-[17px] font-extrabold leading-[1.2] text-[color:var(--ib-text)] md:text-[19px]">{a.name}</h3>
        <p className="mt-0.5 text-[12px] font-extrabold uppercase tracking-[0.04em] text-[color:var(--ib-gold)] md:text-[13px]">
          {a.role}
        </p>
        <p className="mt-1 text-[14px] leading-[1.45] text-[#D6D2CD] md:text-[15px]">{a.note}</p>
      </div>
    </div>
  );
}

export function Benefits() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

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
      <div className="relative mx-auto max-w-[1160px]">
        <div className="text-center">
          <p className="ib-eyebrow text-[11px] font-extrabold uppercase tracking-[0.1em] md:tracking-[0.14em] text-[color:var(--ib-gold)] md:text-[15px] lg:text-[18px]">
            ANG NASA LOOB
          </p>
          <h2 className="mt-3 text-[30px] font-black uppercase leading-[1.1] tracking-tight text-[color:var(--ib-text)] md:text-[44px] lg:text-[56px]">
            KEY ACTIVES NA NAGTATRABAHO
          </h2>
          <p className="mx-auto mt-3 max-w-[620px] text-[15px] font-medium leading-[1.5] text-white/80 md:text-[17px]">
            Formulated para sa panabong — bawat ingredient may role.
          </p>
        </div>

        <div ref={ref} className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2 md:mt-10 md:gap-4 lg:grid-cols-3">
          {KEY_ACTIVES.map((a, i) => (
            <ActiveCard key={a.name} a={a} index={i} visible={visible} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <div className="ib-card inline-flex items-center gap-2.5 rounded-full px-[22px] py-3">
            <Globe size={18} strokeWidth={1.5} className="shrink-0 text-[color:var(--ib-gold)]" aria-hidden />
            <p className="text-[11px] font-semibold uppercase text-[color:var(--ib-muted)] md:text-[12px]">
              Made in Thailand. Ginawa para sa gamefowl.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Benefits;