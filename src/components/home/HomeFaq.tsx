import { Accordion } from "@/components/shared/Accordion";
import { FaqErrorCard, FaqSkeletonRows } from "@/components/faq/FaqStates";
import { toAccordionItems, useFaqs } from "@/hooks/useFaqs";
import { ContactTrigger } from "@/context/ContactContext";

/** The site's FAQ (the old /faq page redirects here): every confirmed answer. */
export function HomeFaq() {
  const { faqs, loading, error, refetch } = useFaqs();
  // Only confirmed answers are shown; drafts stay hidden until they are final.
  const items = toAccordionItems(faqs.filter((f) => !f.is_draft));

  if (!loading && !error && items.length === 0) return null;

  return (
    <div id="faq" className="ib-sec ib-bg-b relative w-full scroll-mt-[90px]">
      <section className="relative mx-auto max-w-[860px] px-5 py-14 md:px-8 md:py-20 lg:py-24">
        <p className="ib-eyebrow text-[11px] font-extrabold uppercase tracking-[0.1em] text-[color:var(--ib-gold)] md:text-[15px] md:tracking-[0.14em] lg:text-[18px]">
          Mga Madalas Itanong
        </p>
        <h2 className="mt-3 text-center text-[28px] font-black uppercase italic leading-[1.1] tracking-tight text-[color:var(--ib-text)] md:text-[38px] lg:text-[48px]">
          May duda ka pa? <span className="ib-text-gold pr-1">Sagot na namin.</span>
        </h2>

        <div className="mt-8 md:mt-10">
          {loading ? (
            <FaqSkeletonRows count={5} />
          ) : error ? (
            <FaqErrorCard onRetry={refetch} />
          ) : (
            <Accordion items={items} tone="onDark" defaultOpenIndex={0} className="ib-faq" />
          )}
        </div>

        <div className="mt-7 flex flex-col items-center gap-3 text-center md:mt-8">
          <p className="text-[14px] text-[#CFCBC6] md:text-[15px]">
            Wala rito ang tanong mo?{" "}
            <ContactTrigger className="inline-block py-2 font-bold text-[color:var(--ib-gold)] underline underline-offset-2">
              Magtanong sa amin
            </ContactTrigger>
          </p>
        </div>
      </section>
    </div>
  );
}

export default HomeFaq;
