import { Accordion } from "@/components/shared/Accordion";
import { ContactTrigger } from "@/context/ContactContext";
import { useFaqs, toAccordionItems } from "@/hooks/useFaqs";

const ORDER = ["order", "delivery", "product", "usage"];

/** Questions buyers ask before ordering: the first 7, then "Tingnan pa" for the rest. */
export function ShopFaq() {
  const { faqs, loading, error } = useFaqs();
  const rows = faqs
    .filter((f) => !f.is_draft && ORDER.includes((f.category ?? "").toLowerCase()))
    .sort((a, b) => ORDER.indexOf((a.category ?? "").toLowerCase()) - ORDER.indexOf((b.category ?? "").toLowerCase()));

  if (error || loading || rows.length === 0) return null;

  return (
    <div className="ib-sec ib-bg-a w-full">
      <section className="mx-auto max-w-[820px] px-5 py-12 md:px-8 md:py-16">
        <p className="text-center text-[12px] font-extrabold uppercase tracking-[0.14em] text-[color:var(--ib-gold)]">May tanong?</p>
        <h2 className="mt-2 text-center text-[26px] font-black uppercase leading-[1.1] text-white md:text-[34px]">Mga madalas itanong</h2>
        <div className="mt-7">
          <Accordion items={toAccordionItems(rows)} tone="onDark" defaultOpenIndex={null} initialCount={7} />
        </div>
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-[14px] text-white/70 md:text-[15px]">
          <ContactTrigger className="font-bold text-white underline underline-offset-2 hover:text-[color:var(--ib-gold)]">Magtanong sa amin</ContactTrigger>
        </p>
      </section>
    </div>
  );
}

export default ShopFaq;
