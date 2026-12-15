import { HOW_TO_ORDER_STEPS } from "@/components/shared/HowToOrderSteps";

/** How COD ordering works, as one compact row. */
export function ShopAssurance() {
  return (
    <div className="ib-sec ib-bg-a w-full">
      <section className="mx-auto max-w-[1200px] px-5 py-10 md:px-8 md:py-12">
        <p className="text-center text-[12px] font-extrabold uppercase tracking-[0.16em] text-[color:var(--ib-gold)]">
          Paano mag-order · Tatlong hakbang lang
        </p>
        <ol className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-5">
          {HOW_TO_ORDER_STEPS.map((s) => (
            <li key={s.n} className="flex items-start gap-3.5 rounded-[16px] border border-white/10 bg-black/30 p-4">
              <span
                aria-hidden
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[color:var(--ib-gold)] text-[15px] font-black text-black"
              >
                {s.n}
              </span>
              <div>
                <h3 className="text-[15px] font-extrabold uppercase tracking-[0.03em] text-white">{s.title}</h3>
                <p className="mt-0.5 text-[14px] leading-[1.5] text-white/70">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

export default ShopAssurance;
