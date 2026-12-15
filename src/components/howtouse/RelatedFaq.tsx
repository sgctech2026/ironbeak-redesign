import { Link } from "@tanstack/react-router";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTAButton } from "@/components/ui/CTAButton";
import { Accordion } from "@/components/shared/Accordion";
import { FaqSkeletonRows } from "@/components/faq/FaqStates";
import { useFaqs, toAccordionItems } from "@/hooks/useFaqs";

export function RelatedFaq() {
  const { loading, error, faqsByCategory } = useFaqs();
  const items = toAccordionItems(faqsByCategory().usage);

  if (error) return null;
  if (!loading && items.length === 0) return null;

  return (
    <div className="w-full bg-[color:var(--ib-bg)]">
      <Section>
        <SectionHeading eyebrow="FAQ" title="Mga Kaugnay na Tanong" />
        <div className="mx-auto mt-8 max-w-[820px]">
          {loading ? (
            <FaqSkeletonRows count={3} />
          ) : (
            <Accordion items={items} tone="onDark" defaultOpenIndex={null} />
          )}
        </div>
        <div className="mt-6 flex justify-center">
          <Link to="/" hash="faq">
            <CTAButton variant="ghost" size="md">Lahat ng FAQ</CTAButton>
          </Link>
        </div>
      </Section>
    </div>
  );
}

export default RelatedFaq;
