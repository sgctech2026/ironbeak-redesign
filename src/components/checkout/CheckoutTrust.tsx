import { PhoneCall } from "lucide-react";

/** Checkout note: we call to confirm before shipping. */
export function CheckoutTrust() {
  return (
    <div className="mt-5 flex items-start gap-3 rounded-[16px] border border-[color:var(--ib-border)] bg-[rgba(255,255,255,0.03)] p-4 md:p-5">
      <span
        className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[rgba(255,193,7,0.35)] bg-[rgba(255,193,7,0.07)]"
        aria-hidden
      >
        <PhoneCall size={18} className="text-[color:var(--ib-gold)]" />
      </span>
      <div className="min-w-0">
        <p className="text-[15px] font-bold text-[color:var(--ib-text)]">Tatawagan ka muna namin</p>
        <p className="mt-0.5 text-[13px] leading-[1.5] text-[color:var(--ib-muted)]">
          Kokumpirmahin namin ang order at address mo bago ipadala. Pakisagot ang tawag para tuloy ang padala.
        </p>
      </div>
    </div>
  );
}

export default CheckoutTrust;
