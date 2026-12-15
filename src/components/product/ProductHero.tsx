import { useEffect, useState } from "react";
import { Check, Info, PhoneCall, Truck, Wallet } from "lucide-react";
import { CTAButton } from "@/components/ui/CTAButton";
import { DraftBadge } from "@/components/DraftBadge";
import { ProductGallery } from "@/components/product/ProductGallery";
import { GALLERY_VIDEOS_BY_SLUG } from "@/config/combo-media";
import { PRODUCT_SOLO_IMAGES } from "@/config/product-images";
import { Skeleton } from "@/components/catalog/CatalogStates";
import { BENEFITS_BY_SLUG } from "@/config/draft-content";
import { useOffer } from "@/context/OfferContext";
import { peso, unitOfLabel } from "@/lib/format";
import type { Product, Variant } from "@/types/catalog";
import { useContact } from "@/context/ContactContext";

export function ProductHero({
  product,
  variants: allVariants,
  initialVariantId,
  loading = false,
}: {
  product: Product;
  variants: Variant[];
  initialVariantId?: string;
  loading?: boolean;
}) {
  // Combo: isang option lang ("1 Set")
  const variants =
    product.slug === "combo"
      ? allVariants.filter((v) => v.qty === 1)
      : allVariants;
  const singleOption = variants.length === 1;
  const defaultId =

    (initialVariantId && variants.some((v) => v.id === initialVariantId)
      ? initialVariantId
      : null) ??
    variants.find((v) => v.is_highlight)?.id ??
    variants[0]?.id ??
    null;

  const [selectedId, setSelectedId] = useState<string | null>(defaultId);
  const { setOffer } = useOffer();
  const { openContact } = useContact();

  useEffect(() => {
    setSelectedId(defaultId);
  }, [defaultId]);

  const selected = variants.find((v) => v.id === selectedId) ?? null;
  const benefits = BENEFITS_BY_SLUG[product.slug] ?? [];

  const singlePrice = variants.find((v) => v.qty === 1)?.price ?? null;
  const perUnitOf = (v: Variant) =>
    v.qty > 0 && v.price != null ? v.price / v.qty : null;
  const cheapestPerUnitId = variants.reduce<{ id: string | null; value: number }>(
    (acc, v) => {
      const pu = perUnitOf(v);
      return pu != null && pu < acc.value ? { id: v.id, value: pu } : acc;
    },
    { id: null, value: Number.POSITIVE_INFINITY },
  ).id;

  useEffect(() => {
    setOffer({
      label: selected ? `${selected.label} · ${product.name}` : product.name,
      price: selected?.price ?? null,
      variantId: selected?.id ?? null,
      draft: selected ? selected.is_draft : true,
    });
  }, [selected, product, setOffer]);

  const heroStyle = {
    backgroundImage:
      "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(179,13,13,0.28), transparent 70%)",
  } as const;

  const displayPrice = selected?.price ?? null;
  const unit = unitOfLabel(selected?.label ?? variants[0]?.label);
  const compareAt = (() => {
    if (!selected || displayPrice == null) return null;
    const ref =
      selected.compare_at ?? (selected.qty > 1 && singlePrice != null ? singlePrice * selected.qty : null);
    return ref != null && ref > displayPrice ? ref : null;
  })();
  const noPriceAvailable = displayPrice == null;
  const checkoutHref = selected
    ? `/checkout?variant=${selected.id}`
    : `/checkout?product=${product.id}`;

  return (
    <div id="buy-block" className="relative w-full scroll-mt-[100px] bg-[color:var(--ib-bg)]" style={heroStyle}>
      <div className="mx-auto max-w-[1200px] px-5 pt-6 pb-12 md:grid md:grid-cols-12 md:items-start md:gap-10 md:px-8 md:pt-10 md:pb-[72px]">
        {/* GALLERY */}
        <div className="md:col-span-6">
          <div className="md:sticky md:top-[100px]">
            <ProductGallery
              productName={product.name}
              images={(() => {
                const solo = PRODUCT_SOLO_IMAGES[product.slug];
                const rest = (product.gallery ?? []).filter((u) => u !== solo);
                return solo ? [solo, ...rest.slice(1)] : rest;
              })()}
              videos={GALLERY_VIDEOS_BY_SLUG[product.slug] ?? null}
              loading={loading}
            />
          </div>
        </div>

        <div className="mt-6 md:col-span-6 md:mt-0">
          {product.subtitle && (
            <p className="text-[12px] font-extrabold uppercase leading-[1.3] tracking-[0.14em] text-[color:var(--ib-gold)] md:text-[13px]">
              {product.subtitle}
            </p>
          )}
          <h1 className="mt-2 text-[26px] font-black uppercase leading-[1.15] tracking-tight text-[color:var(--ib-text)] md:text-[40px]">
            {product.name}
            {product.size && (
              <span className="ml-3 inline-block whitespace-nowrap rounded-full bg-[color:var(--ib-surface-2)] px-3 py-1 align-middle text-[12px] font-bold text-[color:var(--ib-muted)] md:text-[13px]">
                {product.size}
              </span>
            )}
          </h1>
          {product.origin && (
            <div className="mt-2 flex items-center gap-2 text-[14px] font-semibold text-[color:var(--ib-muted)]">
              <img
                src="https://ironbeakphilippines.b-cdn.net/CRO%20Page/Thailand%20Flag.png"
                alt="Flag of Thailand"
                className="h-5 w-auto object-contain"
                loading="eager"
              />
              <span>{product.origin}</span>
            </div>
          )}

          {/* PRICE ROW */}
          <div className="mt-5">
            {loading ? (
              <Skeleton className="h-[40px] w-[220px]" />
            ) : displayPrice != null ? (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="text-[34px] font-black leading-none text-[color:var(--ib-gold)] md:text-[42px]">
                  {peso(displayPrice)}
                </span>
                {compareAt != null && (
                  <span className="text-[18px] font-semibold text-[color:var(--ib-muted)] line-through md:text-[20px]">
                    {peso(compareAt)}
                  </span>
                )}
                {compareAt != null && (
                  <span
                    className="rounded-full px-2.5 py-1 text-[12px] font-extrabold uppercase tracking-[0.04em] text-[color:var(--ib-success)]"
                    style={{ backgroundColor: "rgba(0,230,118,0.12)" }}
                  >
                    Tipid {peso(compareAt - displayPrice)}
                  </span>
                )}
              </div>
            ) : (
              <span className="flex items-center text-[18px] font-black uppercase text-[color:var(--ib-muted)]">
                Presyo: Malapit nang ilabas
              </span>
            )}
            {selected && displayPrice != null && (
              <p className="mt-1.5 text-[13px] text-[color:var(--ib-muted)]">
                {selected.label}
                {selected.qty > 1 && ` · ${peso(displayPrice / selected.qty)} kada ${unit}`} · COD, bayad pagdating
              </p>
            )}
          </div>

          <ul className="mt-5 space-y-[10px]">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-[10px]">
                <Check size={18} className="mt-1 shrink-0 text-[color:var(--ib-success)]" aria-hidden />
                <span className="text-[16px] text-[color:var(--ib-text)]">{b}</span>
              </li>
            ))}
          </ul>

          {!singleOption && (
            <p className="mt-6 mb-3 text-[14px] font-extrabold uppercase tracking-[0.1em] text-[color:var(--ib-muted)]">
              Pumili ng Dami
            </p>
          )}

          {loading ? (
            <div className="flex flex-col gap-[10px]">
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} className="h-[72px] w-full" />
              ))}
            </div>
          ) : variants.length === 0 ? (
            <div className="rounded-[var(--ib-radius)] bg-[color:var(--ib-surface)] p-5">
              <div className="flex items-start gap-3">
                <Info size={20} className="mt-0.5 shrink-0 text-[color:var(--ib-gold)]" aria-hidden />
                <p className="text-[15px] text-[color:var(--ib-text)]">
                  Wala pang bundle para sa produktong ito. Mag-order ng isahan sa pamamagitan ng COD.
                  <DraftBadge />
                </p>
              </div>
            </div>
          ) : singleOption ? null : (
            <div role="radiogroup" aria-label="Pumili ng dami" className="flex flex-col gap-[10px] md:gap-3">
              {variants.map((v) => {
                const isSel = v.id === selectedId;
                const perUnit = v.qty > 1 && v.price != null ? Math.round(v.price / v.qty) : null;
                const savings =
                  v.qty > 1 && v.price != null && singlePrice != null
                    ? Math.round(singlePrice * v.qty - v.price)
                    : 0;
                const isCheapestPerUnit = v.qty > 1 && v.id === cheapestPerUnitId;
                return (
                  <button
                    key={v.id}
                    type="button"
                    role="radio"
                    aria-checked={isSel}
                    onClick={() => setSelectedId(v.id)}
                    className={`relative flex min-h-[76px] w-full items-center justify-between gap-3 rounded-[var(--ib-radius)] px-4 py-3 text-left transition-colors motion-reduce:transition-none ${
                      isSel
                        ? "border-2 border-[color:var(--ib-gold)] bg-[color:var(--ib-surface)]"
                        : "border border-[color:var(--ib-border)] bg-[color:var(--ib-surface)]"
                    }`}
                  >
                    {v.is_highlight && (
                      <span className="absolute -top-2 right-3 rounded-full bg-[color:var(--ib-gold)] px-2 py-0.5 text-[10px] font-black uppercase text-black">
                        PINAKASULIT
                      </span>
                    )}
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <span
                        className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-2 ${
                          isSel ? "border-[color:var(--ib-gold)]" : "border-[color:var(--ib-border)]"
                        }`}
                      >
                        {isSel && <span className="h-[10px] w-[10px] rounded-full bg-[color:var(--ib-gold)]" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[17px] font-black text-[color:var(--ib-text)]">{v.label}</span>
                        {perUnit != null && (
                          <span
                            className={`block text-[13px] ${
                              isCheapestPerUnit
                                ? "text-[color:var(--ib-gold)]"
                                : "text-[color:var(--ib-muted)]"
                            }`}
                          >
                            {peso(perUnit)} kada {unit}
                            {isCheapestPerUnit && (
                              <span className="ml-1 hidden text-[11px] md:inline">(pinakamura kada {unit})</span>
                            )}
                          </span>
                        )}
                        {savings > 0 && (
                          <span
                            className="mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-extrabold uppercase text-[color:var(--ib-success)]"
                            style={{ backgroundColor: "rgba(0,230,118,0.12)" }}
                          >
                            TIPID {peso(savings)}
                          </span>
                        )}
                      </span>
                    </div>
                    <span className="shrink-0 self-center text-[20px] font-black text-[color:var(--ib-gold)]">
                      {v.price != null ? peso(v.price) : "₱—"}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* CTA */}
          <div className="mt-5">
            {noPriceAvailable ? (
              <>
                <CTAButton variant="primary" size="lg" fullWidth disabled aria-disabled>
                  MALAPIT NANG ILABAS
                </CTAButton>
                <p className="mt-3 text-[14px] text-[color:var(--ib-muted)]">
                  Hindi pa available ang presyo. Mag-message muna sa amin.
                </p>
                <CTAButton variant="secondary" size="md" className="mt-2" onClick={openContact} aria-haspopup="dialog">
                  Magtanong sa Amin
                </CTAButton>
              </>
            ) : (
              <>
                <a href={checkoutHref} className="block">
                  <CTAButton variant="primary" size="lg" fullWidth>
                    I-ORDER NA (COD){displayPrice != null ? ` · ${peso(displayPrice)}` : ""}
                  </CTAButton>
                </a>
                <ul className="mt-4 grid grid-cols-3 gap-2 rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[rgba(255,255,255,0.03)] px-2 py-3">
                  {[
                    { icon: Truck, label: "COD Nationwide" },
                    { icon: Wallet, label: "Bayad Pagdating" },
                    { icon: PhoneCall, label: "May Tawag Muna" },
                  ].map(({ icon: Icon, label }) => (
                    <li key={label} className="flex flex-col items-center gap-1.5 text-center">
                      <Icon size={18} className="text-[color:var(--ib-gold)]" aria-hidden />
                      <span className="text-[11px] font-bold leading-[1.25] text-[color:var(--ib-text)] md:text-[12px]">
                        {label}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductHero;
