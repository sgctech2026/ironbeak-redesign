import { Link } from "@tanstack/react-router";
import { Accordion } from "@/components/shared/Accordion";
import { useFaqs, toAccordionItems } from "@/hooks/useFaqs";

/** Product questions that come up while reading the guide, with a link to the full FAQ. */
export function UsageFaq() {
  const { faqs, loading, error } = useFaqs();
  const items = toAccordionItems(faqs.filter((f) => !f.is_draft && ["product", "usage"].includes((f.category ?? "").toLowerCase())));

  if (error || loading || items.length === 0) return null;

  return (
    <div className="ib-sec ib-bg-a w-full">
      <section className="mx-auto max-w-[820px] px-5 py-14 md:px-8 md:py-20">
        <p className="ib-eyebrow text-[11px] font-extrabold uppercase tracking-[0.1em] text-[color:var(--ib-gold)] md:text-[15px] md:tracking-[0.14em]">
          May Tanong Pa?
        </p>
        <h2 className="mt-3 text-center text-[28px] font-black uppercase leading-[1.1] text-white md:text-[42px]">Mga Tanong sa Paggamit</h2>
        <div className="mt-8">
          <Accordion items={items} tone="onDark" defaultOpenIndex={null} />
        </div>
        <p className="mt-6 text-center text-[14px] text-white/70 md:text-[15px]">
          May iba pang tanong?{" "}
          <Link to="/" hash="faq" className="font-bold text-[color:var(--ib-gold)] underline underline-offset-2">
            Tingnan lahat ng FAQ
          </Link>
        </p>
      </section>
    </div>
  );
}

export default UsageFaq;
