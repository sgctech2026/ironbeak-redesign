import { PhoneCall, Truck, Wallet, type LucideIcon } from "lucide-react";

const ROWS: { icon: LucideIcon; label: string; sub: string }[] = [
  { icon: Truck, label: "COD Nationwide", sub: "Padala sa buong Pilipinas." },
  { icon: Wallet, label: "Bayad Pagdating", sub: "Walang bayad online." },
  { icon: PhoneCall, label: "May Tawag Muna", sub: "Kokumpirmahin namin bago ipadala." },
];

export function CheckoutTrust() {
  return (
    <div className="mt-5 rounded-[16px] border border-[color:var(--ib-border)] bg-[rgba(255,255,255,0.03)] p-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
        {ROWS.map((r, i) => {
        const Icon = r.icon;
        return (
          <div
            key={r.label}
            className={`flex items-start gap-3 ${i > 0 ? "border-t border-[color:var(--ib-border)] pt-4 md:border-t-0 md:pt-0" : ""}`}
          >
            <span
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[rgba(255,193,7,0.35)] bg-[rgba(255,193,7,0.07)]"
              aria-hidden
            >
              <Icon size={18} className="text-[color:var(--ib-gold)]" />
            </span>
            <div className="min-w-0">
              <p className="text-[15px] font-bold text-[color:var(--ib-text)]">{r.label}</p>
              <p className="mt-0.5 text-[13px] text-[color:var(--ib-muted)]">{r.sub}</p>
            </div>
          </div>
        );
        })}
      </div>
    </div>
  );
}

export default CheckoutTrust;