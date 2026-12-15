import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { CTAButton } from "@/components/ui/CTAButton";
import { useOffer } from "@/context/OfferContext";
import { useCatalog } from "@/hooks/useCatalog";
import { CatalogErrorCard, Skeleton } from "@/components/catalog/CatalogStates";
import { ProductHero } from "@/components/product/ProductHero";
import { ProductReviews } from "@/components/product/ProductReviews";
import { ProductFeaturedVideo } from "@/components/product/ProductFeaturedVideo";
import { ProductSameShop } from "@/components/product/ProductSameShop";
import { ProductFAQ } from "@/components/product/ProductFAQ";
import { ProductDescription } from "@/components/product/ProductDescription";
import { ProductBottomCTA } from "@/components/product/ProductBottomCTA";
import { trackPixel } from "@/lib/meta-pixel";

export function ProductPage({
  slug,
  initialVariantId,
}: {
  slug: string;
  initialVariantId?: string;
}) {
  const { loading, error, refetch, productBySlug, variantsFor } = useCatalog();
  const product = productBySlug(slug);
  const { setOffer } = useOffer();

  useEffect(() => {
    return () => setOffer(null);
  }, [setOffer]);

  const productId = product?.id;
  const productSlug = product?.slug;
  const viewPrice = productId
    ? (() => {
        const list = variantsFor(productId);
        const v = list.find((x) => x.is_highlight) ?? list[0];
        return v?.price ?? null;
      })()
    : null;

  useEffect(() => {
    if (!productSlug) return;
    trackPixel("ViewContent", {
      content_ids: [productSlug],
      content_type: "product",
      ...(viewPrice != null ? { value: viewPrice } : {}),
      currency: "PHP",
    });
  }, [productSlug, viewPrice]);

  if (error) {
    return (
      <div className="mx-auto max-w-[720px] px-5 py-20 md:px-8">
        <CatalogErrorCard onRetry={refetch} />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-[1200px] px-5 pt-6 pb-16 md:grid md:grid-cols-12 md:gap-10 md:px-8 md:pt-10">
        <Skeleton className="h-[360px] w-full md:col-span-6 md:h-[520px]" />
        <div className="mt-6 flex flex-col gap-4 md:col-span-6 md:mt-0">
          <Skeleton className="h-[44px] w-[220px]" />
          <Skeleton className="h-[36px] w-3/4" />
          <Skeleton className="h-[120px] w-full" />
          <Skeleton className="h-[72px] w-full" />
          <Skeleton className="h-[72px] w-full" />
          <Skeleton className="h-[56px] w-full" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-[720px] px-5 py-20 text-center md:px-8">
        <h1 className="text-[28px] font-black uppercase tracking-tight text-[color:var(--ib-text)] md:text-[40px]">
          Hindi Nahanap ang Produkto
        </h1>
        <p className="mt-4 text-[16px] text-[color:var(--ib-muted)]">
          Baka natanggal na o mali ang link.
        </p>
        <Link to="/products" className="mt-6 inline-block">
          <CTAButton variant="primary" size="lg">
            Balik sa Mga Produkto
          </CTAButton>
        </Link>
      </div>
    );
  }

  return (
    <div>
        <ProductHero
          product={product}
          variants={variantsFor(product.id)}
          initialVariantId={initialVariantId}
        />
        <ProductFeaturedVideo product={product} />
        <ProductDescription product={product} />
        <ProductReviews slug={product.slug} productId={product.id} />
        <ProductFAQ />
        <ProductSameShop currentSlug={product.slug} />
        <ProductBottomCTA />
      </div>
  );
}

export default ProductPage;
