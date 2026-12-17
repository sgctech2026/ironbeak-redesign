import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { BENEFITS_BY_SLUG } from "@/config/draft-content";
import { PRODUCT_SOLO_IMAGES } from "@/config/product-images";
import { peso, unitOfLabel } from "@/lib/format";
import type { Product, Variant } from "@/types/catalog";

export function ShopProductCard({
  product: p,
  variants,
  eager = false,
}: {
  product: Product;
  variants: Variant[];
  eager?: boolean;
}) {
  const priced = variants.filter((v) => v.price != null);
  const entry = priced.find((v) => v.qty === 1) ?? priced[0] ?? null;
  const entryUnit = entry ? (entry.price as number) / entry.qty : null;

  // Cheapest per-unit tier among the multi-buy variants (first one wins on ties).
  const best = priced
    .filter((v) => v.qty > 1)
    .reduce<Variant | null>((acc, v) => {
      const unit = (v.price as number) / v.qty;
      if (entryUnit != null && unit >= entryUnit) return acc;
      if (!acc) return v;
      return unit < (acc.price as number) / acc.qty - 0.5 ? v : acc;
    }, null);

  const savings =
    entry && entry.compare_at != null && entry.compare_at > (entry.price as number)
      ? entry.compare_at - (entry.price as number)
      : null;
  const featured = savings != null;

  const override = PRODUCT_SOLO_IMAGES[p.slug];
  const image = override ?? p.gallery?.[0];
  const benefits = (BENEFITS_BY_SLUG[p.slug] ?? []).slice(0, 3);
  const unit = unitOfLabel(entry?.label);

  return (
    <Link
      to="/product/$slug"
      params={{ slug: p.slug }}
      preload="intent"
      aria-label={`${p.name}${entry ? `, mula sa ${peso(entry.price as number)}` : ""}`}
      className={`group relative flex h-full flex-col rounded-[20px] bg-[color:var(--ib-surface)] p-4 outline-none transition-all duration-200 focus-visible:ring-[3px] focus-visible:ring-[color:var(--ib-gold)] motion-reduce:transition-none md:p-5 [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-[color:var(--ib-gold)] [@media(hover:hover)]:hover:shadow-[0_18px_50px_rgba(0,0,0,0.55),0_0_30px_rgba(255,193,7,0.16)] motion-reduce:hover:translate-y-0 ${
        featured
          ? "border-2 border-[color:var(--ib-gold)] shadow-[0_0_32px_rgba(255,193,7,0.14)]"
          : "border border-[color:var(--ib-border)]"
      }`}
    >
      {featured && (
        <span className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-[color:var(--ib-gold)] px-3 py-1 text-[11px] font-black uppercase tracking-[0.08em] text-black">
          Pinakasulit · Tipid {peso(savings!)}
        </span>
      )}

      {/* Image + title: side by side on mobile, stacked on desktop */}
      <div className="flex items-center gap-4 md:flex-col md:items-stretch md:gap-0">
        <div className="relative aspect-square w-[108px] shrink-0 overflow-hidden rounded-[14px] bg-[color:var(--ib-surface-2)] md:aspect-[16/10] md:w-full md:rounded-[16px]">
          {image ? (
            <img
              src={image}
              alt={p.name}
              loading={eager ? "eager" : "lazy"}
              className={`absolute inset-0 h-full w-full transition-transform duration-500 motion-reduce:transition-none [@media(hover:hover)]:group-hover:scale-[1.04] ${
                override ? "object-contain" : "object-cover"
              }`}
            />
          ) : (
            <ImagePlaceholder aspect="square" label={p.name} className="h-full w-full !p-2" />
          )}
          {p.size && (
            <span className="absolute bottom-2 left-2 hidden rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.04em] text-[color:var(--ib-text)] backdrop-blur-sm md:inline-block">
              {p.size}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1 md:mt-3.5">
          {p.subtitle && (
            <p className="text-[11px] font-bold uppercase leading-[1.35] tracking-[0.08em] text-[color:var(--ib-gold)] md:text-[12px]">
              {p.subtitle}
            </p>
          )}
          <h2 className="mt-1 text-[19px] font-black uppercase leading-[1.1] tracking-tight text-[color:var(--ib-text)] md:text-[23px]">
            {p.name}
          </h2>
          {p.size && (
            <span className="mt-2 inline-block rounded-full bg-[color:var(--ib-surface-2)] px-2.5 py-0.5 text-[11px] font-bold uppercase text-[color:var(--ib-muted)] md:hidden">
              {p.size}
            </span>
          )}
        </div>
      </div>

      {benefits.length > 0 && (
        <ul className="mt-3 space-y-1 border-t border-[color:var(--ib-border)] pt-3">
          {benefits.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <Check
                size={15}
                strokeWidth={3}
                className="mt-[3px] shrink-0 text-[color:var(--ib-success)]"
                aria-hidden
              />
              <span className="text-[14px] leading-[1.45] text-[color:var(--ib-text)]">{b}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-4">
        {entry ? (
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[color:var(--ib-muted)]">
                Mula sa
              </p>
              <p className="flex items-baseline gap-2 leading-none">
                <span className="text-[30px] font-black text-[color:var(--ib-gold)] md:text-[32px]">
                  {peso(entry.price as number)}
                </span>
                {savings != null && (
                  <span className="text-[15px] font-semibold text-[color:var(--ib-muted)] line-through">
                    {peso(entry.compare_at as number)}
                  </span>
                )}
              </p>
            </div>
            {best && (
              <p className="shrink-0 whitespace-nowrap rounded-[10px] border border-[rgba(0,230,118,0.28)] bg-[rgba(0,230,118,0.07)] px-2.5 py-1.5 text-right leading-[1.25]">
                <span className="block text-[13px] font-black text-[color:var(--ib-success)]">
                  {peso((best.price as number) / best.qty)}/{unit}
                </span>
                <span className="block text-[11px] font-semibold text-[color:var(--ib-muted)]">
                  kapag {best.qty} {unit}
                </span>
              </p>
            )}
          </div>
        ) : (
          <p className="text-[14px] text-[color:var(--ib-muted)]">Presyo: Malapit nang ilabas</p>
        )}

        <span className="ib-cta-fx mt-3.5 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-[var(--ib-radius)] bg-[color:var(--ib-cta)] px-5 text-[15px] font-extrabold uppercase tracking-[0.06em] text-white transition-colors group-hover:bg-[color:var(--ib-cta-hover)]">
          I-Order (COD)
          <ArrowRight
            size={18}
            strokeWidth={3}
            className="ib-cta-arrow transition-transform duration-200 motion-reduce:transition-none group-hover:translate-x-1"
            aria-hidden
          />
        </span>
      </div>
    </Link>
  );
}

export default ShopProductCard;
