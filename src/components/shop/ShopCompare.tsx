import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PRODUKTO_IMAGES } from "@/components/home/ProductPicker";

type Row = { slug: "gamefowl-drops" | "power-on" | "combo"; name: string; highlight?: boolean };

const ROWS: Row[] = [
  { slug: "gamefowl-drops", name: "Iron Beak Drops" },
  { slug: "power-on", name: "Power On" },
  { slug: "combo", name: "Combo", highlight: true },
];

/** "Which one is for me?": just the product photo, its name and an order button. */
export function ShopCompare() {
  return (
    <div className="ib-sec ib-bg-b w-full">
      <section className="mx-auto max-w-[1680px] px-5 py-12 md:px-8 md:py-16 lg:px-16 lg:py-20">
        <div className="text-center">
          <p className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--ib-gold)] md:gap-5 md:text-[15px] lg:text-[18px]">
            <span aria-hidden className="h-[2px] w-8 bg-[color:var(--ib-gold)] md:w-16 lg:w-28" />
            Hindi sigurado?
            <span aria-hidden className="h-[2px] w-8 bg-[color:var(--ib-gold)] md:w-16 lg:w-28" />
          </p>
          <h2 className="mt-3 text-[28px] font-black uppercase italic leading-[1.1] tracking-tight text-white md:text-[38px] lg:text-[48px]">
            Ensayo o laban? <span className="ib-text-gold pr-1">Dito ka pumili.</span>
          </h2>
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 md:mt-10 md:gap-5 lg:gap-7">
          {ROWS.map((r) => (
            <li
              key={r.slug}
              className={`group flex items-center gap-4 overflow-hidden rounded-[22px] border-2 bg-[#0d0b0b] p-3 sm:flex-col sm:items-stretch sm:p-0 ${
                r.highlight
                  ? "border-[color:var(--ib-gold)] shadow-[0_0_28px_rgba(255,193,7,0.35)]"
                  : "border-[rgba(220,30,25,0.6)] shadow-[0_0_24px_rgba(220,30,25,0.2)]"
              }`}
            >
              <div className="size-20 shrink-0 overflow-hidden rounded-[14px] sm:aspect-[8/7] sm:size-auto sm:rounded-none">
                <img
                  src={PRODUKTO_IMAGES[r.slug]}
                  alt={r.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-3 sm:p-5 xl:flex-row xl:items-center xl:justify-between xl:gap-3 xl:px-9 xl:py-7">
                <h3 className="text-[18px] font-black uppercase leading-[1.1] text-white md:text-[22px] xl:text-[30px]">{r.name}</h3>
                <Link
                  to="/products"
                  search={{ product: r.slug }}
                  hash="buy-box"
                  preload="intent"
                  className="inline-flex min-h-[42px] w-fit shrink-0 items-center gap-1.5 rounded-full bg-[linear-gradient(180deg,#e8211b_0%,#b50f0c_100%)] px-4 text-[13px] font-extrabold uppercase tracking-[0.04em] text-white shadow-[0_6px_18px_rgba(220,30,25,0.35)] transition-transform hover:-translate-y-px xl:min-h-[56px] xl:px-7 xl:text-[18px]"
                >
                  I-Order
                  <ArrowRight size={16} strokeWidth={2.5} className="xl:size-5" aria-hidden />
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
