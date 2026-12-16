import { Link } from "@tanstack/react-router";
import { ChevronRight, Package, PhoneCall, ShieldCheck, ShoppingCart, Truck } from "lucide-react";
import { HERO_SLIDES } from "@/config/draft-content";
import { useCatalog } from "@/hooks/useCatalog";
import { peso } from "@/lib/format";

/** Fixed positions so server and client render the same sparks (no hydration mismatch). */
const SPARKS = [
  [6, 78, 2.5, 7.5, -1.2], [14, 30, 1.8, 9, -4.1], [22, 88, 2.2, 6.4, -2.7], [31, 18, 1.6, 10, -6.3],
  [44, 70, 2.8, 8.2, -0.6], [52, 12, 1.5, 7, -3.4], [61, 84, 2, 9.4, -5.2], [68, 40, 1.7, 6.8, -1.9],
  [76, 92, 2.6, 8.8, -7.1], [83, 22, 1.9, 7.6, -2.2], [90, 64, 2.3, 9.8, -4.8], [95, 36, 1.6, 6.2, -0.9],
  [38, 46, 1.4, 11, -8.4], [57, 58, 1.8, 10.4, -6.6], [11, 54, 1.5, 8.6, -3.8], [72, 8, 2.1, 7.2, -5.6],
] as const;

const PROOF = [
  { icon: Truck, label: "COD Nationwide" },
  { icon: Package, label: "Bayad Pagdating" },
  { icon: PhoneCall, label: "Tatawagan Muna" },
  { icon: ShieldCheck, label: "Sariwa at Selyado" },
];

export function FinalCTA() {
  const { products, variants } = useCatalog();
  // Lowest single-unit price across the line-up, for "Mula ₱…".
  const singles = variants.filter(
    (v) => v.qty === 1 && v.price != null && products.some((p) => p.id === v.product_id),
  );
  const from = singles.length ? Math.min(...singles.map((v) => v.price as number)) : null;
  const bundle = HERO_SLIDES.find((s) => s.slug === "combo") ?? HERO_SLIDES[0]!;

  return (
    <div className="ib-bg-a relative w-full px-4 py-14 md:px-8 md:py-20 lg:py-24">
      <section className="ib-cta-card relative mx-auto max-w-[1160px] overflow-hidden rounded-[28px]">
        {/* Background sparks */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {SPARKS.map(([x, y, size, dur, delay], i) => (
            <span
              key={i}
              className="ib-ember-spark absolute rounded-full"
              style={
                {
                  left: `${x}%`,
                  top: `${y}%`,
                  width: `${size}px`,
                  height: `${size}px`,
                  backgroundColor: i % 3 === 0 ? "#FFC107" : "#FF8C3A",
                  boxShadow: `0 0 ${size * 3}px ${i % 3 === 0 ? "#FFC107" : "#FF6A1A"}`,
                  "--duration": `${dur}s`,
                  "--delay": `${delay}s`,
                  "--ember-drift": "-34px",
                  "--ember-opacity": 0.55,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <div className="relative grid items-center gap-6 px-6 pb-8 pt-10 md:grid-cols-[1.15fr_1fr] md:gap-8 md:px-12 md:py-14 lg:px-16 lg:py-16">
          {/* Copy */}
          <div className="order-2 text-center md:order-1 md:text-left">
            <p className="flex items-center justify-center gap-4 text-[11px] font-extrabold uppercase tracking-[0.28em] text-white md:justify-start md:text-[14px] md:tracking-[0.34em]">
              Huling Hakbang na Lang
              <span aria-hidden className="hidden h-[2px] w-16 bg-[color:var(--ib-gold)] md:block lg:w-24" />
            </p>
            <h2 className="mt-3 text-[28px] font-black uppercase italic leading-[1.02] tracking-tight md:text-[38px] lg:text-[48px]">
              <span className="ib-text-steel md:whitespace-nowrap">Simulan Na Ang</span>
              <br />
              <span className="ib-text-gold md:whitespace-nowrap">Paghahanda Ngayon</span>
            </h2>
            <p className="mx-auto mt-4 max-w-[520px] text-[15px] font-medium leading-[1.55] text-white md:mx-0 md:text-[19px]">
              Order ngayon, bayad pagdating. Padala sa buong Pilipinas, at tatawagan ka muna namin bago ipadala.
            </p>

            {from != null && (
              <div className="mt-6 flex justify-center md:justify-start">
                {/* Slanted red price tag */}
                <p className="inline-flex -skew-x-[12deg] items-center gap-3 rounded-[14px] border border-[rgba(255,120,90,0.45)] bg-[linear-gradient(135deg,#c4160e_0%,#8a0b07_55%,#5a0604_100%)] px-6 py-2.5 shadow-[0_10px_30px_rgba(120,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.18)] md:px-8 md:py-3">
                  <span className="skew-x-[12deg] text-[14px] font-extrabold uppercase italic tracking-[0.04em] text-white md:text-[18px]">Mula</span>
                  <span className="ib-text-gold skew-x-[12deg] text-[40px] font-black italic leading-none md:text-[56px]">{peso(from)}</span>
                </p>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Link
                to="/products"
                className="ib-cta-gold ib-shimmer inline-flex min-h-[60px] items-center justify-center gap-3 whitespace-nowrap rounded-full px-9 text-[17px] font-black uppercase tracking-[0.04em] text-[#1a1000] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 md:text-[18px]"
              >
                <ShoppingCart size={22} strokeWidth={2.75} aria-hidden />
                I-Order Na (COD)
              </Link>
              <Link
                to="/how-to-use"
                className="group inline-flex min-h-[60px] items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-white/35 px-7 text-[15px] font-extrabold uppercase tracking-[0.04em] text-white transition-colors duration-150 hover:border-white hover:bg-white/10"
              >
                Paano Gamitin
                <ChevronRight size={20} strokeWidth={3} className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden />
              </Link>
            </div>

            <ul className="mt-8 grid grid-cols-2 gap-y-4 md:flex md:items-center">
              {PROOF.map(({ icon: Icon, label }, i) => (
                <li
                  key={label}
                  className={`flex items-center justify-center gap-2.5 px-2 md:justify-start md:px-5 ${i === 0 ? "md:pl-0" : "md:border-l md:border-[color:var(--ib-gold)]/50"}`}
                >
                  <Icon size={30} strokeWidth={1.9} className="shrink-0 text-[color:var(--ib-gold)]" aria-hidden />
                  <span className="max-w-[110px] text-left text-[12px] font-extrabold uppercase leading-[1.2] tracking-[0.03em] text-white md:text-[13px]">{label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Product */}
          <div className="relative order-1 flex justify-center md:order-2">
            <span aria-hidden className="ib-cta-halo absolute left-1/2 top-1/2 size-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full md:size-[420px]" />
            <img
              src={bundle.img}
              alt="Power On at Iron Beak Drops"
              loading="lazy"
              decoding="async"
              className="ib-float relative h-[220px] w-auto object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.55)] md:h-[380px] lg:h-[420px]"
            />
            <span aria-hidden className="absolute bottom-0 left-1/2 h-6 w-[60%] -translate-x-1/2 rounded-[50%] bg-black/60 blur-md" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default FinalCTA;
