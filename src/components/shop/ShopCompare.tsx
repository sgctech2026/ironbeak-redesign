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
      <section className="mx-auto max-w-[1200px] px-5 py-12 md:px-8 md:py-16">
        <div className="text-center">
          <p className="ib-eyebrow text-[11px] font-extrabold uppercase tracking-[0.1em] text-[color:var(--ib-gold)] md:text-[13px] md:tracking-[0.16em]">
            Alin ang para sa'yo?
          </p>
          <h2 className="mt-2 text-[26px] font-black uppercase leading-[1.1] text-white md:text-[36px]">Isang bote sa ensayo, isang bote bago ang laban</h2>
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 md:mt-8 md:gap-5">
          {ROWS.map((r) => (
            <li
              key={r.slug}
              className={`group flex items-center gap-4 overflow-hidden rounded-[20px] border p-3 sm:flex-col sm:items-stretch sm:p-0 ${
                r.highlight ? "border-[color:var(--ib-gold)] bg-[rgba(255,193,7,0.05)]" : "border-white/12 bg-black/30"
              }`}
            >
              <div className="size-20 shrink-0 overflow-hidden rounded-[14px] sm:aspect-[4/3] sm:size-auto sm:rounded-none">
                <img
                  src={PRODUKTO_IMAGES[r.slug]}
                  alt={r.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <h3 className="text-[18px] font-black uppercase leading-[1.1] text-white md:text-[20px]">{r.name}</h3>
                <Link
                  to="/products"
                  search={{ product: r.slug }}
                  hash="buy-box"
                  preload="intent"
                  className="inline-flex min-h-[42px] w-fit shrink-0 items-center gap-1.5 rounded-full bg-[color:var(--ib-cta)] px-4 text-[13px] font-extrabold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[color:var(--ib-cta-hover)]"
                >
                  I-Order
                  <ArrowRight size={16} strokeWidth={2.5} aria-hidden />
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
