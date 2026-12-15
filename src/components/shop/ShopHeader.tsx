import { Globe, ShieldCheck, Truck, Wallet, type LucideIcon } from "lucide-react";
import { TRUST_BADGES } from "@/config/draft-content";

const ICONS: Record<string, LucideIcon> = {
  truck: Truck,
  wallet: Wallet,
  globe: Globe,
  shield: ShieldCheck,
};

export function ShopHeader() {
  return (
    <div
      className="w-full bg-[color:var(--ib-bg)]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(179,13,13,0.28), transparent 70%)",
      }}
    >
      <div className="mx-auto max-w-[900px] px-5 pb-4 pt-7 text-center md:px-8 md:pb-6 md:pt-9">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[color:var(--ib-gold)] md:text-[13px]">
          MGA PRODUKTO
        </p>
        <h1 className="mt-2 text-[26px] font-black uppercase leading-[1.08] tracking-tight text-[color:var(--ib-text)] md:text-[38px]">
          PILIIN ANG BAGAY SA ALAGA MO
        </h1>
        <p className="mx-auto mt-2 max-w-[520px] text-[15px] leading-[1.5] text-[color:var(--ib-muted)] md:text-[16px]">
          Lahat Cash on Delivery. Bayad ka lang pagdating ng padala.
        </p>

        <ul className="mx-auto mt-4 grid max-w-[340px] grid-cols-2 gap-2 md:flex md:max-w-none md:flex-nowrap md:justify-center md:gap-2.5">
          {TRUST_BADGES.map((b) => {
            const Icon = ICONS[b.icon] ?? ShieldCheck;
            return (
              <li
                key={b.label}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[rgba(255,193,7,0.22)] bg-[rgba(255,193,7,0.06)] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.04em] text-[color:var(--ib-text)] md:px-3.5 md:text-[12px]"
              >
                <Icon size={14} className="shrink-0 text-[color:var(--ib-gold)]" aria-hidden />
                <span className="whitespace-nowrap">{b.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default ShopHeader;
