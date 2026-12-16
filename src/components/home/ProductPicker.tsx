import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight, CircleCheck, ShoppingCart, Tag } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { CatalogErrorCard, Skeleton } from "@/components/catalog/CatalogStates";
import { useCatalog } from "@/hooks/useCatalog";
import { PRODUCT_BENEFITS, PRODUCT_BLURBS } from "@/config/draft-content";
import { peso, unitOfLabel } from "@/lib/format";
import type { Product, Variant } from "@/types/catalog";

export const PRODUKTO_IMAGES: Record<string, string> = {
  "gamefowl-drops":
    "https://ironbeakphilippines.b-cdn.net/Homepage/iron%20beak%20drops%20solo%20(produkto).png",
  "power-on":
    "https://ironbeakphilippines.b-cdn.net/Homepage/power%20on%20(produkto).png",
  combo:
    "https://ironbeakphilippines.b-cdn.net/Homepage/bundle%20combo%20(produkto).png",
};

/** Short names for the tabs; the full name is shown in the panel. */
const TAB_LABEL: Record<string, string> = {
  "gamefowl-drops": "Iron Beak Drops",
  "power-on": "Power On",
  combo: "Combo",
};

const imageOf = (p: Product) => PRODUKTO_IMAGES[p.slug] || p.gallery?.[0] || null;

/** Single-unit price, and the cheapest per-unit multi-buy if it is cheaper. */
function pricing(variants: Variant[]) {
  const priced = variants.filter((v) => v.price != null);
  const single = priced.filter((v) => v.qty === 1);
  const from = single.length ? Math.min(...single.map((v) => v.price as number)) : null;
  const best = priced
    .filter((v) => v.qty > 1)
    .reduce<Variant | null>((acc, v) => {
      const u = (v.price as number) / v.qty;
      if (from != null && u >= from) return acc;
      return !acc || u < (acc.price as number) / acc.qty - 0.5 ? v : acc;
    }, null);
  return { from, best };
}

