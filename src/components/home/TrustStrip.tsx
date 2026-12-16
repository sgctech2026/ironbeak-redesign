import { PhoneCall, Wallet } from "lucide-react";

/** Thin proof band right under the hero: the two COD fears (the rating sits above the hero heading). */
export function TrustStrip() {
  return (
    <div className="relative w-full border-y border-[rgba(255,255,255,0.08)] bg-[#0e0d0d]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 items-center gap-y-4 px-5 py-5 md:flex md:justify-center md:gap-0 md:py-6">
        <div className="flex items-center justify-center gap-2.5 md:px-10">
          <PhoneCall size={20} strokeWidth={2.25} className="shrink-0 text-[color:var(--ib-cta)]" aria-hidden />
          <span className="text-[13px] font-semibold leading-[1.25] text-white md:text-[15px]">
            Tatawagan ka muna
            <span className="block text-[12px] font-medium text-[#CFCBC6] md:inline md:text-[15px]"> bago ipadala</span>
          </span>
        </div>

        <span aria-hidden className="hidden h-8 w-px bg-[rgba(255,255,255,0.18)] md:block" />

        <div className="flex items-center justify-center gap-2.5 md:px-10">
          <Wallet size={20} strokeWidth={2.25} className="shrink-0 text-[color:var(--ib-cta)]" aria-hidden />
          <span className="text-[13px] font-semibold leading-[1.25] text-white md:text-[15px]">
            Bayad pagdating<span className="hidden md:inline">,</span>
            <span className="block text-[12px] font-medium text-[#CFCBC6] md:inline md:text-[15px]"> walang online payment</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default TrustStrip;
