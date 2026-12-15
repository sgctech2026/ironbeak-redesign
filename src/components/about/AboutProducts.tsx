import { Link } from "@tanstack/react-router";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTAButton } from "@/components/ui/CTAButton";
import { ProductCard } from "@/components/shared/ProductCard";
import { Skeleton } from "@/components/catalog/CatalogStates";
import { useCatalog } from "@/hooks/useCatalog";

export function AboutProducts() {
  const { products, loading, error, variantsFor } = useCatalog();
  if (error) return null;
  if (!loading && products.length === 0) return null;

  return (
    <div className="w-full bg-[color:var(--ib-bg)]">
      <Section>
        <SectionHeading eyebrow="MGA PRODUKTO" title="Ang Inaalok Namin" />
        <div className="mx-auto mt-8 grid max-w-[900px] grid-cols-1 gap-4 md:mt-10 md:grid-cols-2 md:gap-6">
          {loading
            ? [0, 1].map((i) => <Skeleton key={i} className="h-[520px] w-full" />)
            : products.map((p) => (
                <ProductCard key={p.id} product={p} variants={variantsFor(p.id)} />
              ))}
        </div>
        <div className="mt-6 flex justify-center">
          <Link to="/products" preload="intent">
            <CTAButton variant="secondary" size="md">Tingnan Lahat ng Produkto</CTAButton>
          </Link>
        </div>
      </Section>
    </div>
  );
}

export default AboutProducts;
