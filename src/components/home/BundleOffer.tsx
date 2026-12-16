import { useState } from "react";
import { Truck } from "lucide-react";
import { BundleConfigurator } from "@/components/home/BundleConfigurator";
import { PRODUKTO_IMAGES } from "@/components/home/ProductPicker";
import { CatalogErrorCard, Skeleton } from "@/components/catalog/CatalogStates";
import { useCatalog } from "@/hooks/useCatalog";
import { TIPID_BUNDLES } from "@/config/tipid-bundles";

/** Multi-bottle deals. One product at a time, picked with tabs, to keep the home page short. */
export function BundleOffer() {
  const { products, loading, error, refetch, variantsFor, productBySlug } = useCatalog();
  const [slug, setSlug] = useState(TIPID_BUNDLES[0]!.slug);
  const bundle = TIPID_BUNDLES.find((b) => b.slug === slug) ?? TIPID_BUNDLES[0]!;
  const product = productBySlug(bundle.slug);

  return (
    <div id="tipid-bundle" className="ib-sec ib-bg-a relative w-full scroll-mt-[90px] [overflow-x:clip]">
      <section className="relative mx-auto max-w-[1160px] px-5 py-14 md:px-8 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="ib-eyebrow text-[11px] font-extrabold uppercase tracking-[0.1em] text-[color:var(--ib-gold)] md:text-[15px] md:tracking-[0.14em] lg:text-[18px]">
            Tipid Bundle
          </p>
          <h2 className="mt-3 text-[28px] font-black uppercase leading-[1.1] tracking-tight text-[color:var(--ib-text)] md:text-[38px] lg:text-[48px]">
            Mas Maraming Bote, Mas Malaking Tipid
          </h2>
          <p className="mt-3 text-[15px] leading-[1.5] text-[#CFCBC6] md:text-[17px]">
            Piliin ang produkto, tapos ang dami na bagay sa programa mo.
          </p>
        </div>

        {/* Product tabs */}
        <div role="tablist" aria-label="Piliin ang bundle" className="mt-8 flex flex-wrap justify-center gap-2 md:mt-10 md:gap-3">
          {TIPID_BUNDLES.map((b) => {
            const on = b.slug === slug;
            return (
              <button
                key={b.slug}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setSlug(b.slug)}
                className={`min-h-[44px] rounded-full px-4 text-[13px] font-extrabold uppercase tracking-[0.03em] transition-colors duration-150 md:min-h-[48px] md:px-6 md:text-[14px] ${
                  on
                    ? "bg-[color:var(--ib-cta)] text-white"
                    : "border border-[rgba(255,255,255,0.2)] text-[#E4E1DC] hover:border-[color:var(--ib-cta)]"
                }`}
              >
                {b.slug === "combo" ? "Combo" : b.slug === "power-on" ? "Power On" : "Iron Beak Drops"}
              </button>
            );
          })}
        </div>

        <div className="ib-card mt-6 rounded-[20px] p-4 md:mt-8 md:p-8 lg:p-10">
          {loading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Skeleton className="aspect-square w-full max-w-[420px] rounded-[20px]" />
              <div className="space-y-3">
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-10 w-3/4" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-14 w-60" />
              </div>
            </div>
          ) : error && products.length === 0 ? (
            <CatalogErrorCard onRetry={refetch} />
          ) : (
            <BundleConfigurator
              key={bundle.slug}
              bundle={bundle}
              product={product}
              variants={product ? variantsFor(product.id) : []}
              image={PRODUKTO_IMAGES[bundle.slug] ?? null}
            />
          )}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-center">
          <Truck size={18} className="shrink-0 text-[color:var(--ib-gold)]" aria-hidden />
          <span className="text-[14px] text-[#CFCBC6] md:text-[15px]">
            Lahat ng bundle ay Cash on Delivery. Walang bayad online.
          </span>
        </div>
      </section>
    </div>
  );
}

export default BundleOffer;
