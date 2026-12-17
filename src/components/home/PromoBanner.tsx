import { Link } from "@tanstack/react-router";
import { ArrowRight, Gift, ShoppingCart } from "lucide-react";
import { FREE_GIFT } from "@/config/promo";
import { peso } from "@/lib/format";

/** Home promo: 3 bottles of Iron Beak Drops for ₱999 with a free Advantage. Hidden when the promo is off. */
export function PromoBanner() {
  if (!FREE_GIFT.active) return null;
  return (
    <div className="w-full bg-[color:var(--ib-bg)] px-5 py-10 md:px-8 md:py-14">
      <section className="mx-auto grid max-w-[1440px] items-center gap-6 overflow-hidden rounded-[24px] border border-[rgba(255,59,48,0.45)] bg-[linear-gradient(135deg,rgba(70,12,10,0.8)_0%,rgba(18,8,8,0.92)_100%)] p-4 shadow-[0_0_40px_rgba(255,40,24,0.18)] md:grid-cols-2 md:gap-10 md:p-8">
        <img
          src={FREE_GIFT.banner}
          alt="3 bote ng Iron Beak Drops sa ₱999 na may libreng Advantage by Iron Beak"
          loading="lazy"
          width={1080}
          height={1080}
          className="w-full rounded-[16px] md:max-w-[520px] md:justify-self-end"
        />
        <div className="text-center md:text-left">
          <p className="inline-flex items-center gap-2 rounded-full bg-[color:var(--ib-cta)] px-3 py-1 text-[12px] font-black uppercase tracking-[0.1em] text-white">
            <Gift size={14} aria-hidden /> Promo
          </p>
          <h2 className="mt-4 text-[28px] font-black uppercase leading-[1.05] text-white md:text-[38px] lg:text-[48px]">
            3 Iron Beak Drops + Libreng Advantage
          </h2>
          <p className="mx-auto mt-3 max-w-[520px] text-[15px] leading-[1.55] text-white/85 md:mx-0 md:text-[18px]">
            Kunin ang 3 bote ng Iron Beak Drops sa {peso(999)} at may kasamang libreng {FREE_GIFT.name} ({FREE_GIFT.size},{" "}
            {peso(FREE_GIFT.worth)} ang halaga).
          </p>
          <p className="mt-4 flex items-baseline justify-center gap-3 md:justify-start">
            <span className="ib-text-gold text-[40px] font-black leading-none md:text-[48px]">{peso(999)}</span>
            <span className="text-[14px] font-bold text-white/70">
              + <s>{peso(FREE_GIFT.worth)}</s> <span className="text-[color:var(--ib-success)]">LIBRE</span>
            </span>
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
            <Link
              to="/checkout"
              search={{ variant: "drops-3" }}
              className="ib-shimmer inline-flex min-h-[54px] w-full max-w-[340px] items-center justify-center gap-2 rounded-[var(--ib-radius)] bg-[color:var(--ib-cta)] px-6 text-[16px] font-black uppercase tracking-[0.04em] text-white shadow-[0_10px_30px_rgba(255,59,48,0.45)] transition-colors hover:bg-[color:var(--ib-cta-hover)] sm:w-auto"
            >
              <ShoppingCart size={19} strokeWidth={2.5} aria-hidden />
              Kunin ang promo
            </Link>
            <Link
              to="/products"
              search={{ product: "gamefowl-drops" }}
              className="inline-flex items-center gap-1.5 text-[15px] font-bold text-white underline underline-offset-4 hover:text-[color:var(--ib-gold)]"
            >
              Tingnan ang ibang pack <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
