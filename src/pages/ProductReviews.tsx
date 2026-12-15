import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Section } from "@/components/ui/Section";
import { CTAButton } from "@/components/ui/CTAButton";
import { LegalDisclaimer } from "@/components/LegalDisclaimer";
import { CatalogErrorCard, Skeleton } from "@/components/catalog/CatalogStates";
import { useCatalog } from "@/hooks/useCatalog";
import { useTestimonials } from "@/hooks/useTestimonials";
import { useOffer } from "@/context/OfferContext";
import { ReviewCard } from "@/components/product-reviews/ReviewCard";
import { ReviewFilters, type FilterOption } from "@/components/product-reviews/ReviewFilters";

import { CTA_IMAGE, CTA_IMAGE_ALT, CTA_IMAGE_FALLBACK } from "@/config/review-cta";

const PAGE = 8;

export function ProductReviewsPage({ slug }: { slug: string }) {
  const { loading: catalogLoading, error: catalogError, refetch: refetchCatalog, productBySlug } = useCatalog();
  const product = productBySlug(slug);
  const { testimonials, loading, error, refetch } = useTestimonials(product?.id ?? null);
  const { setOffer } = useOffer();
  const [filter, setFilter] = useState("all");
  const [shown, setShown] = useState(PAGE);

  useEffect(() => {
    setOffer(null);
  }, [setOffer]);

  useEffect(() => setShown(PAGE), [filter]);

  const variations = useMemo(() => {
    const map = new Map<string, number>();
    for (const t of testimonials) {
      if (t.variation) map.set(t.variation, (map.get(t.variation) ?? 0) + 1);
    }
    return [...map.entries()];
  }, [testimonials]);

  const withPhoto = testimonials.filter((t) => !!t.image_url).length;

  const options: FilterOption[] = [
    { key: "all", label: "Lahat", count: testimonials.length },
    ...(withPhoto > 0 ? [{ key: "photo", label: "May Litrato", count: withPhoto }] : []),
    ...variations.map(([v, c]) => ({ key: `v:${v}`, label: v, count: c })),
  ];

  const filtered = useMemo(() => {
    if (filter === "all") return testimonials;
    if (filter === "photo") return testimonials.filter((t) => !!t.image_url);
    return testimonials.filter((t) => `v:${t.variation}` === filter);
  }, [testimonials, filter]);

  const visible = filtered.slice(0, shown);

  if (catalogError) {
    return (
      <div className="mx-auto max-w-[720px] px-5 py-20 md:px-8">
        <CatalogErrorCard onRetry={refetchCatalog} />
      </div>
    );
  }

  if (!catalogLoading && !product) {
    return (
      <div className="mx-auto max-w-[720px] px-5 py-20 text-center md:px-8">
        <h1 className="text-[28px] font-black uppercase tracking-tight text-[color:var(--ib-text)] md:text-[40px]">
          Hindi Nahanap ang Produkto
        </h1>
        <p className="mt-4 text-[16px] text-[color:var(--ib-muted)]">Baka natanggal na o mali ang link.</p>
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

      {/* Header */}
      <div className="w-full bg-[color:var(--ib-bg)]">
        <div className="mx-auto max-w-[900px] px-5 py-6 md:px-8 md:py-10">
          <h1 className="text-[26px] font-black uppercase tracking-tight text-[color:var(--ib-text)] md:text-[38px]">
            Mga Review
          </h1>
          {product && (
            <p className="mt-1 text-[15px] text-[color:var(--ib-muted)]">Para sa {product.name}</p>
          )}
          <p className="mt-2 text-[14px] text-[color:var(--ib-muted)]">{testimonials.length} review</p>
        </div>
      </div>

      <div data-review-container className="relative">
        <div data-review-sticky-sentinel className="h-px w-full" aria-hidden />
        {/* Filters */}
        {loading ? (
          <div className="border-y border-[color:var(--ib-border)] bg-[#0D0D0D] py-4">
            <div className="mx-auto flex max-w-[900px] gap-[10px] px-5">
              <Skeleton className="h-[44px] w-[110px] rounded-full" />
              <Skeleton className="h-[44px] w-[130px] rounded-full" />
              <Skeleton className="h-[44px] w-[120px] rounded-full" />
            </div>
          </div>
        ) : !error && testimonials.length > 0 ? (
          <ReviewFilters options={options} active={filter} onChange={setFilter} />
        ) : null}

        {/* List */}
        <div className="mx-auto max-w-[900px] px-5 py-6">
          {loading ? (
            <div className="flex flex-col gap-4">
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-[160px] w-full" />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-surface)] p-6 text-center">
              <p className="text-[15px] text-[color:var(--ib-text)]">
                Hindi ma-load ang mga review. Subukang i-refresh.
              </p>
              <CTAButton variant="secondary" size="md" className="mt-4" onClick={refetch}>
                Subukan Ulit
              </CTAButton>
            </div>
          ) : testimonials.length === 0 ? (
            <p className="py-8 text-center text-[15px] text-[color:var(--ib-muted)]">Wala pang review.</p>
          ) : filtered.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-[15px] text-[color:var(--ib-muted)]">Walang review sa filter na ito.</p>
              <CTAButton variant="secondary" size="md" className="mt-4" onClick={() => setFilter("all")}>
                Ipakita Lahat
              </CTAButton>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-4">
                {visible.map((t) => (
                  <ReviewCard key={t.id} t={t} />
                ))}
              </div>
              {filtered.length > visible.length && (
                <div className="mt-6 flex justify-center">
                  <CTAButton variant="secondary" size="lg" onClick={() => setShown((s) => s + PAGE)}>
                    Marami Pang Review
                  </CTAButton>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="relative w-full bg-[linear-gradient(135deg,#B30D0D,#7A0E0E)] px-5 py-10 md:py-14">
        <div className="absolute inset-0 bg-black/25" aria-hidden />
        <div className="relative mx-auto flex max-w-[1040px] flex-col items-center gap-8 md:flex-row md:justify-center md:gap-12 motion-safe:animate-[ib-rise_.5s_ease-out_both]">
          <div className="w-full max-w-[340px] shrink-0 md:max-w-[420px]">
            <img
              src={CTA_IMAGE || CTA_IMAGE_FALLBACK}
              alt={CTA_IMAGE_ALT}
              loading="lazy"
              className="h-auto w-full rounded-[20px] object-contain drop-shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
            />
          </div>
          <div className="w-full max-w-[520px] text-center md:text-left">
            <h2 className="text-[24px] font-black uppercase leading-tight text-white md:text-[36px]">
              Handa Na Bang Subukan?
            </h2>
            <p className="mx-auto mt-3 max-w-[520px] text-[15px] font-normal leading-[1.6] text-[color:var(--ib-muted)] md:mx-0 md:text-[16px]">
              Sumali sa lumalaking komunidad ng mga sabungerong Pilipino na nagtitiwala sa kalidad ng
              aming produkto.
            </p>
            <Link to="/product/$slug" params={{ slug }} className="mt-[18px] block md:inline-block">
              <CTAButton
                size="lg"
                fullWidth
                className="bg-[color:var(--ib-gold)] text-[#0D0D0D] hover:bg-[color:var(--ib-gold)] md:w-auto"
              >
                Tingnan ang Produkto
              </CTAButton>
            </Link>
          </div>
        </div>
      </div>

      <Section className="[padding-top:1.5rem] [padding-bottom:1.75rem] text-center">
        <LegalDisclaimer />
      </Section>
    </div>
  );
}

export default ProductReviewsPage;
