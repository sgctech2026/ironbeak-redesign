import { FREE_GIFT } from "@/config/promo";
import { peso } from "@/lib/format";

/** What the promo is worth: 3 Drops + Advantage = total, now ₱999 (savings). */
export function promoMath() {
  const drops = FREE_GIFT.unitPrice * FREE_GIFT.qty;
  const total = drops + FREE_GIFT.worth;
  return { drops, total, save: total - FREE_GIFT.price };
}

export function PromoMath({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const { drops, total, save } = promoMath();
  const row = "flex items-baseline justify-between gap-3";
  return (
    <div className={`rounded-[14px] border border-white/12 bg-black/35 text-left ${compact ? "px-3.5 py-2.5 text-[13px]" : "px-4 py-3 text-[14px] md:text-[15px]"} ${className}`}>
      <p className={row}>
        <span className="text-white/80">{FREE_GIFT.qty} Iron Beak Drops</span>
        <span className="font-bold text-white">{peso(drops)}</span>
      </p>
      <p className={`${row} mt-1`}>
        <span className="text-white/80">+ {FREE_GIFT.name}</span>
        <span className="font-bold text-white">{peso(FREE_GIFT.worth)}</span>
      </p>
      <p className={`${row} mt-1.5 border-t border-white/12 pt-1.5`}>
        <span className="text-white/70">Kabuuang halaga</span>
        <s className="font-bold text-white/55">{peso(total)}</s>
      </p>
      <p className={`${row} mt-1`}>
        <span className="font-extrabold uppercase text-white">Promo price</span>
        <span className={`ib-text-gold font-black leading-none ${compact ? "text-[24px]" : "text-[28px] md:text-[32px]"}`}>{peso(FREE_GIFT.price)}</span>
      </p>
      <p className="mt-1.5 text-right text-[12px] font-extrabold uppercase tracking-[0.04em] text-[color:var(--ib-success)] md:text-[13px]">
        Tipid ka ng {peso(save)}
      </p>
    </div>
  );
}
