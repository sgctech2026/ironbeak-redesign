import { Link } from "@tanstack/react-router";
import { CTAButton } from "@/components/ui/CTAButton";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { DraftBadge } from "@/components/DraftBadge";
import type { Product, Variant } from "@/types/catalog";

type Props = {
  variant: Variant;
  product: Product;
  size?: "grid" | "compact";
  onSelect?: (variant: Variant) => void;
};

export function BundleCard({ variant: v, product, size = "grid", onSelect }: Props) {
  const perUnit =
    v.qty > 1 && v.price != null ? `₱${Math.round(v.price / v.qty)} kada bote` : null;
  const showCompare = v.compare_at != null && v.qty > 1 && v.price != null && v.compare_at > v.price;

  return (
    <div
      className={`relative flex h-full w-full flex-col rounded-[var(--ib-radius)] bg-[color:var(--ib-surface)] p-5 ${
        v.is_highlight
          ? "border-2 border-[color:var(--ib-gold)] shadow-[0_0_32px_rgba(255,193,7,0.18)] md:scale-[1.03]"
          : "border border-[color:var(--ib-border)]"
      } ${size === "compact" ? "p-4" : ""}`}
    >
      {v.is_highlight && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[color:var(--ib-gold)] px-3 py-1 text-[11px] font-black uppercase tracking-[0.08em] text-black">
          PINAKASULIT
        </span>
      )}
      <p className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-[color:var(--ib-gold)]">
        {product.name}
      </p>
      <h3 className="mt-1 text-[18px] font-black uppercase text-[color:var(--ib-text)]">{v.label}</h3>
      <div className="mt-3">
        {product.gallery?.[0] ? (
          <div className="mx-auto aspect-square max-h-[140px] overflow-hidden rounded-[var(--ib-radius)] bg-[color:var(--ib-surface-2)]">
            <img
              src={product.gallery[0]}
              alt={`${product.name} ${v.label}`}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </div>
        ) : (
          <ImagePlaceholder label={`[${product.name} ${v.label} — larawan]`} aspect="square" className="!max-h-[140px]" />
        )}
      </div>
      <div className="mt-4 flex flex-wrap items-baseline">
        {v.price != null ? (
          <>
            <span className="text-[30px] font-black text-[color:var(--ib-gold)]">₱{v.price}</span>
            {v.is_draft && <DraftBadge />}
            {showCompare && (
              <span className="ml-3 text-[16px] text-[color:var(--ib-muted)] line-through">
                ₱{v.compare_at}
              </span>
            )}
          </>
        ) : (
          <span className="flex items-center text-[16px] text-[color:var(--ib-muted)]">
            Presyo: Malapit nang ilabas
            <DraftBadge />
          </span>
        )}
      </div>
      {perUnit && <p className="mt-1 text-[13px] text-[color:var(--ib-muted)]">{perUnit}</p>}
      <div className="mt-auto pt-4">
        {onSelect ? (
          <CTAButton variant="primary" size="lg" fullWidth onClick={() => onSelect(v)}>
            PILIIN ITO
          </CTAButton>
        ) : (
          <Link
            to="/products"
            search={{ product: product.slug, variant: v.id }}
            hash="buy-box"
            className="block"
          >
            <CTAButton variant="primary" size="lg" fullWidth>
              PILIIN ITO
            </CTAButton>
          </Link>
        )}
      </div>
    </div>
  );
}

export default BundleCard;
