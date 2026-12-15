import { useEffect } from "react";
import { LegalDisclaimer } from "@/components/LegalDisclaimer";
import { FinalCTA } from "@/components/home/FinalCTA";
import { FaqHeader } from "@/components/faq/FaqHeader";
import { FaqGroupSection } from "@/components/faq/FaqGroupSection";
import { FaqStillQuestions } from "@/components/faq/FaqStillQuestions";
import { FaqErrorCard, FaqSkeletonRows, FaqEmpty } from "@/components/faq/FaqStates";
import { Section } from "@/components/ui/Section";
import { useFaqs, toAccordionItems } from "@/hooks/useFaqs";
import type { FaqCategoryMap } from "@/hooks/useFaqs";
import type { FaqGroup } from "@/config/draft-content";
import { useOffer } from "@/context/OfferContext";

const GROUP_META: { id: keyof FaqCategoryMap; title: string; icon: string }[] = [
  { id: "order", title: "ORDER AT PAGBABAYAD", icon: "ShoppingBag" },
  { id: "delivery", title: "PADALA AT DELIVERY", icon: "Truck" },
  { id: "product", title: "TUNGKOL SA PRODUKTO", icon: "Package" },
  { id: "usage", title: "PAGGAMIT", icon: "Droplets" },
];

export function FaqPage() {
  const { setOffer } = useOffer();
  const { faqs, loading, error, refetch, faqsByCategory } = useFaqs();

  useEffect(() => {
    setOffer(null);
  }, [setOffer]);

  const byCat = faqsByCategory();
  const groups: FaqGroup[] = GROUP_META.map((m) => ({
    id: m.id,
    title: m.title,
    icon: m.icon,
    items: toAccordionItems(byCat[m.id]),
  })).filter((g) => g.items.length > 0);

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs
      .filter((f) => !f.is_draft)
      .map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
  });

  return (
    <>
      <FaqHeader />

      {loading && (
        <div className="w-full bg-[color:var(--ib-bg)]">
          <Section>
            <div className="mx-auto max-w-[820px]">
              <FaqSkeletonRows count={6} />
            </div>
          </Section>
        </div>
      )}

      {!loading && error && (
        <div className="w-full bg-[color:var(--ib-bg)]">
          <Section>
            <FaqErrorCard onRetry={refetch} />
          </Section>
        </div>
      )}

      {!loading && !error && groups.length === 0 && (
        <div className="w-full bg-[color:var(--ib-bg)]">
          <Section>
            <FaqEmpty />
          </Section>
        </div>
      )}

      {!loading &&
        !error &&
        groups.map((g, i) => (
          <FaqGroupSection
            key={g.id}
            group={g}
            tone={i % 2 === 0 ? "onDark" : "onSurface"}
            defaultOpenIndex={i === 0 ? 0 : null}
          />
        ))}

      {!loading && !error && faqs.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      )}

      <FaqStillQuestions />
      <FinalCTA />
      <div className="w-full bg-[color:var(--ib-bg)] py-6">
        <div className="mx-auto flex max-w-[760px] justify-center px-5 md:px-8">
          <LegalDisclaimer className="text-center" />
        </div>
      </div>
    </>
  );
}

export default FaqPage;
