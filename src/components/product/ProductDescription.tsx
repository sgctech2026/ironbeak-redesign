import { SectionHeading } from "@/components/ui/SectionHeading";
import { DraftBadge } from "@/components/DraftBadge";
import { Skeleton } from "@/components/catalog/CatalogStates";
import { CardSlideshow } from "@/components/shared/CardSlideshow";
import { slidesFor } from "@/config/card-slides";
import type { Product } from "@/types/catalog";

export function ProductDescription({
  product,
  loading = false,
}: {
  product: Product | null;
  loading?: boolean;
}) {
  const text = (product?.description ?? "").trim();
  const paragraphs = text.split(/\n{2,}|\n/).filter((p) => p.trim() !== "");

  return (
    <div className="w-full bg-[color:var(--ib-surface)]">
      <section className="mx-auto max-w-[1080px] px-5 py-14 md:px-8 md:py-20">
        <SectionHeading eyebrow="TUNGKOL SA PRODUKTO" title="Description" align="left" />
        <div className="mt-6 w-full">
          {loading ? (
            <div className="flex flex-col gap-3">
              <Skeleton className="h-[18px] w-full" />
              <Skeleton className="h-[18px] w-11/12" />
              <Skeleton className="h-[18px] w-3/4" />
            </div>
          ) : text === "" ? (
            <p className="text-[15px] text-[color:var(--ib-muted)]">
              Wala pang paglalarawan na nakalista.
              <DraftBadge />
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              {paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-[15px] leading-[1.7] text-[color:var(--ib-text)] md:text-[16px]"
                >
                  {p}
                </p>
              ))}
            </div>
          )}

          {product && (
            <div className="mt-8 md:mx-auto md:max-w-[720px]">
              <CardSlideshow
                images={slidesFor(product.slug, product.gallery?.[0] ?? null)}
                alt={`${product.name} — larawan`}
                fit="contain"
                intervalMs={3500}
              />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default ProductDescription;