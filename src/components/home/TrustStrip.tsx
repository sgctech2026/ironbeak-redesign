import { PhoneCall, Star, Wallet } from "lucide-react";
import { SHOPEE_RATING } from "@/components/home/Community";

/** Thin proof band right under the hero: rating first, then the two COD fears. */
export function TrustStrip() {
  return (
    <div className="relative w-full border-y border-[rgba(255,255,255,0.08)] bg-[#0e0d0d]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 items-center gap-y-4 px-5 py-5 md:flex md:justify-center md:gap-0 md:py-6">
        <a
          href="#mga-review"
          className="col-span-2 flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] md:gap-3 outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ib-gold)] md:px-10"
        >
          <span className="flex items-center gap-0.5" aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-[14px] text-[color:var(--ib-gold)] md:size-[18px]" fill="currentColor" strokeWidth={0} />
            ))}
          </span>
          <span className="text-[13px] text-white md:text-[16px]">
            <span className="text-[17px] font-black text-[color:var(--ib-gold)] md:text-[22px]">{SHOPEE_RATING}</span>
            <span className="font-semibold"> Overall Rating</span>
            <span className="mx-1 text-white/50 md:mx-1.5">·</span>
            <span className="font-semibold">7k+</span>
            <span className="text-[#CFCBC6]"> Ka-IBgan</span>
          </span>
        </a>

        <span aria-hidden className="hidden h-8 w-px bg-[rgba(255,255,255,0.18)] md:block" />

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
