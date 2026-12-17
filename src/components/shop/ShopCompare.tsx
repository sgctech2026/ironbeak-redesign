import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

type Row = { slug: "gamefowl-drops" | "power-on" | "combo" | "advantage"; name: string; highlight?: boolean };

/** Sunset photos made for this section only (square, ~60KB each). */
const COMPARE_IMAGES: Record<Row["slug"], string> = {
  "gamefowl-drops": "/images/compare/drops.webp",
  "power-on": "/images/compare/power.webp",
  combo: "/images/compare/combo.webp",
  advantage: "/images/compare/advantage.webp?v=2",
};

const ROWS: Row[] = [
  { slug: "gamefowl-drops", name: "Iron Beak Drops" },
  { slug: "power-on", name: "Power On" },
  { slug: "combo", name: "Combo", highlight: true },
  { slug: "advantage", name: "Advantage" },
];

/** "Which one is for me?": just the product photo, its name and an order button. */
export function ShopCompare() {
  return (
    <div className="ib-sec ib-bg-b w-full">
      <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-8 md:py-16 lg:py-20">
        <div className="text-center">
          <p className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--ib-gold)] md:gap-5 md:text-[15px] lg:text-[18px]">
            <span aria-hidden className="h-[2px] w-8 bg-[color:var(--ib-gold)] md:w-16 lg:w-28" />
            Hindi sigurado?
            <span aria-hidden className="h-[2px] w-8 bg-[color:var(--ib-gold)] md:w-16 lg:w-28" />
          </p>
          <h2 className="mt-3 text-[28px] font-black uppercase leading-[1.1] tracking-tight text-white md:text-[38px] lg:text-[48px]">
            Ensayo o laban? Dito ka pumili.
          </h2>
        </div>

        <ul className="mx-auto mt-6 grid max-w-[1360px] grid-cols-2 gap-3 md:mt-10 md:gap-5 lg:grid-cols-4">
          {ROWS.map((r) => (
            <li
              key={r.slug}
              className={`group relative flex flex-col overflow-hidden rounded-[18px] border-2 bg-[#0d0b0b] ${
                r.highlight
                  ? "border-[color:var(--ib-gold)] shadow-[0_0_28px_rgba(255,193,7,0.35)]"
                  : "border-[rgba(220,30,25,0.6)] shadow-[0_0_24px_rgba(220,30,25,0.2)]"
              }`}
            >
              <div className="aspect-[4/5] w-full overflow-hidden sm:aspect-square">
                <img
                  src={COMPARE_IMAGES[r.slug]}
                  alt={r.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              {/* Phones: name and button sit on the photo; larger screens: a bar under it */}
              <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-[linear-gradient(to_top,rgba(0,0,0,0.95)_0%,rgba(0,0,0,0.65)_45%,transparent_100%)] sm:hidden" />
              <div className="absolute inset-x-0 bottom-0 flex min-w-0 flex-col items-stretch gap-2 p-2.5 text-center sm:static sm:items-start sm:text-left sm:flex-1 sm:gap-3 sm:p-4 xl:flex-row xl:items-center xl:justify-between xl:gap-3 xl:px-5 xl:py-5">
                <h3 className="whitespace-nowrap text-[12.5px] font-black uppercase leading-[1.1] text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.8)] sm:whitespace-normal sm:text-[18px] md:text-[20px] lg:text-[22px]">{r.name}</h3>
                <Link
                  to="/products"
                  search={{ product: r.slug }}
                  hash="buy-box"
                  preload="intent"
                  className="ib-cta-fx ib-cta-fx--lite inline-flex min-h-[40px] w-full shrink-0 items-center justify-center gap-1.5 sm:w-fit sm:justify-start rounded-full bg-[linear-gradient(180deg,#e8211b_0%,#b50f0c_100%)] px-3.5 text-[12px] sm:min-h-[42px] sm:px-4 sm:text-[13px] font-extrabold uppercase tracking-[0.04em] text-white shadow-[0_6px_18px_rgba(220,30,25,0.35)] transition-transform hover:-translate-y-px lg:min-h-[46px] lg:px-5 lg:text-[14px]"
                >
                  I-Order
                  <ArrowRight size={16} strokeWidth={2.5} className="ib-cta-arrow lg:size-[18px]" aria-hidden />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default ShopCompare;
