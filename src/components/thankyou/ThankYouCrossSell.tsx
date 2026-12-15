import { Link } from "@tanstack/react-router";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTAButton } from "@/components/ui/CTAButton";
import { ProductCard } from "@/components/shared/ProductCard";
import { useCatalog } from "@/hooks/useCatalog";
import type { OrderPayload } from "@/lib/order";

export function ThankYouCrossSell({ payload }: { payload: OrderPayload }) {
  const { products, variants, variantsFor } = useCatalog();
  const orderedId = payload.order.id;
  const orderedProductId =
    products.find((p) => p.id === orderedId)?.id ??
    variants.find((v) => v.id === orderedId)?.product_id ??
    null;
  const ordered = products.find((p) => p.id === orderedProductId) ?? null;
  // The combo already contains both formulas, so there is nothing else to suggest.
  const other =
    ordered?.slug === "combo"
      ? null
      : (products.find((p) => p.id !== orderedProductId && p.slug !== "combo") ??
        products.find((p) => p.id !== orderedProductId) ??
        null);
  const showOther = products.length >= 2 && !!other;

  return (
    <section className="mt-8">
      {showOther && other && (
        <>
          <div className="[&_h2]:!text-[22px] md:[&_h2]:!text-[28px]">
            <SectionHeading eyebrow="BAKA GUSTO MO RIN" title="Iba Pang Produkto" />
          </div>
          <div className="mx-auto mt-6 max-w-[420px]">
            <ProductCard product={other} variants={variantsFor(other.id)} />
          </div>
        </>
      )}
      <div className="mt-5 flex justify-center">
        <Link to="/">
          <CTAButton variant="ghost" size="md">Balik sa Home</CTAButton>
        </Link>
      </div>
    </section>
  );
}

export default ThankYouCrossSell;
