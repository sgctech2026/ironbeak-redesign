import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight, CircleCheck, ShoppingCart, Tag } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { CatalogErrorCard, Skeleton } from "@/components/catalog/CatalogStates";
import { useCatalog } from "@/hooks/useCatalog";
import { PRODUCT_BENEFITS, PRODUCT_BLURBS } from "@/config/draft-content";
import { peso, unitOfLabel } from "@/lib/format";
import type { Product, Variant } from "@/types/catalog";
import { ADVANTAGE_BENEFITS, ADVANTAGE_PRODUCT, ADVANTAGE_VARIANTS } from "@/config/advantage";

/** Square sunset product photos (thumbnails, buy box, cards). */
export const PRODUKTO_IMAGES: Record<string, string> = {
  "gamefowl-drops": "/images/compare/drops.webp",
  "power-on": "/images/compare/power.webp",
  combo: "/images/compare/combo.webp",
  advantage: "/images/compare/advantage.webp?v=2",
};

/** Short names for the tabs; the full name is shown in the panel. */
const TAB_LABEL: Record<string, string> = {
  "gamefowl-drops": "Iron Beak Drops",
  "power-on": "Power On",
  combo: "Combo",
  advantage: "Advantage",
};

/** Plain-Tagalog line shown above the product name (the database subtitle is English). */
const USE_LINE: Record<string, string> = {
  "gamefowl-drops": "Ipatak bago ang laban",
  "power-on": "Halo sa patuka araw-araw",
  combo: "Pang-araw-araw + pang-laban",
  advantage: "Lakas, enerhiya at sigla",
};

/** Sunset photos for this picker (same shoot as the Shop compare cards). */
export const PICKER_IMAGES: Record<string, string> = {
  "gamefowl-drops": "/images/compare/drops-wide.webp",
  "power-on": "/images/compare/power-wide.webp",
  combo: "/images/compare/combo-wide.webp",
  advantage: "/images/compare/advantage-wide.webp?v=2",
};

const imageOf = (p: Product) => PICKER_IMAGES[p.slug] || PRODUKTO_IMAGES[p.slug] || p.gallery?.[0] || null;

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
  const { products: dbProducts, loading, error, refetch, variantsFor: dbVariantsFor } = useCatalog();
  // Advantage is not in the catalog database yet (config/advantage.ts).
  const products = useMemo(
    () => (dbProducts.length > 0 && !dbProducts.some((p) => p.slug === ADVANTAGE_PRODUCT.slug) ? [...dbProducts, ADVANTAGE_PRODUCT] : dbProducts),
    [dbProducts],
  );
  const variantsFor = useCallback(
    (id: string) => (id === ADVANTAGE_PRODUCT.id ? ADVANTAGE_VARIANTS : dbVariantsFor(id)),
    [dbVariantsFor],
  );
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
      <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-8 md:py-12 lg:pb-16 lg:pt-10">
        <div className="text-center">
          <p className="ib-eyebrow text-[11px] font-extrabold uppercase tracking-[0.1em] text-[color:var(--ib-gold)] md:text-[15px] md:tracking-[0.14em] lg:text-[18px]">
            Produkto
          </p>
          <h2 className="mt-3 text-[28px] font-black uppercase leading-[1.1] tracking-tight text-[color:var(--ib-text)] md:whitespace-nowrap md:text-[38px] lg:text-[48px]">
            Alin ang kailangan ng manok mo?
          </h2>
          <p className="mt-2 text-[15px] leading-[1.5] text-[#CFCBC6] md:text-[17px]">
            Pang-araw-araw o pang-laban, dito ka pumili.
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
          <ProductPanel
            key={active.id}
            product={active}
            info={priceInfo(active)}
            tabs={
            <div
              role="tablist"
              aria-label="Piliin ang produkto"
              className="grid grid-cols-4 gap-1.5 sm:gap-2"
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
                    className={`flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border px-1 py-1.5 text-center transition-all sm:rounded-[12px] sm:px-2 sm:py-2 duration-200 outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--ib-gold)] motion-reduce:transition-none md:justify-start md:px-2.5 md:text-left ${
                      on
                        ? "border-[color:var(--ib-cta)] bg-[rgba(255,59,48,0.12)] shadow-[0_0_24px_rgba(255,40,24,0.18)]"
                        : "border-[rgba(255,255,255,0.14)] bg-[rgba(255,255,255,0.03)] [@media(hover:hover)]:hover:border-[rgba(255,59,48,0.5)]"
                    }`}
                  >
                    <span className="hidden size-8 shrink-0 overflow-hidden rounded-[6px] bg-black/40 sm:block">
                      {img && <img src={img} alt="" loading="lazy" className="h-full w-full object-cover" />}
                    </span>
                    <span
                      className={`text-[9.5px] font-extrabold uppercase leading-[1.15] tracking-[0.01em] min-[380px]:text-[10.5px] sm:text-[11.5px] sm:tracking-[0.02em] md:text-[12.5px] ${
                        on ? "text-[color:var(--ib-gold)]" : "text-[#E4E1DC]"
                      }`}
                    >
                      {TAB_LABEL[p.slug] ?? p.name}
                    </span>
                  </button>
                );
              })}
            </div>
            }
          />
        )}
      </section>
    </div>
  );
}

