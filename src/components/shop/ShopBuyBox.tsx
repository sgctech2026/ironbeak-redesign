import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown, PackageCheck, PhoneCall, ShoppingCart, Star, Truck, Wallet } from "lucide-react";
import { Skeleton, CatalogErrorCard } from "@/components/catalog/CatalogStates";
import { ProductGallery } from "@/components/product/ProductGallery";
import { PRODUKTO_IMAGES } from "@/components/home/ProductPicker";
import { SHOPEE_RATING } from "@/components/home/Community";
import { GALLERY_VIDEOS_BY_SLUG } from "@/config/combo-media";
import { PRODUCT_SOLO_IMAGES } from "@/config/product-images";
import { BENEFITS_BY_SLUG } from "@/config/draft-content";
import { PRODUCT_DESCRIPTIONS } from "@/config/product-descriptions";
import { TESTIMONIAL_VIDEOS } from "@/config/shop-proof";
import { useOffer } from "@/context/OfferContext";
import { useSearch } from "@tanstack/react-router";
import { trackPixel } from "@/lib/meta-pixel";
import { useCatalog } from "@/hooks/useCatalog";
import { peso, unitOfLabel } from "@/lib/format";
import type { Variant } from "@/types/catalog";

const SLUGS = ["gamefowl-drops", "power-on", "combo"] as const;
type Slug = (typeof SLUGS)[number];
const TAB_NAME: Record<Slug, string> = {
  "gamefowl-drops": "Iron Beak Drops",
  "power-on": "Power On",
  combo: "Combo",
};
/** Plain facts about each pack size (bottle sizes and the insert's dose). */
const SUPPLY_NOTE: Partial<Record<Slug, string>> = {
  "power-on": "1 bote = 120 mL, mga 24 kutsarita.",
  "gamefowl-drops": "1 bote = 30 mL na dropper.",
};

/** Two short customer videos (under 1 MB each) shown at the end of every product gallery. */
const CUSTOMER_GALLERY_VIDEOS = [TESTIMONIAL_VIDEOS[2], TESTIMONIAL_VIDEOS[3]]
  .filter(Boolean)
  .map((v) => ({ src: v.src, poster: v.poster }));

const ORDER_STEPS = [
  { icon: ShoppingCart, label: "Mag-order" },
  { icon: PhoneCall, label: "Tatawagan ka" },
  { icon: Truck, label: "Ipapadala" },
  { icon: Wallet, label: "Bayad pagdating" },
];

function compareFor(v: Variant, single: number | null) {
  if (v.price == null) return null;
  const ref = v.compare_at ?? (v.qty > 1 && single != null ? single * v.qty : null);
  return ref != null && ref > v.price ? ref : null;
}

