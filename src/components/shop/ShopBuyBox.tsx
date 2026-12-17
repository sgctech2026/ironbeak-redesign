import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronRight, Crown, Gift, Package, PhoneCall, ShoppingCart, Snowflake, Star, ThumbsUp, Truck, Wallet } from "lucide-react";
import { Skeleton, CatalogErrorCard } from "@/components/catalog/CatalogStates";
import { ProductGallery } from "@/components/product/ProductGallery";
import { PRODUKTO_IMAGES } from "@/components/home/ProductPicker";
import { SHOPEE_RATING } from "@/components/home/Community";
import { PRODUCT_SOLO_IMAGES, PRODUCT_GALLERY_SWAPS } from "@/config/product-images";
import { BENEFITS_BY_SLUG } from "@/config/draft-content";
import { useOffer } from "@/context/OfferContext";
import { useSearch } from "@tanstack/react-router";
import { trackPixel } from "@/lib/meta-pixel";
import { PRODUCT_HOOKS } from "@/config/product-hooks";
import { useCatalog } from "@/hooks/useCatalog";
import { peso, unitOfLabel } from "@/lib/format";
import type { Variant } from "@/types/catalog";
import { FREE_GIFT, freeGiftFor } from "@/config/promo";
import { ContactTrigger } from "@/context/ContactContext";
import { ADVANTAGE_BENEFITS, ADVANTAGE_ORDER_VIA_CONTACT, ADVANTAGE_PRODUCT, ADVANTAGE_VARIANTS } from "@/config/advantage";

