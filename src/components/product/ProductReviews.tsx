import { Link } from "@tanstack/react-router";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Skeleton } from "@/components/catalog/CatalogStates";
import { useTestimonials } from "@/hooks/useTestimonials";
import { ReviewCard } from "@/components/product-reviews/ReviewCard";

export function ProductReviews({ slug, productId }: { slug: string; productId?: string }) {
  const { testimonials, loading, error } = useTestimonials(productId ?? null);

  if (error) return null;

  if (loading) {
    return (
      <div className="w-full bg-[color:var(--ib-bg)]">
        <Section className="[padding-top:2rem] md:[padding-top:2.5rem]">
          <SectionHeading eyebrow="MULA SA MGA CUSTOMER" title="Mga Review" align="left" />
          <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
            <Skeleton className="h-[160px] w-full" />
            <Skeleton className="h-[160px] w-full" />
          </div>
          <div className="mt-5 flex justify-center">
            <Skeleton className="h-12 w-full rounded-[var(--ib-radius)] md:w-[280px]" />
          </div>
        </Section>
      </div>
    );
  }

  if (testimonials.length === 0) return null;

  const visibleReviews = testimonials.slice(0, 2);

  return (
    <div className="w-full bg-[color:var(--ib-bg)]">
      <Section className="[padding-top:2rem] md:[padding-top:2.5rem]">
        <SectionHeading eyebrow="MULA SA MGA CUSTOMER" title="Mga Review" align="left" />
        <p className="mt-3 text-[14px] text-[color:var(--ib-muted)]">
          {testimonials.length} review
        </p>

        <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
          {visibleReviews.map((t) => (
            <ReviewCard key={t.id} t={t} imageSize="sm" />
          ))}
        </div>

        <div className="mt-5 flex justify-center">
          <Link
            to="/product/$slug/reviews"
            params={{ slug }}
            preload="intent"
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[var(--ib-radius)] border border-[color:var(--ib-gold)] bg-transparent px-5 text-[14px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--ib-gold)] transition-colors hover:bg-[rgba(255,193,7,0.08)] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--ib-gold)] md:w-auto md:min-w-[280px]"
          >
            TINGNAN LAHAT ({testimonials.length})
          </Link>
        </div>
      </Section>
    </div>
  );
}

export default ProductReviews;