/** Shop hero: pick a product, pick a pack, order. Feeds the sticky order bars. */
export function ShopBuyBox() {
  const { products, loading, error, refetch, variantsFor } = useCatalog();
  const { setOffer } = useOffer();
  const [slug, setSlug] = useState<Slug>("gamefowl-drops");
  const [variantId, setVariantId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const [boxVisible, setBoxVisible] = useState(true);

  // ?product=… deep link (also used by the old /product/$slug redirects)
  const { product: wanted, variant: wantedVariant } = useSearch({ strict: false }) as { product?: string; variant?: string };
  useEffect(() => {
    if (wanted && (SLUGS as readonly string[]).includes(wanted)) setSlug(wanted as Slug);
  }, [wanted]);

  const product = products.find((p) => p.slug === slug) ?? null;
  const all = useMemo(() => {
    if (!product) return [];
    const list = variantsFor(product.id);
    return slug === "combo" ? list.filter((v) => v.qty === 1) : list;
  }, [product, variantsFor, slug]);
  const main = all.filter((v) => v.qty <= 3);
  const extra = all.filter((v) => v.qty > 3);
  const shown = showAll ? all : main;
  const single = all.find((v) => v.qty === 1)?.price ?? null;

  // Default to the pack from the link (?variant=), else the highlighted pack, whenever the product changes.
  useEffect(() => {
    const fromLink = wantedVariant ? all.find((v) => v.id === wantedVariant) : undefined;
    setShowAll(!!fromLink && fromLink.qty > 3);
    setVariantId((fromLink ?? all.find((v) => v.is_highlight) ?? all[0])?.id ?? null);
  }, [all, wantedVariant]);

  const selected = all.find((v) => v.id === variantId) ?? null;

  // Meta Pixel ViewContent, once per product shown (moved here from the old product pages).
  const viewPrice = (all.find((v) => v.is_highlight) ?? all[0])?.price ?? null;
  useEffect(() => {
    if (!product) return;
    trackPixel("ViewContent", {
      content_ids: [product.slug],
      content_type: "product",
      ...(viewPrice != null ? { value: viewPrice } : {}),
      currency: "PHP",
    });
  }, [product, viewPrice]);

  useEffect(() => {
    if (!product) return;
    setOffer({
      label: selected ? `${selected.label} · ${TAB_NAME[slug]}` : TAB_NAME[slug],
      price: selected?.price ?? null,
      variantId: selected?.id ?? null,
      draft: selected ? selected.is_draft : true,
    });
  }, [selected, product, slug, setOffer]);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setBoxVisible(e!.isIntersecting), { rootMargin: "0px 0px -40% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [loading]);

  const href = selected ? `/checkout?variant=${selected.id}` : product ? `/checkout?product=${product.id}` : "/checkout";
  const unit = unitOfLabel(selected?.label ?? all[0]?.label);
  const images = (() => {
    if (!product) return [];
    const solo = PRODUCT_SOLO_IMAGES[product.slug];
    const rest = (product.gallery ?? []).filter((u) => u !== solo);
    return solo ? [solo, ...rest.slice(1)] : rest;
  })();
  const benefits = (BENEFITS_BY_SLUG[slug] ?? []).slice(0, 3);

  return (
    <div
      id="buy-box"
      className="w-full scroll-mt-[90px] bg-[color:var(--ib-bg)]"
      style={{ backgroundImage: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(179,13,13,0.28), transparent 70%)" }}
    >
      <section ref={boxRef} className="mx-auto max-w-[1200px] px-5 pb-12 pt-6 md:grid md:grid-cols-12 md:items-start md:gap-10 md:px-8 md:pb-16 md:pt-7">
        {/* Gallery */}
        <div className="md:col-span-6">
          <div className="md:sticky md:top-[100px]">
            {error ? (
              <CatalogErrorCard onRetry={refetch} />
            ) : (
              <ProductGallery
                key={slug}
                productName={TAB_NAME[slug]}
                images={images}
                videos={[...(GALLERY_VIDEOS_BY_SLUG[slug] ?? []), ...CUSTOMER_GALLERY_VIDEOS]}
                loading={loading}
              />
            )}
          </div>
        </div>

        {/* Buy column */}
        <div className="mt-6 md:col-span-6 md:mt-0">
          <p className="flex items-center gap-2 text-[13px] font-semibold text-white/75">
            <span className="flex gap-0.5" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={15} className="fill-[color:var(--ib-gold)] text-[color:var(--ib-gold)]" />
              ))}
            </span>
            <span>
              <strong className="text-white">{SHOPEE_RATING}</strong> sa Shopee
            </span>
          </p>
          <p className="mt-3 text-[12px] font-extrabold uppercase tracking-[0.14em] text-[color:var(--ib-gold)] md:text-[13px]">
            {product?.subtitle || "Tapang na hindi bumibitaw"}
          </p>
          <h1 className="mt-1 text-[28px] font-black uppercase leading-[1.05] tracking-tight text-white md:text-[36px]">
            {product?.name ?? TAB_NAME[slug]}
            {product?.size && /\d/.test(product.size) && (
              <span className="ml-2 inline-block whitespace-nowrap rounded-full bg-white/10 px-3 py-1 align-middle text-[12px] font-bold tracking-normal text-white/70 md:text-[13px]">
                {product.size}
              </span>
            )}
          </h1>
          <ul className="mt-3 flex flex-wrap gap-2">
            {product?.origin && (
              <li className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[12px] font-bold text-white">
                <img
                  src="https://ironbeakphilippines.b-cdn.net/CRO%20Page/Thailand%20Flag.png"
                  alt=""
                  aria-hidden
                  className="h-3.5 w-auto object-contain"
                />
                {product.origin}
              </li>
            )}
            {["COD nationwide", "Bayad pagdating", "May tawag muna"].map((c) => (
              <li key={c} className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(255,193,7,0.22)] bg-[rgba(255,193,7,0.06)] px-3 py-1 text-[12px] font-bold text-white">
                <Check size={13} strokeWidth={3} className="text-[color:var(--ib-gold)]" aria-hidden />
                {c}
              </li>
            ))}
          </ul>

          {/* Product */}
          <p className="mt-5 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[color:var(--ib-gold)]">1. Piliin ang produkto</p>
          <div role="radiogroup" aria-label="Produkto" className="mt-2 grid grid-cols-3 gap-2">
            {SLUGS.map((s) => {
              const on = s === slug;
              return (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setSlug(s)}
                  className={`flex flex-col items-center gap-1.5 rounded-[14px] border px-2 py-2.5 text-center transition-colors sm:flex-row sm:px-3 sm:text-left ${
                    on
                      ? "border-[color:var(--ib-cta)] bg-[rgba(229,57,53,0.12)] shadow-[0_0_20px_rgba(229,57,53,0.25)]"
                      : "border-white/12 bg-white/[0.03] hover:border-white/30"
                  }`}
                >
                  <img src={PRODUKTO_IMAGES[s]} alt="" aria-hidden className="size-10 shrink-0 rounded-[10px] object-cover" />
                  <span className={`text-[12px] font-extrabold uppercase leading-[1.15] sm:text-[13px] ${on ? "text-[color:var(--ib-gold)]" : "text-white"}`}>
                    {TAB_NAME[s]}
                  </span>
                </button>
              );
            })}
          </div>

          {benefits.length > 0 && (
            <ul className="mt-3 grid gap-1 md:flex md:flex-wrap md:gap-x-5 md:gap-y-1">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-[14px] text-white/85">
                  <Check size={15} strokeWidth={3} className="mt-[3px] shrink-0 text-[color:var(--ib-success)]" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
          )}

          {/* Pack */}
          <p className="mt-5 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[color:var(--ib-gold)]">2. Ilan ang kukunin?</p>
          {loading ? (
            <div className="mt-2 space-y-2">
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} className="h-[72px] w-full !rounded-[16px]" />
              ))}
            </div>
          ) : (
            <div role="radiogroup" aria-label="Dami" className="mt-2 space-y-2">
              {shown.map((v) => {
                const on = v.id === variantId;
                const cmp = compareFor(v, single);
                const perUnit = v.price != null && v.qty > 1 ? v.price / v.qty : null;
                return (
                  <button
                    key={v.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setVariantId(v.id)}
                    className={`relative flex w-full items-center gap-3 rounded-[16px] border px-4 py-2.5 text-left transition-colors ${
                      on ? "border-[color:var(--ib-gold)] bg-[rgba(255,193,7,0.07)]" : "border-white/12 bg-white/[0.03] hover:border-white/30"
                    }`}
                  >
                    {v.is_highlight && (
                      <span className="absolute -top-2.5 right-4 rounded-full bg-[color:var(--ib-gold)] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.08em] text-black">
                        Pinakasulit
                      </span>
                    )}
                    <span aria-hidden className={`flex size-5 shrink-0 items-center justify-center rounded-full border-2 ${on ? "border-[color:var(--ib-gold)]" : "border-white/35"}`}>
                      {on && <span className="size-2.5 rounded-full bg-[color:var(--ib-gold)]" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[16px] font-black uppercase text-white">{v.label}</span>
                      {perUnit != null && (
                        <span className="block text-[13px] font-semibold text-[color:var(--ib-success)]">
                          {peso(perUnit)}/{unit}
                        </span>
                      )}
                    </span>
                    <span className="text-right leading-tight">
                      <span className="block text-[20px] font-black text-[color:var(--ib-gold)]">{v.price != null ? peso(v.price) : "₱—"}</span>
                      {cmp != null && (
                        <span className="block text-[12px]">
                          <s className="text-white/45">{peso(cmp)}</s>{" "}
                          <span className="font-bold text-[color:var(--ib-cta)]">Tipid {peso(cmp - (v.price as number))}</span>
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
              {!showAll && extra.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="flex w-full items-center justify-between rounded-[14px] border border-dashed border-[rgba(255,193,7,0.4)] bg-[rgba(255,193,7,0.04)] px-4 py-2.5 text-[14px] font-bold text-white"
                >
                  Marami kang manok? Tingnan ang {extra.map((v) => v.label).join(" at ")}
                  <ArrowRight size={16} aria-hidden />
                </button>
              )}
            </div>
          )}
          {SUPPLY_NOTE[slug] && <p className="mt-2 text-[13px] text-white/55">{SUPPLY_NOTE[slug]}</p>}

          <a
            href={href}
            className="ib-shimmer mt-4 inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-[var(--ib-radius)] bg-[color:var(--ib-cta)] px-5 text-[16px] font-black uppercase tracking-[0.04em] text-white transition-colors hover:bg-[color:var(--ib-cta-hover)]"
          >
            <ShoppingCart size={19} strokeWidth={2.5} aria-hidden />
            I-Order (COD){selected?.price != null ? ` · ${peso(selected.price)}` : ""}
          </a>
          <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[13px] text-white/70">
            <PackageCheck size={15} className="text-[color:var(--ib-gold)]" aria-hidden />
            Walang bayad ngayon. Babayaran mo pagdating ng padala.
          </p>

          <ol className="mt-4 grid grid-cols-4 rounded-[16px] border border-white/10 bg-black/25 px-2 py-3">
            {ORDER_STEPS.map(({ icon: Icon, label }, i) => (
              <li key={label} className="relative flex flex-col items-center gap-1 text-center">
                {i > 0 && <span aria-hidden className="absolute right-1/2 top-[14px] mr-[18px] h-px w-[calc(100%-36px)] border-t border-dashed border-white/20" />}
                <span className="flex size-7 items-center justify-center rounded-full bg-[rgba(255,193,7,0.12)] text-[color:var(--ib-gold)]">
                  <Icon size={14} aria-hidden />
                </span>
                <span className="text-[11px] font-bold leading-tight text-white/80 md:text-[12px]">{label}</span>
              </li>
            ))}
          </ol>

          {PRODUCT_DESCRIPTIONS[slug] && (
            <details key={slug} className="group mt-4 rounded-[16px] border border-white/10 bg-white/[0.03] px-4 py-3">
              <summary className="flex cursor-pointer list-none items-center justify-between text-[14px] font-extrabold uppercase tracking-[0.06em] text-white [&::-webkit-details-marker]:hidden">
                Tungkol sa {TAB_NAME[slug]}
                <ChevronDown size={18} className="text-[color:var(--ib-gold)] transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="mt-2 text-[14px] leading-[1.6] text-white/75">{PRODUCT_DESCRIPTIONS[slug]}</p>
            </details>
          )}
        </div>
      </section>

      {/* Desktop sticky order bar (phones use the global StickyOrderBar) */}
      <div
        aria-hidden={boxVisible}
        className={`fixed inset-x-0 bottom-0 z-40 hidden border-t border-white/10 bg-[rgba(14,14,14,0.94)] backdrop-blur-md transition-transform duration-300 md:block ${
          boxVisible ? "translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="mx-auto flex max-w-[1200px] items-center gap-4 px-8 py-3">
          <img src={PRODUKTO_IMAGES[slug]} alt="" className="size-11 rounded-[10px] object-cover" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-black uppercase text-white">
              {TAB_NAME[slug]} {selected && <span className="text-white/60">· {selected.label}</span>}
            </p>
            <p className="text-[13px] text-white/60">COD · Bayad pagdating</p>
          </div>
          <span className="text-[22px] font-black text-[color:var(--ib-gold)]">{selected?.price != null ? peso(selected.price) : ""}</span>
          <a
            href={href}
            tabIndex={boxVisible ? -1 : 0}
            className="ib-shimmer inline-flex min-h-[48px] items-center gap-2 rounded-[var(--ib-radius)] bg-[color:var(--ib-cta)] px-6 text-[14px] font-black uppercase text-white hover:bg-[color:var(--ib-cta-hover)]"
          >
            <ShoppingCart size={17} strokeWidth={2.5} aria-hidden />
            I-Order (COD)
          </a>
        </div>
      </div>
    </div>
  );
}

export default ShopBuyBox;