export function ProductPicker() {
  const { products, loading, error, refetch, variantsFor } = useCatalog();
  const [slug, setSlug] = useState<string | null>(null);

  useEffect(() => {
    if (!slug && products.length > 0) {
      setSlug(products.find((p) => p.slug === "power-on")?.slug ?? products[0]!.slug);
    }
  }, [products, slug]);

  const active = useMemo(
    () => products.find((p) => p.slug === slug) ?? products[0] ?? null,
    [products, slug],
  );

  const priceInfo = useCallback((p: Product) => pricing(variantsFor(p.id)), [variantsFor]);

  return (
    <div className="ib-sec ib-bg-a w-full">
      <section className="mx-auto max-w-[1160px] px-5 py-14 md:px-8 md:py-20 lg:py-24">
        <div className="text-center">
          <p className="ib-eyebrow text-[11px] font-extrabold uppercase tracking-[0.1em] text-[color:var(--ib-gold)] md:text-[15px] md:tracking-[0.14em] lg:text-[18px]">
            Produkto
          </p>
          <h2 className="mt-3 text-[28px] font-black uppercase leading-[1.1] tracking-tight text-[color:var(--ib-text)] md:text-[38px] lg:text-[48px]">
            Isang bote sa ensayo, isang bote bago ang laban
          </h2>
          <p className="mt-3 text-[15px] leading-[1.5] text-[#CFCBC6] md:text-[17px]">
            Ginawa para sa sabungerong Pilipino.
          </p>
        </div>

        {loading ? (
          <div className="mt-10">
            <div className="mx-auto grid max-w-[720px] grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} className="h-[64px] w-full rounded-[14px]" />
              ))}
            </div>
            <Skeleton className="mt-6 h-[460px] w-full rounded-[24px]" />
          </div>
        ) : error ? (
          <CatalogErrorCard onRetry={refetch} />
        ) : !active ? (
          <p className="mt-10 text-center text-[15px] text-[color:var(--ib-muted)]">Wala pang produktong nakalista.</p>
        ) : (
          <>
            {/* Product tabs */}
            <div
              role="tablist"
              aria-label="Piliin ang produkto"
              className="mx-auto mt-8 grid max-w-[760px] grid-cols-3 gap-2 md:mt-10 md:gap-3"
            >
              {products.map((p) => {
                const on = p.id === active.id;
                const img = imageOf(p);
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls="product-panel"
                    onClick={() => setSlug(p.slug)}
                    className={`flex min-h-[56px] flex-col items-center justify-center gap-2 rounded-[14px] border px-2 py-2.5 text-center transition-all duration-200 outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--ib-gold)] motion-reduce:transition-none md:flex-row md:gap-3 md:px-4 md:py-3 md:text-left ${
                      on
                        ? "border-[color:var(--ib-cta)] bg-[rgba(255,59,48,0.12)] shadow-[0_0_24px_rgba(255,40,24,0.18)]"
                        : "border-[rgba(255,255,255,0.14)] bg-[rgba(255,255,255,0.03)] [@media(hover:hover)]:hover:border-[rgba(255,59,48,0.5)]"
                    }`}
                  >
                    <span className="block size-10 shrink-0 overflow-hidden rounded-[8px] bg-black/40 md:size-11">
                      {img && <img src={img} alt="" loading="lazy" className="h-full w-full object-cover" />}
                    </span>
                    <span
                      className={`text-[12px] font-extrabold uppercase leading-[1.2] tracking-[0.02em] md:text-[14px] ${
                        on ? "text-[color:var(--ib-gold)]" : "text-[#E4E1DC]"
                      }`}
                    >
                      {TAB_LABEL[p.slug] ?? p.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <ProductPanel key={active.id} product={active} info={priceInfo(active)} />
          </>
        )}
      </section>
    </div>
  );
}

function ProductPanel({
  product: p,
  info,
}: {
  product: Product;
  info: ReturnType<typeof pricing>;
}) {
  const img = imageOf(p);
  const benefits = PRODUCT_BENEFITS[p.slug] ?? [];
  const blurb = PRODUCT_BLURBS[p.slug];
  const unit = unitOfLabel(info.best?.label);

  return (
    <div
      id="product-panel"
      role="tabpanel"
      className="ib-card mt-5 grid animate-[ib-show_300ms_ease-out] overflow-hidden rounded-[24px] motion-reduce:animate-none md:mt-6 md:grid-cols-[1.05fr_1fr]"
    >
      {/* Photo */}
      <div className="relative aspect-[16/9] md:aspect-auto md:min-h-[460px]">
        {img ? (
          <img src={img} alt={p.name} className="absolute inset-0 h-full w-full object-cover object-[center_60%] md:object-center" />
        ) : (
          <ImagePlaceholder aspect="square" label={p.name} className="absolute inset-0 h-full w-full rounded-none" />
        )}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden md:block"
          style={{ background: "linear-gradient(90deg, transparent 70%, rgba(16,15,15,0.85) 100%)" }}
        />
        {p.size && (
          <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-[12px] font-extrabold uppercase tracking-[0.06em] text-white backdrop-blur-sm">
            {p.size}
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-col justify-center px-4 pb-5 pt-4 text-center md:p-8 md:text-left lg:p-10">
        {p.subtitle && (
          <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-[color:var(--ib-gold)] md:text-[13px] md:tracking-[0.12em]">
            {p.subtitle}
          </p>
        )}
        <h3 className="mt-1 text-[26px] font-black uppercase leading-[1.05] tracking-tight text-[color:var(--ib-text)] md:text-[34px] lg:text-[40px]">
          {p.name}
        </h3>
        {blurb && (
          <p className="mt-3 hidden text-[15px] leading-[1.55] text-[#D6D2CD] md:block md:text-[16px]">{blurb}</p>
        )}

        {benefits.length > 0 && (
          <ul className="mt-3 flex flex-wrap justify-center gap-1.5 text-left md:mx-0 md:mt-5 md:w-fit md:flex-col md:items-start md:gap-2.5">
            {benefits.map((b) => (
              <li key={b} className="flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 md:gap-2.5 md:rounded-none md:border-0 md:bg-transparent md:p-0">
                <CircleCheck strokeWidth={2.5} className="size-[15px] shrink-0 text-[color:var(--ib-gold)] md:size-5" aria-hidden />
                <span className="text-[12.5px] font-semibold text-[color:var(--ib-text)] md:text-[16px] md:font-medium">{b}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 border-t border-white/10 pt-4 md:mt-6 md:pt-5">
          {info.from != null ? (
            <div className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 md:justify-start">
              <span className="text-[14px] font-extrabold uppercase tracking-[0.04em] text-white">Mula</span>
              <span className="ib-text-gold text-[34px] font-black italic leading-none md:text-[46px]">
                {peso(info.from)}
              </span>
              <span className="text-[13px] font-medium text-[#CFCBC6] md:text-[14px]">COD · Bayad pagdating</span>
            </div>
          ) : (
            <p className="text-[15px] text-[color:var(--ib-muted)]">Presyo: Malapit nang ilabas</p>
          )}
          {info.best && (
            <Link
              to="/products"
              search={{ product: p.slug }}
              hash="buy-box"
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-[rgba(0,230,118,0.3)] bg-[rgba(0,230,118,0.08)] px-3 py-1.5 text-[13px] font-semibold text-white transition-colors hover:border-[rgba(0,230,118,0.6)]"
            >
              <Tag size={15} strokeWidth={2.5} className="text-[color:var(--ib-success)]" aria-hidden />
              <span>
                <span className="font-black text-[color:var(--ib-success)]">
                  {peso((info.best.price as number) / info.best.qty)}/{unit}
                </span>{" "}
                kapag {info.best.qty} {unit}
              </span>
            </Link>
          )}
        </div>

        <div className="mt-4 grid grid-cols-[1fr_auto] gap-2 sm:flex sm:justify-center sm:gap-3 md:mt-6 md:justify-start">
          <Link
            to="/products"
            search={{ product: p.slug }}
            hash="buy-box"
            preload="intent"
            className="ib-shimmer inline-flex min-h-[52px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[color:var(--ib-cta)] px-5 text-[15px] md:min-h-[56px] md:gap-3 md:px-8 md:text-[16px] font-extrabold uppercase tracking-[0.04em] text-white transition-all duration-150 hover:-translate-y-px hover:bg-[color:var(--ib-cta-hover)] active:translate-y-0"
          >
            <ShoppingCart size={21} strokeWidth={2.5} aria-hidden />
            I-Order (COD)
          </Link>
          <Link
            to="/products"
            search={{ product: p.slug }}
            hash="buy-box"
            preload="intent"
            className="group inline-flex min-h-[52px] items-center justify-center gap-1 whitespace-nowrap rounded-full border-2 border-[rgba(255,255,255,0.25)] px-4 text-[14px] md:min-h-[56px] md:gap-2 md:px-7 md:text-[15px] font-extrabold uppercase tracking-[0.04em] text-white transition-colors duration-150 hover:border-[color:var(--ib-gold)] hover:text-[color:var(--ib-gold)]"
          >
            Detalye
            <ChevronRight size={20} strokeWidth={3} className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductPicker;
