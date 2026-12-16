import { Link } from "@tanstack/react-router";
import { ChevronRight, PhoneCall, ShoppingCart, Truck, Wallet } from "lucide-react";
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

/** Same 4 order steps as the Shop buy box. */
const ORDER_STEPS = [
  { icon: ShoppingCart, label: "Mag-order" },
  { icon: PhoneCall, label: "Tatawagan ka" },
  { icon: Truck, label: "Ipapadala" },
  { icon: Wallet, label: "Bayad pagdating" },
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
      <section className="ib-cta-card ib-cta-card--dark relative mx-auto max-w-[1440px] overflow-hidden rounded-[28px]">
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

        <div className="relative grid items-center gap-4 px-5 pb-6 pt-7 md:grid-cols-[1.15fr_1fr] md:gap-8 md:px-12 md:py-14 lg:px-16 lg:py-16">
          {/* Copy */}
          {/* Phones: this wrapper dissolves so the order is heading → bottles → price/buttons/steps */}
          <div className="max-md:contents md:order-1 md:text-left">
            <div className="order-1 text-left">
            <p className="flex items-center gap-4 text-[11px] font-extrabold uppercase tracking-[0.28em] text-white md:text-[14px] md:tracking-[0.34em]">
              Huling Hakbang na Lang
            </p>
            <h2 className="mt-2 text-[26px] md:mt-3 md:text-[28px] font-black uppercase leading-[1.02] tracking-tight text-white md:text-[38px] lg:text-[48px]">
              <span className="md:whitespace-nowrap">Simulan Na Ang</span>
              <br />
              <span className="md:whitespace-nowrap">Paghahanda Ngayon</span>
            </h2>
            <p className="mt-3 max-w-[560px] border-l-[3px] border-[#e8211b] pl-3 text-[14px] font-medium leading-[1.45] md:mt-4 md:pl-4 md:text-[15px] md:leading-[1.5] text-white/90 md:pl-5 md:text-[19px]">
              Order ngayon, bayad pagdating. Padala sa buong Pilipinas, at tatawagan ka muna namin bago ipadala.
            </p>
            </div>

            <div className="order-3 text-center md:text-left">

            {from != null && (
              <div className="mt-1 flex justify-center md:mt-6 md:justify-start">
                {/* Slanted red price tag */}
                <p className="inline-flex -skew-x-[12deg] items-center gap-3 rounded-[14px] border border-[rgba(255,120,90,0.45)] bg-[linear-gradient(135deg,#c4160e_0%,#8a0b07_55%,#5a0604_100%)] px-5 py-1.5 shadow-[0_10px_30px_rgba(120,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.18)] md:px-8 md:py-3">
                  <span className="skew-x-[12deg] text-[14px] font-extrabold uppercase italic tracking-[0.04em] text-white md:text-[18px]">Mula</span>
                  <span className="ib-text-gold skew-x-[12deg] text-[32px] font-black italic leading-none md:text-[56px]">{peso(from)}</span>
                </p>
              </div>
            )}

            <div className="mx-auto mt-4 flex w-full max-w-[340px] flex-col gap-2.5 sm:max-w-none sm:flex-row md:mt-6 sm:justify-center md:justify-start">
              <Link
                to="/products"
                className="ib-cta-gold ib-shimmer inline-flex min-h-[52px] md:min-h-[60px] items-center justify-center gap-3 whitespace-nowrap rounded-full px-9 text-[17px] font-black uppercase tracking-[0.04em] text-[#1a1000] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 md:text-[18px]"
              >
                <ShoppingCart size={22} strokeWidth={2.75} aria-hidden />
                I-Order Na (COD)
                <ChevronRight size={20} strokeWidth={3} aria-hidden />
              </Link>
              <Link
                to="/how-to-use"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-white/70 md:min-h-[60px] px-7 text-[15px] font-extrabold uppercase tracking-[0.04em] text-white transition-colors duration-150 hover:border-white hover:bg-white/10"
              >
                Paano Gamitin
                <ChevronRight size={20} strokeWidth={3} className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden />
              </Link>
            </div>

            <ol className="mx-auto mt-5 grid max-w-[600px] grid-cols-4 divide-x divide-white/15 rounded-[16px] border border-white/10 bg-black/40 py-3 md:mx-0 md:mt-8 md:py-5">
              {ORDER_STEPS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex flex-col items-center gap-1.5 px-1 md:gap-2 text-center">
                  <Icon className="size-5 text-[color:var(--ib-gold)] md:size-8" strokeWidth={1.75} aria-hidden />
                  <span className="text-[11px] font-bold leading-tight text-white md:text-[15px]">{label}</span>
                </li>
              ))}
            </ol>
            </div>
          </div>

          {/* Product */}
          <div className="relative order-2 flex justify-center pb-3 md:order-2 md:pb-0">
            <span aria-hidden className="absolute left-1/2 top-1/2 size-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,70,30,0.45)_0%,rgba(200,20,10,0.2)_45%,transparent_70%)] md:size-[480px]" />
            <img
              src={bundle.img}
              alt="Power On at Iron Beak Drops"
              loading="lazy"
              decoding="async"
              className="relative z-[1] h-[190px] w-auto object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.6)] md:h-[400px] lg:h-[460px]"
            />
            {/* Dark stone pedestal the bottles stand on */}
            <span aria-hidden className="absolute bottom-[-14px] left-1/2 h-[46px] w-[78%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_50%_30%,#4a2a22_0%,#2a1410_55%,#120807_100%)] shadow-[0_18px_30px_rgba(0,0,0,0.6),inset_0_3px_6px_rgba(255,120,60,0.25)] max-md:bottom-[2px] max-md:h-[32px] max-md:w-[86%] max-md:border-t-2 max-md:border-[rgba(255,90,60,0.7)] max-md:bg-[radial-gradient(ellipse_at_50%_35%,#9a1208_0%,#5a0805_55%,#2a0403_100%)] max-md:shadow-[0_0_30px_rgba(230,30,20,0.55),0_16px_24px_rgba(0,0,0,0.6)] md:h-[70px]" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default FinalCTA;
