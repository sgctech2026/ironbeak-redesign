import { FREE_GIFT } from "@/config/promo";
import { peso } from "@/lib/format";

/** "+ LIBRE: Advantage by Iron Beak 50 mL ~~₱599~~" row for order summaries. */
export function FreeGiftLine({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 rounded-[12px] border border-[rgba(255,59,48,0.45)] bg-[rgba(255,59,48,0.08)] p-2.5 ${className}`}>
      <img src={FREE_GIFT.thumb} alt="" loading="lazy" className="size-12 shrink-0 rounded-[8px] object-cover" />
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-black uppercase tracking-[0.08em] text-[color:var(--ib-cta)]">Libreng kasama</p>
        <p className="text-[14px] font-extrabold leading-tight text-[color:var(--ib-text,#fff)]">
          {FREE_GIFT.name} · {FREE_GIFT.size}
        </p>
      </div>
      <div className="shrink-0 text-right leading-tight">
        <s className="block text-[12px] text-white/45">{peso(FREE_GIFT.worth)}</s>
        <span className="text-[15px] font-black uppercase text-[color:var(--ib-success,#22c55e)]">Libre</span>
      </div>
    </div>
  );
}