const SLUGS = ["gamefowl-drops", "power-on", "combo", "advantage"] as const;
type Slug = (typeof SLUGS)[number];
const TAB_NAME: Record<Slug, string> = {
  "gamefowl-drops": "Iron Beak Drops",
  "power-on": "Power On",
  combo: "Combo",
  advantage: "Advantage",
};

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
/** Bottle cut-outs for the quantity rows (a combo "set" shows both bottles). */
const BOTTLE_IMAGES: Record<string, string> = {
  "gamefowl-drops": "/images/bottles/drops.webp",
  "power-on": "/images/bottles/power.webp",
  combo: "/images/bottles/bundle.webp",
  advantage: "/images/promo/advantage-bottle.webp",
};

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

  const isAdvantage = slug === "advantage";
  // Advantage is not in the catalog database yet: it comes from config/advantage.ts.
  const product = isAdvantage ? ADVANTAGE_PRODUCT : (products.find((p) => p.slug === slug) ?? null);
  // On the Advantage tab, the 3 Drops + free Advantage promo is offered too (it checks out as normal COD).
  const promoPack = useMemo(
    () => (isAdvantage && FREE_GIFT.active ? (variantsFor(FREE_GIFT.productId).find((v) => v.qty === FREE_GIFT.qty) ?? null) : null),
    [isAdvantage, variantsFor],
  );
  const all = useMemo(() => {
    if (!product) return [];
    const list = isAdvantage ? [...ADVANTAGE_VARIANTS, ...(promoPack ? [promoPack] : [])] : variantsFor(product.id);
    return slug === "combo" ? list.filter((v) => v.qty === 1) : list;
  }, [product, variantsFor, slug, isAdvantage, promoPack]);
  const main = all.filter((v) => v.qty <= 3);
  const extra = all.filter((v) => v.qty > 3);
  const shown = showAll ? all : main;
  const single = all.find((v) => v.qty === 1 && v.product_id === product?.id)?.price ?? null;
  // Single-bottle price of whichever product a pack belongs to (the promo pack on Advantage is a Drops pack).
  const singleOf = (v: { product_id: string }) =>
    v.product_id === product?.id ? single : (variantsFor(v.product_id).find((x) => x.qty === 1)?.price ?? null);
  const slugOf = (v: { id: string } | null) => (v && promoPack && v.id === promoPack.id ? "gamefowl-drops" : slug);

  // Default to the pack from the link (?variant=), else the highlighted pack, whenever the product changes.
  useEffect(() => {
    const fromLink = wantedVariant ? all.find((v) => v.id === wantedVariant) : undefined;
    setShowAll(!!fromLink && fromLink.qty > 3);
    const own = all.filter((v) => v.product_id === product?.id);
    setVariantId((fromLink ?? own.find((v) => v.is_highlight) ?? own[0] ?? all[0])?.id ?? null);
  }, [all, wantedVariant, product?.id]);

  const selected = all.find((v) => v.id === variantId) ?? null;
  const offerSlug = slugOf(selected);
  // Advantage alone is ordered via Messenger; the Drops promo pack on that tab uses the normal checkout.
  const contactOnly = isAdvantage && ADVANTAGE_ORDER_VIA_CONTACT && offerSlug === "advantage";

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
      label: selected ? `${selected.label} · ${TAB_NAME[offerSlug]}` : TAB_NAME[slug],
      price: selected?.price ?? null,
      variantId: selected?.id ?? null,
      draft: selected ? selected.is_draft : true,
      contactOnly,
    });
  }, [selected, product, slug, offerSlug, setOffer, contactOnly]);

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
    const old = solo ? [solo, ...rest.slice(1)] : rest;
    // New sunset photo leads; the older shots stay as extra thumbnails.
    const lead = PRODUKTO_IMAGES[product.slug];
    const swaps = PRODUCT_GALLERY_SWAPS[product.slug] ?? {};
    return (lead ? [lead, ...old.slice(1)] : old).map((u) => swaps[u] ?? u);
  })();
  const benefits = (isAdvantage ? ADVANTAGE_BENEFITS : (BENEFITS_BY_SLUG[slug] ?? [])).slice(0, 3);

  return (
    <div
      id="buy-box"
      className="w-full scroll-mt-[90px] bg-[color:var(--ib-bg)]"
      style={{ backgroundImage: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(179,13,13,0.28), transparent 70%)" }}
    >
      <section ref={boxRef} className="mx-auto max-w-[1440px] px-5 pb-12 pt-6 md:grid md:grid-cols-12 md:items-stretch md:gap-10 md:px-8 md:pb-16 md:pt-7">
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
                loading={loading}
              />
            )}
          </div>
        </div>

        {/* Buy column */}
        <div className="mt-6 md:col-span-6 md:mt-0">
          <p className="flex items-center gap-1.5 whitespace-nowrap text-[12px] font-semibold text-white/75 sm:gap-2 sm:text-[13px]">
            <span className="flex gap-0.5" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} className="fill-[color:var(--ib-gold)] text-[color:var(--ib-gold)]" />
              ))}
            </span>
            <span>
              <strong className="text-white">{SHOPEE_RATING}</strong> Overall Rating
            </span>
            {product?.origin && (
              <>
                <span aria-hidden className="text-white/30">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <img
                    src="https://ironbeakphilippines.b-cdn.net/CRO%20Page/Thailand%20Flag.png"
                    alt=""
                    aria-hidden
                    className="h-3.5 w-auto object-contain"
                  />
                  {product.origin}
                </span>
              </>
            )}
          </p>
          {/* Heading = a problem question that hooks the buyer, then the product as the answer */}
          <h1 className="mt-3 font-black uppercase tracking-tight text-white">
            {PRODUCT_HOOKS[slug] ? (
              <>
                {/* Question and answer run on as one heading; the answer is in brand gold-orange */}
                <span className="block text-[28px] leading-[1.05] md:text-[40px] xl:text-[44px]">
                  {PRODUCT_HOOKS[slug].question}{" "}
                  <span className="ib-text-gold">{PRODUCT_HOOKS[slug].answer}</span>
                </span>
              </>
            ) : (
              <span className="block text-[28px] leading-[1.05] md:text-[36px]">
                {slug === "combo" ? "Combo Set: Drops + Power On" : (product?.name ?? TAB_NAME[slug])}
              </span>
            )}
          </h1>
          {benefits.length > 0 && (
            <ul className="mt-2 grid gap-1 md:flex md:flex-wrap md:gap-x-5 md:gap-y-1">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-[14px] text-white/85">
                  <Check size={15} strokeWidth={3} className="mt-[3px] shrink-0 text-[color:var(--ib-success)]" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
          )}

          {/* Product */}
          <p className="mt-5 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[color:var(--ib-gold)]">1. Alin ang kailangan ng manok mo?</p>
          <div role="radiogroup" aria-label="Produkto" className="mt-2 grid grid-cols-4 gap-1.5 sm:gap-2">
            {SLUGS.map((s) => {
              const on = s === slug;
              return (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setSlug(s)}
                  className={`group relative flex h-[96px] items-end justify-center overflow-hidden rounded-[12px] border-2 bg-black px-1 pb-1.5 text-center sm:rounded-[14px] sm:px-2 transition-colors sm:h-[120px] sm:pb-2.5 ${
                    on
                      ? "border-[color:var(--ib-cta)] shadow-[0_0_20px_rgba(229,57,53,0.35)]"
                      : "border-white/12 hover:border-white/30"
                  }`}
                >
                  {/* Product photo fills the button; the name sits on a dark fade at the bottom */}
                  <img
                    src={PRODUKTO_IMAGES[s]}
                    alt=""
                    aria-hidden
                    className={`absolute inset-0 h-full w-full object-cover object-[center_35%] transition-[filter] duration-300 ${
                      on ? "" : "brightness-[0.55] [@media(hover:hover)]:group-hover:brightness-[0.75]"
                    }`}
                  />
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-[62%] bg-[linear-gradient(to_top,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.6)_45%,transparent_100%)]" />
                  <span className={`relative text-[10.5px] font-extrabold uppercase leading-[1.15] [text-shadow:0_1px_6px_rgba(0,0,0,0.8)] sm:text-[13px] ${on ? "text-[color:var(--ib-gold)]" : "text-white"}`}>
                    {TAB_NAME[s]}
                  </span>
                </button>
              );
            })}
          </div>


          {/* Pack */}
          <p className="mt-5 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[color:var(--ib-gold)]">2. Ilang bote ang kukunin mo?</p>
          {loading ? (
            <div className="mt-2 space-y-2">
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} className="h-[72px] w-full !rounded-[16px]" />
              ))}
            </div>
          ) : (
            <div role="radiogroup" aria-label="Dami" className="mt-3 space-y-3">
              {shown.map((v) => {
                const on = v.id === variantId;
                const perUnit = v.price != null && v.qty > 1 ? v.price / v.qty : null;
                const gift = freeGiftFor(v.product_id, v.qty);
                // Promo pack is worth the bottles plus the free Advantage.
                const cmp = gift ? (singleOf(v) ?? gift.unitPrice) * v.qty + gift.worth : compareFor(v, single);
                const bottle = BOTTLE_IMAGES[slugOf(v)];
                const hot = v.is_highlight || !!gift;
                if (gift && FREE_GIFT.theme === "christmas") {
                  // Real worth of the pack: 3 Drops at the 1-bottle price plus the free Advantage (₱1,497 + ₱599 = ₱2,096).
                  const worth = cmp ?? FREE_GIFT.unitPrice * v.qty + FREE_GIFT.worth;
                  const save = worth - (v.price ?? FREE_GIFT.price);
                  const priceBox = (
                    /* Candy-cane frame around the promo price; the green "Save" ribbon sits over the frame's bottom edge */
                    <span className="relative inline-block shrink-0 pb-[15px]">
                      <span className="block rounded-[18px] bg-[repeating-linear-gradient(135deg,#ffffff_0_5px,#E3241B_5px_10px)] p-[5px] shadow-[0_0_14px_rgba(255,60,30,0.75),0_0_30px_rgba(255,60,30,0.35)]">
                        <span className="flex justify-center rounded-[13px] bg-[radial-gradient(120%_120%_at_50%_15%,#D8241A_0%,#9A0E07_60%,#6E0904_100%)] px-3.5 pb-[17px] pt-[9px] shadow-[inset_0_0_10px_rgba(0,0,0,0.45)] sm:px-4 sm:pb-[19px] sm:pt-[11px]">
                          <span className="ib-text-gold block whitespace-nowrap text-center text-[32px] font-black italic leading-none drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)] sm:text-[42px]">{v.price != null ? peso(v.price) : "₱—"}</span>
                        </span>
                      </span>
                      <span className="absolute bottom-0 left-1/2 z-10 -translate-x-1/2">
                        {/* Folded ribbon tails */}
                        <span aria-hidden className="absolute -left-[9px] top-[5px] -z-10 h-full w-[16px] bg-[#0B5A1E] [clip-path:polygon(0_0,100%_0,100%_100%,0_100%,45%_50%)]" />
                        <span aria-hidden className="absolute -right-[9px] top-[5px] -z-10 h-full w-[16px] bg-[#0B5A1E] [clip-path:polygon(0_0,100%_0,55%_50%,100%_100%,0_100%)]" />
                        <span className="flex items-center gap-1 whitespace-nowrap rounded-[3px] border-y border-[#8BF59A]/60 bg-[linear-gradient(180deg,#36C552,#138A2E)] px-2.5 py-[3px] text-[11.5px] font-black italic uppercase leading-none text-white shadow-[0_3px_8px_rgba(0,0,0,0.5)] sm:text-[13px]">
                          Save {peso(save)}!
                          <Snowflake size={10} className="text-white/80" aria-hidden />
                        </span>
                      </span>
                    </span>
                  );
                  const bundlePill = (
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-[#FFD54A]/80 bg-[linear-gradient(180deg,#34C759,#14832F)] px-3 py-1 text-[13px] font-black uppercase italic leading-none text-white shadow-[0_0_14px_rgba(52,199,89,0.45)] sm:text-[15px]">
                      {/* The struck-through worth reads as the old value, so nobody takes it for the price */}
                      Halaga: <s className="decoration-2">{peso(worth)}</s>
                    </span>
                  );
                  return (
                    <button
                      key={v.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setVariantId(v.id)}
                      className={`relative mt-5 block w-full rounded-[20px] border-2 bg-[radial-gradient(120%_140%_at_30%_20%,#9E1810_0%,#5E0B06_50%,#2A0603_100%)] px-3 pb-6 pt-7 text-left transition-[border-color,box-shadow] sm:px-4 ${
                        on
                          ? "border-[color:var(--ib-gold)] shadow-[0_0_0_1px_rgba(255,193,7,0.35),0_0_28px_rgba(255,150,0,0.45)]"
                          : "border-[rgba(255,193,7,0.45)] hover:border-[color:var(--ib-gold)]"
                      }`}
                    >
                      {/* Christmas decorations, clipped to the card */}
                      <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[18px]">
                        <img src="/images/xmas/garland.webp" alt="" className="absolute -left-1 -top-1 w-[74px] opacity-95 [mask-image:radial-gradient(circle_at_0_0,#000_45%,transparent_72%)] sm:w-[104px]" />
                        <img src="/images/xmas/gift.webp" alt="" className="absolute -bottom-1 -right-1 w-[104px] [mask-image:radial-gradient(circle_at_100%_100%,#000_48%,transparent_74%)] sm:w-[150px]" />
                        <Snowflake size={14} className="absolute left-[46%] top-[14px] text-white/35" />
                        <Snowflake size={12} className="absolute right-[34%] top-[46%] text-white/30" />
                        <span className="absolute inset-x-0 bottom-0 h-[8px] bg-[radial-gradient(ellipse_at_50%_100%,#fff_0%,#eee_50%,transparent_72%)] opacity-80 [background-size:28px_14px] [background-repeat:repeat-x]" />
                      </span>
                      <span className="absolute -top-3.5 right-3 z-20 flex items-center gap-1.5 rounded-full border-2 border-[color:var(--ib-gold)] bg-[linear-gradient(180deg,#FF3B30,#C41208)] py-1 pl-1 pr-3 text-[12px] font-black uppercase tracking-[0.02em] text-white shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
                        <span className="flex size-6 items-center justify-center rounded-full bg-white text-[color:var(--ib-cta)]">
                          <ThumbsUp size={13} strokeWidth={3} aria-hidden />
                        </span>
                        Pinakasulit!
                      </span>

                      <span className="relative z-10 flex items-center gap-2 sm:gap-3">
                        <span aria-hidden className={`flex size-6 shrink-0 items-center justify-center rounded-full border-2 ${on ? "border-[color:var(--ib-gold)] shadow-[0_0_10px_rgba(255,193,7,0.6)]" : "border-white/40"}`}>
                          {on && <span className="size-3 rounded-full bg-[color:var(--ib-gold)]" />}
                        </span>
                        {/* Three Drops bottles and the free Advantage */}
                        <span aria-hidden className="relative flex h-[66px] shrink-0 items-end sm:h-[96px]">
                          <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,170,40,0.5)_0%,transparent_65%)] blur-[2px]" />
                          {Array.from({ length: Math.min(v.qty, 3) }).map((_, i) => (
                            <img key={i} src={bottle} alt="" className={`relative h-[88%] w-auto object-contain drop-shadow-[0_3px_4px_rgba(0,0,0,0.6)] ${i > 0 ? "-ml-2.5" : ""}`} style={{ zIndex: 3 - i }} />
                          ))}
                          <span className="relative z-10 mx-0.5 self-center text-[20px] font-black leading-none text-[color:var(--ib-gold)] [text-shadow:0_2px_6px_rgba(0,0,0,0.8)] sm:text-[24px]">+</span>
                          <img src={gift.bottle} alt="" className="relative h-full w-auto object-contain drop-shadow-[0_3px_4px_rgba(0,0,0,0.6)]" />
                        </span>
                        <span className="flex min-w-0 flex-1 flex-col items-center text-center">
                          {/* "Christmas" ribbon with holly and a Santa hat */}
                          <span className="relative mb-1 inline-block">
                            <img src="/images/xmas/holly.webp" alt="" aria-hidden className="absolute -left-4 -top-1.5 z-10 w-[26px] [mask-image:radial-gradient(circle,#000_50%,transparent_72%)] sm:-left-5 sm:w-[34px]" />
                            <span className="block -skew-x-6 rounded-[6px] border border-[#FFD54A]/50 bg-[linear-gradient(180deg,#E8291D,#A10F07)] px-3.5 py-0.5 text-[13px] font-black uppercase tracking-[0.04em] text-white shadow-[0_3px_8px_rgba(0,0,0,0.45)] sm:px-5 sm:text-[17px]">
                              Christmas
                            </span>
                            <img src="/images/xmas/hat.webp" alt="" aria-hidden className="absolute -right-4 -top-3 w-[26px] [mask-image:radial-gradient(circle,#000_50%,transparent_72%)] sm:-right-5 sm:w-[34px]" />
                          </span>
                          <span className="whitespace-nowrap font-black italic uppercase leading-none text-white text-[22px] min-[380px]:text-[25px] sm:text-[34px]">
                            {v.qty} + 1 <span className="ib-text-gold">Promo</span>
                          </span>
                          <span className="mt-2 hidden sm:inline-flex">{bundlePill}</span>
                        </span>
                        <span className="hidden sm:block">{priceBox}</span>
                      </span>
                      {/* Phones: the bundle pill and the price share a second row */}
                      <span className="relative z-10 mt-2 flex items-center justify-between gap-2 pl-8 sm:hidden">
                        {bundlePill}
                        {priceBox}
                      </span>

                      <span className="relative z-10 mt-3 flex items-center gap-2.5 rounded-[14px] border-2 border-[rgba(255,193,7,0.7)] bg-black/30 py-1.5 pl-1.5 pr-[52px] sm:pr-[110px]">
                        <span className="flex shrink-0 items-center gap-1 rounded-full bg-[linear-gradient(180deg,#FF3B30,#C41208)] py-1 pl-1.5 pr-2.5 text-[13px] font-black italic uppercase text-[color:var(--ib-gold)] shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
                          <Gift size={16} className="text-[color:var(--ib-gold)]" aria-hidden />+ Freebie
                        </span>
                        <img src={gift.bottle} alt="" className="h-9 w-auto shrink-0 object-contain" />
                        <span className="min-w-0 flex-1 text-[13px] font-extrabold leading-tight text-white sm:text-[15px]">
                          {gift.name} {gift.size}
                        </span>
                      </span>
                    </button>
                  );
                }
                return (
                  <button
                    key={v.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setVariantId(v.id)}
                    className={`relative flex w-full flex-wrap items-center gap-x-2 gap-y-2.5 text-left transition-[border-color,box-shadow] sm:gap-x-3 ${
                      hot
                        ? `mt-5 rounded-[20px] border-2 bg-[radial-gradient(120%_140%_at_20%_30%,rgba(190,25,15,0.55)_0%,rgba(90,10,6,0.55)_45%,rgba(20,8,6,0.9)_100%)] px-3 pb-3 pt-8 sm:px-4 ${
                            on
                              ? "border-[color:var(--ib-gold)] shadow-[0_0_0_1px_rgba(255,193,7,0.35),0_0_28px_rgba(255,150,0,0.45)]"
                              : "border-[rgba(255,193,7,0.45)] hover:border-[color:var(--ib-gold)]"
                          }`
                        : `min-h-[84px] rounded-[18px] border-2 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] px-3 py-3 sm:px-4 ${
                            on ? "border-[color:var(--ib-gold)]" : "border-white/14 hover:border-white/30"
                          }`
                    }`}
                  >
                    {hot && (
                      <span className="absolute -top-3.5 right-3 flex items-center gap-1.5 rounded-full border-2 border-[color:var(--ib-gold)] bg-[linear-gradient(180deg,#FF3B30,#C41208)] py-1 pl-1 pr-3 text-[12px] font-black uppercase tracking-[0.02em] text-white shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
                        <span className="flex size-6 items-center justify-center rounded-full bg-white text-[color:var(--ib-cta)]">
                          <ThumbsUp size={13} strokeWidth={3} aria-hidden />
                        </span>
                        Pinakasulit!
                      </span>
                    )}
                    <span
                      aria-hidden
                      className={`flex size-6 shrink-0 items-center justify-center rounded-full border-2 ${
                        on ? "border-[color:var(--ib-gold)] shadow-[0_0_10px_rgba(255,193,7,0.6)]" : "border-white/40"
                      }`}
                    >
                      {on && <span className="size-3 rounded-full bg-[color:var(--ib-gold)]" />}
                    </span>
                    {/* One small bottle per unit, so "3 Bote" literally shows three */}
                    {bottle && (
                      <span
                        aria-hidden
                        className={`relative flex shrink-0 items-end ${hot ? (gift ? "h-[60px] min-[380px]:h-[70px] sm:h-[92px]" : "h-[70px] sm:h-[92px]") : "h-[54px]"} ${gift ? "w-[82px] min-[380px]:w-[96px] sm:w-[120px]" : hot ? "w-[64px] sm:w-[76px]" : v.qty > 1 ? "w-[46px]" : "w-[26px]"}`}
                      >
                        {hot && <span className="absolute inset-0 -z-0 rounded-full bg-[radial-gradient(circle,rgba(255,170,40,0.55)_0%,transparent_65%)] blur-[2px]" />}
                        {Array.from({ length: Math.min(v.qty, 3) }).map((_, i) => (
                          <img
                            key={i}
                            src={bottle}
                            alt=""
                            className={`relative ${gift ? "h-[90%] " + (i > 0 ? "-ml-2.5" : "") : "h-full " + (i > 0 ? (slug === "combo" ? "-ml-3" : "-ml-1.5") : "")} w-auto object-contain drop-shadow-[0_3px_4px_rgba(0,0,0,0.6)]`}
                            style={{ zIndex: 3 - i }}
                          />
                        ))}
                        {v.qty > 3 && <span className="relative ml-1 text-[12px] font-black text-white/70">+{v.qty - 3}</span>}
                        {/* Promo: the free Advantage stands next to the three bottles (3 + 1): a "+" between, and Advantage a little taller (3.5 in) than the Drops bottles */}
                        {gift && (
                          <>
                            <span className="relative z-10 mx-0.5 self-center text-[20px] font-black leading-none text-[color:var(--ib-gold)] [text-shadow:0_2px_6px_rgba(0,0,0,0.8)]">+</span>
                            <img src={gift.bottle} alt="" className="relative h-full w-auto object-contain drop-shadow-[0_3px_4px_rgba(0,0,0,0.6)]" />
                          </>
                        )}
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className={`flex items-center gap-1 font-black italic uppercase leading-none text-white ${gift ? "text-[16px] min-[380px]:text-[19px] sm:text-[26px]" : hot ? "text-[19px] sm:text-[26px]" : "text-[18px] sm:text-[22px]"}`}>
                        {gift ? (
                          <>
                            {/* "3 + 1" and "Promo" may sit on two lines on narrow phones so the price box never covers them */}
                            <span className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                              <span className="whitespace-nowrap">{v.qty} + 1</span>
                              <span className="ib-text-gold">Promo</span>
                            </span>
                            <Crown size={16} className="hidden shrink-0 -translate-y-1 min-[380px]:block rotate-12 fill-[color:var(--ib-gold)] text-[color:var(--ib-gold)]" aria-hidden />
                          </>
                        ) : (
                          v.label
                        )}
                      </span>
                      {perUnit != null && (
                        <span className={`mt-1.5 inline-block rounded-full border border-[#5BE36B]/70 bg-[linear-gradient(180deg,#2BB94A,#178A32)] whitespace-nowrap px-2 py-0.5 font-extrabold text-white shadow-[0_0_10px_rgba(43,185,74,0.35)] min-[380px]:px-2.5 ${hot ? "text-[11px] min-[380px]:text-[12.5px]" : "text-[11px] min-[380px]:text-[12px]"}`}>
                          {peso(perUnit)}/{unit}
                        </span>
                      )}
                    </span>
                    <span className="flex shrink-0 flex-col items-end gap-1 text-right leading-none">
                      {hot ? (
                        <span className="rounded-[14px] border-2 border-[color:var(--ib-gold)] bg-[linear-gradient(180deg,#E0281C,#9E0D06)] px-2 py-1.5 shadow-[0_0_16px_rgba(255,120,0,0.45)] sm:px-3">
                          <span className="ib-text-gold block text-[23px] font-black italic sm:text-[32px]">{v.price != null ? peso(v.price) : "₱—"}</span>
                        </span>
                      ) : (
                        <span className="ib-text-gold block text-[22px] font-black italic sm:text-[28px]">{v.price != null ? peso(v.price) : "₱—"}</span>
                      )}
                      {cmp != null && (
                        <span className="flex flex-col items-end gap-1 text-[11px] sm:flex-row sm:items-center sm:gap-1.5 sm:text-[12px]">
                          <s className="text-white/50">{peso(cmp)}</s>
                          <span className="whitespace-nowrap rounded-full bg-[color:var(--ib-cta)] px-2 py-0.5 font-extrabold text-white">Tipid {peso(cmp - (v.price as number))}</span>
                        </span>
                      )}
                    </span>
                    {gift && (
                      <span className="flex basis-full items-center gap-2.5 rounded-[14px] border-2 border-[rgba(255,193,7,0.7)] bg-black/30 py-1.5 pl-1.5 pr-3">
                        <span className="flex shrink-0 items-center gap-1 rounded-r-full rounded-l-[10px] bg-[linear-gradient(180deg,#FF3B30,#C41208)] py-1 pl-1.5 pr-2.5 text-[13px] font-black italic uppercase text-[color:var(--ib-gold)]">
                          <Gift size={16} className="text-[color:var(--ib-gold)]" aria-hidden />+ Libre:
                        </span>
                        <img src={gift.bottle} alt="" className="h-9 w-auto shrink-0 object-contain" />
                        <span className="min-w-0 flex-1 text-[13px] font-extrabold leading-tight text-white">
                          {gift.name} {gift.size}
                        </span>
                        <s className="shrink-0 text-[12px] text-white/55">{peso(gift.worth)}</s>
                      </span>
                    )}
                  </button>
                );
              })}
              {!showAll && extra.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="flex w-full items-center gap-3 rounded-[16px] border-2 border-dashed border-[rgba(255,193,7,0.45)] bg-[rgba(255,193,7,0.04)] px-4 py-3 text-left text-[14px] font-bold text-white hover:border-[color:var(--ib-gold)]"
                >
                  <Package size={20} className="shrink-0 text-[color:var(--ib-gold)]" aria-hidden />
                  <span className="min-w-0 flex-1">Marami kang Manok? Tingnan ang {extra.map((v) => v.label).join(" at ")}</span>
                  <ChevronRight size={20} className="shrink-0" aria-hidden />
                </button>
              )}
            </div>
          )}

          {contactOnly ? (
            <>
              <ContactTrigger className="ib-cta-fx mt-4 inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-[var(--ib-radius)] bg-[color:var(--ib-cta)] px-5 text-[16px] font-black uppercase tracking-[0.04em] text-white transition-colors hover:bg-[color:var(--ib-cta-hover)]">
                <ShoppingCart size={19} strokeWidth={2.5} aria-hidden />
                I-Message para Umorder
              </ContactTrigger>
              <p className="mt-2 text-center text-[13px] text-white/65">Sa ngayon, sa Messenger muna ang order ng Advantage. COD pa rin, bayad pagdating.</p>
            </>
          ) : (
          /* Same look as the home promo pop-up button: gold light round the edge, wiggling icon, left-aligned text, arrow in a circle */
          <a href={href} className="ib-promo-cta ib-promo-cta--wide mt-4 block w-full outline-none focus-visible:ring-4 focus-visible:ring-white/70">
            <span className="ib-promo-cta__inner flex min-h-[62px] items-center gap-2.5 py-2 pl-2 pr-3 min-[380px]:gap-3 min-[380px]:pr-4">
              <span className="ib-promo-cta__gift flex size-10 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(180deg,#ffe070,#f0a000)] text-[#7a0f08] shadow-[0_2px_8px_rgba(0,0,0,0.35)] sm:size-11">
                <ShoppingCart size={21} strokeWidth={2.5} aria-hidden />
              </span>
              <span className="min-w-0 flex-1 text-left leading-tight">
                <span className="block whitespace-nowrap text-[16px] font-black italic uppercase tracking-[0.02em] text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.35)] min-[380px]:text-[18px]">
                  I-Order (COD)
                </span>
                {selected && (
                  <span className="mt-0.5 block truncate text-[12px] font-bold text-white/90 min-[380px]:text-[13px]">
                    {freeGiftFor(selected.product_id, selected.qty) ? `${selected.qty} + 1 Promo` : selected.label}
                    {selected.price != null ? ` · ${peso(selected.price)}` : ""}
                  </span>
                )}
              </span>
              <span className="ib-promo-cta__arrow flex size-8 shrink-0 items-center justify-center rounded-full bg-white/20 sm:size-9">
                <ChevronRight size={20} strokeWidth={3} className="text-white" aria-hidden />
              </span>
            </span>
          </a>
          )}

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
        </div>
      </section>

      {/* Desktop sticky order bar (phones use the global StickyOrderBar) */}
      <div
        aria-hidden={boxVisible}
        className={`fixed inset-x-0 bottom-0 z-40 hidden border-t border-white/10 bg-[rgba(14,14,14,0.94)] backdrop-blur-md transition-transform duration-300 md:block ${
          boxVisible ? "translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-8 py-3">
          <img src={PRODUKTO_IMAGES[slug]} alt="" className="size-11 rounded-[10px] object-cover" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-black uppercase text-white">
              {TAB_NAME[offerSlug]} {selected && <span className="text-white/60">· {selected.label}</span>}
            </p>
            <p className="text-[13px] text-white/60">COD · Bayad pagdating</p>
          </div>
          <span className="text-[22px] font-black text-[color:var(--ib-gold)]">{selected?.price != null ? peso(selected.price) : ""}</span>
          {contactOnly ? (
            <ContactTrigger className="ib-cta-fx inline-flex min-h-[48px] items-center gap-2 rounded-[var(--ib-radius)] bg-[color:var(--ib-cta)] px-6 text-[14px] font-black uppercase text-white hover:bg-[color:var(--ib-cta-hover)]">
              <ShoppingCart size={17} strokeWidth={2.5} aria-hidden />
              I-Message para Umorder
            </ContactTrigger>
          ) : (
          <a
              href={href}
              tabIndex={boxVisible ? -1 : 0}
              className="ib-cta-fx inline-flex min-h-[48px] items-center gap-2 rounded-[var(--ib-radius)] bg-[color:var(--ib-cta)] px-6 text-[14px] font-black uppercase text-white hover:bg-[color:var(--ib-cta-hover)]"
            >
              <ShoppingCart size={17} strokeWidth={2.5} aria-hidden />
              I-Order (COD)
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ShopBuyBox;
