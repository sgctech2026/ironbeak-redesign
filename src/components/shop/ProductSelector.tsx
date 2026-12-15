import { PackageX } from "lucide-react";
import { CatalogErrorCard, Skeleton } from "@/components/catalog/CatalogStates";
import { ShopProductCard } from "@/components/shop/ShopProductCard";
import { useCatalog } from "@/hooks/useCatalog";

const GRID =
  "mx-auto grid max-w-[1080px] grid-cols-1 items-stretch gap-6 md:grid-cols-3 md:gap-6";

export function ProductSelector() {
  const { products, loading, error, refetch, variantsFor } = useCatalog();

  return (
    <div id="mga-produkto" className="w-full bg-[color:var(--ib-bg)]">
      <section className="mx-auto max-w-[1200px] px-4 pb-12 pt-5 md:px-8 md:pb-14 md:pt-4">
        {loading ? (
          <div className={GRID}>
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-[340px] w-full !rounded-[20px] md:h-[520px]" />
            ))}
          </div>
        ) : error ? (
          <CatalogErrorCard onRetry={refetch} />
        ) : products.length === 0 ? (
          <div className="mx-auto flex max-w-[560px] flex-col items-center rounded-[var(--ib-radius)] border border-dashed border-[color:var(--ib-border)] bg-[color:var(--ib-surface)] p-8 text-center">
            <PackageX size={32} className="text-[color:var(--ib-muted)]" aria-hidden />
            <p className="mt-3 text-[16px] text-[color:var(--ib-muted)]">
              Wala pang produktong nakalista.
            </p>
          </div>
        ) : (
          <div className={GRID}>
            {products.map((p, i) => (
              <ShopProductCard
                key={p.id}
                product={p}
                variants={variantsFor(p.id)}
                eager={i === 0}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default ProductSelector;
