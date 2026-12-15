import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/shared/Accordion";
import { FaqErrorCard, FaqSkeletonRows, FaqEmpty } from "@/components/faq/FaqStates";
import { useFaqs, toAccordionItems } from "@/hooks/useFaqs";
import { ContactTrigger } from "@/context/ContactContext";

export function ProductFAQ() {
  const { loading, error, refetch, faqsByCategory } = useFaqs();
  const byCat = faqsByCategory();
  const items = toAccordionItems([...byCat.order, ...byCat.product].slice(0, 5));

  return (
    <div className="w-full bg-[color:var(--ib-surface)]">
      <Section className="pb-5 md:pb-6">
        <SectionHeading eyebrow="FAQ" title="MGA TANONG AT SAGOT" />
        <div className="mx-auto mt-8 max-w-[760px] md:mt-10">
          {loading ? (
            <FaqSkeletonRows count={4} />
          ) : error ? (
            <FaqErrorCard onRetry={refetch} />
          ) : items.length === 0 ? (
            <FaqEmpty />
          ) : (
            <Accordion items={items} tone="onSurface" defaultOpenIndex={0} />
          )}
          <p className="mt-6 text-center text-[15px] text-[color:var(--ib-muted)]">
            May iba pang tanong?{" "}
            <ContactTrigger className="font-bold text-[color:var(--ib-gold)] underline">
              Magtanong sa amin
            </ContactTrigger>
          </p>
        </div>
      </Section>
    </div>
  );
}

export default ProductFAQ;
