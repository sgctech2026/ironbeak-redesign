import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { useCatalog } from "@/hooks/useCatalog";
import type { Product, Variant } from "@/types/catalog";

function cheapest(variants: Variant[]): Variant | null {
  const single = variants.find((v) => v.qty === 1);
  if (single) return single;
  const priced = variants.filter((v) => v.price != null);
  if (priced.length === 0) return variants[0] ?? null;
  return priced.reduce((a, b) => ((a.price ?? 0) <= (b.price ?? 0) ? a : b));
}

function CompactCard({ product, variants }: { product: Product; variants: Variant[] }) {
  const v = cheapest(variants);
  const cover = product.gallery?.[0] ?? null;
  return (
    <Link
      to="/product/$slug"
      params={{ slug: product.slug }}
      aria-label={`Tingnan ang ${product.name}`}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[14px] border border-[color:var(--ib-border)] bg-[color:var(--ib-bg)] p-2.5 transition-all duration-[200ms] hover:-translate-y-0.5 hover:border-[color:var(--ib-gold)] hover:shadow-[0_0_15px_rgba(255,193,7,0.1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--ib-gold)] motion-reduce:transition-none motion-reduce:hover:transform-none motion-reduce:active:scale-100"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-[10px] bg-[color:var(--ib-surface-2)]">
        {cover ? (
          <img
            src={cover}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
          />
        ) : (
          <ImagePlaceholder label={product.name} aspect="square" className="rounded-none border-0" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-1 pt-2">
        <h4 className="line-clamp-2 min-h-[2.4em] text-[13px] font-bold uppercase leading-[1.2] text-[color:var(--ib-text)] md:text-[14px]">
          {product.name}
        </h4>
        <div className="mt-auto pt-1">
          <p className="text-[14px] font-extrabold text-[color:var(--ib-gold)]">
            {v && v.price != null ? (
              <>Mula sa ₱{v.price.toLocaleString("en-PH")}</>
            ) : (
              <span className="text-[12px] font-semibold text-[color:var(--ib-muted)]">Presyo: Malapit nang ilabas</span>
            )}
          </p>
          <div className="mt-2 flex w-full items-center justify-between rounded-full bg-[#FF4500] px-3 py-1.5 text-[11px] font-black tracking-wider text-white shadow-[0_2px_8px_rgba(255,69,0,0.3)] transition-all duration-200 group-hover:bg-[#E63E00] md:text-[12px]">
            <span>TINGNAN</span>
            <ChevronRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </div>
        </div>
      </div>
    </Link>
  );
}

function CardSkeleton() {
  return (
    <div className="h-[220px] w-full animate-pulse rounded-[14px] border border-[color:var(--ib-border)] bg-[color:var(--ib-bg)] motion-reduce:animate-none" />
  );
}

export function ProductSameShop({ currentSlug }: { currentSlug: string }) {
  const { products, variantsFor, loading, error } = useCatalog();
  const others = products.filter((p) => p.slug !== currentSlug);

  if (error) return null;
  if (!loading && others.length === 0) return null;

  const mdCols = others.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2";
  // Constrain width on desktop for 2 items but align them left
  const containerClass = others.length === 2 ? "md:max-w-[580px] md:mr-auto" : "";

  return (
    <div className="w-full bg-[color:var(--ib-surface)]">
      <Section>
        <SectionHeading eyebrow="MULA SA IISANG SHOP" title="Iba Pang Produkto" align="left" />
        <div className={`mt-6 grid grid-cols-2 gap-3 md:gap-5 ${mdCols} ${containerClass}`}>
          {loading ? (
            <>
              <CardSkeleton />
              <CardSkeleton />
            </>
          ) : (
            others.map((p) => (
              <CompactCard key={p.id} product={p} variants={variantsFor(p.id)} />
            ))
          )}
        </div>
      </Section>
    </div>
  );
}

export default ProductSameShop;