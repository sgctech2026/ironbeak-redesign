import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { CTAButton } from "@/components/ui/CTAButton";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { DraftBadge } from "@/components/DraftBadge";
import { BENEFITS_BY_SLUG } from "@/config/draft-content";
import { PRODUCT_SOLO_IMAGES } from "@/config/product-images";
import { peso } from "@/lib/format";
import type { Product, Variant } from "@/types/catalog";

export function ProductCard({
  product,
  variants = [],
}: {
  product: Product;
  variants?: Variant[];
}) {
  const entry =
    variants.find((v) => v.qty === 1) ?? variants[0] ?? null;
  const benefits = BENEFITS_BY_SLUG[product.slug] ?? [];
  const override = PRODUCT_SOLO_IMAGES[product.slug];
  const image = override ?? product.gallery?.[0];

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-bg)] p-5 transition-all duration-[180ms] md:p-6 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[color:var(--ib-gold)] [@media(hover:hover)]:hover:shadow-[0_0_24px_rgba(255,193,7,0.15)] motion-reduce:transition-none">
      {image ? (
        <div className="relative aspect-square w-full overflow-hidden rounded-[var(--ib-radius)] bg-[color:var(--ib-surface-2)]">
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            className={`absolute inset-0 h-full w-full ${override ? "object-contain" : "object-cover"}`}
          />
        </div>
      ) : (
        <ImagePlaceholder label={`[${product.name} — larawan]`} aspect="square" />
      )}
      <h3 className="mt-4 text-[20px] font-black uppercase text-[color:var(--ib-text)] md:text-[24px]">
        {product.name}
      </h3>
      {product.subtitle && (
        <p className="mt-1 text-[13px] font-semibold uppercase tracking-[0.06em] text-[color:var(--ib-gold)]">
          {product.subtitle}
        </p>
      )}
      {product.size && (
        <span className="mt-2 inline-block w-fit rounded-full bg-[color:var(--ib-surface-2)] px-3 py-1 text-[12px] text-[color:var(--ib-muted)]">
          {product.size}
        </span>
      )}
      <ul className="mt-4 space-y-2">
        {benefits.slice(0, 3).map((b) => (
          <li key={b} className="flex items-start gap-2">
            <Check size={16} className="mt-1 shrink-0 text-[color:var(--ib-success)]" aria-hidden />
            <span className="text-[15px] text-[color:var(--ib-text)]">{b}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-4">
        {entry && entry.price != null ? (
          <div className="flex items-center">
            <span className="text-[28px] font-black text-[color:var(--ib-gold)]">{peso(entry.price)}</span>
            {entry.is_draft && <DraftBadge />}
          </div>
        ) : (
          <div className="flex items-center">
            <span className="text-[16px] text-[color:var(--ib-muted)]">Presyo: Malapit nang ilabas</span>
            <DraftBadge />
          </div>
        )}
        <Link to="/products" search={{ product: product.slug }} hash="buy-box" className="mt-4 block">
          <CTAButton variant="primary" size="lg" fullWidth>
            I-ORDER (COD)
          </CTAButton>
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
