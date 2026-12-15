import { Link } from "@tanstack/react-router";
import { Accordion } from "@/components/shared/Accordion";
import { ContactTrigger } from "@/context/ContactContext";
import { useFaqs, toAccordionItems } from "@/hooks/useFaqs";

const ORDER = ["order", "delivery", "product", "usage"];

/** The few questions buyers ask before ordering; the rest live on the home FAQ. */
export function ShopFaq() {
  const { faqs, loading, error } = useFaqs();
  const rows = faqs
    .filter((f) => !f.is_draft && ORDER.includes((f.category ?? "").toLowerCase()))
    .sort((a, b) => ORDER.indexOf((a.category ?? "").toLowerCase()) - ORDER.indexOf((b.category ?? "").toLowerCase()))
    .slice(0, 8);

  if (error || loading || rows.length === 0) return null;

  return (
    <div className="ib-sec ib-bg-a w-full">
      <section className="mx-auto max-w-[820px] px-5 py-12 md:px-8 md:py-16">
        <p className="text-center text-[12px] font-extrabold uppercase tracking-[0.14em] text-[color:var(--ib-gold)]">Mga madalas itanong</p>
        <h2 className="mt-2 text-center text-[26px] font-black uppercase leading-[1.1] text-white md:text-[34px]">May duda ka pa? Sagot na namin.</h2>
        <div className="mt-7">
          <Accordion items={toAccordionItems(rows)} tone="onDark" defaultOpenIndex={null} />
        </div>
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-[14px] text-white/70 md:text-[15px]">
          <Link to="/" hash="faq" className="font-bold text-[color:var(--ib-gold)] underline underline-offset-2">
            Tingnan lahat ng FAQ
          </Link>
          <span aria-hidden>·</span>
          <ContactTrigger className="font-bold text-white underline underline-offset-2 hover:text-[color:var(--ib-gold)]">Magtanong sa amin</ContactTrigger>
        </p>
      </section>
    </div>
  );
}

export default ShopFaq;