function ProductPanel({
  product: p,
  info,
  tabs,
}: {
  product: Product;
  info: ReturnType<typeof pricing>;
  /** Product switcher, shown at the top of the details column. */
  tabs: React.ReactNode;
}) {
  const img = imageOf(p);
  const benefits = PRODUCT_BENEFITS[p.slug] ?? (p.slug === ADVANTAGE_PRODUCT.slug ? ADVANTAGE_BENEFITS : []);
  const blurb = PRODUCT_BLURBS[p.slug];
  const unit = unitOfLabel(info.best?.label);

  return (
    <div
      id="product-panel"
      role="tabpanel"
      className="ib-card mt-6 grid overflow-hidden rounded-[24px] md:mt-6 md:grid-cols-[1fr_1.05fr]"
    >
      {/* Photo */}
      <div className="relative aspect-[16/9] md:aspect-auto md:min-h-[400px]">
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
      <div className="flex flex-col justify-center px-4 pb-5 pt-4 text-center md:px-7 md:py-5 md:text-left lg:px-8">
        <div className="order-first mb-4">{tabs}</div>
        <div key={p.id} className="animate-[ib-show_300ms_ease-out] motion-reduce:animate-none">
        {(USE_LINE[p.slug] ?? p.subtitle) && (
          <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-[color:var(--ib-gold)] md:text-[13px] md:tracking-[0.12em]">
            {USE_LINE[p.slug] ?? p.subtitle}
          </p>
        )}
        <h3 className="mt-1 text-[26px] font-black uppercase leading-[1.05] tracking-tight text-[color:var(--ib-text)] md:text-[32px] lg:text-[36px]">
          {p.name}
        </h3>
        {blurb && (
          <p className="mt-2 hidden text-[15px] leading-[1.5] text-[#D6D2CD] md:block md:text-[16px]">{blurb}</p>
        )}

        {benefits.length > 0 && (
          <ul className="mt-3 flex flex-wrap justify-center gap-1.5 text-left md:mt-4 md:justify-start md:gap-2">
            {benefits.map((b) => (
              <li key={b} className="flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 md:px-3 md:py-1.5">
                <CircleCheck strokeWidth={2.5} className="size-[15px] shrink-0 text-[color:var(--ib-gold)] md:size-4" aria-hidden />
                <span className="text-[12.5px] font-semibold text-[color:var(--ib-text)] md:text-[14px]">{b}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 border-t border-white/10 pt-4 md:mt-5 md:pt-4">
          {info.from != null ? (
            <div className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 md:justify-start">
              <span className="text-[14px] font-extrabold uppercase tracking-[0.04em] text-white">Mula</span>
              <span className="ib-text-gold text-[34px] font-black italic leading-none md:text-[46px]">
                {peso(info.from)}
              </span>
              <span className="text-[13px] font-medium text-[#CFCBC6] md:text-[14px]">Bayad pagdating</span>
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
                  {peso((info.best.price as number) / info.best.qty)}
                </span>{" "}
                na lang bawat {unit} kapag {info.best.qty}
              </span>
            </Link>
          )}
        </div>

        <div className="mt-4 grid grid-cols-[1fr_auto] gap-2 sm:flex sm:justify-center sm:gap-3 md:mt-5 md:justify-start">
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
            Tingnan
            <ChevronRight size={20} strokeWidth={3} className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden />
          </Link>
        </div>
        </div>
      </div>
    </div>
  );
}

export default ProductPicker;
