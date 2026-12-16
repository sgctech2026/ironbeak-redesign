import { Baby, Lock, Snowflake, Sun, type LucideIcon } from "lucide-react";
import { STORAGE_GUIDE } from "@/config/usage-guides";

const ICONS: Record<string, LucideIcon> = { Snowflake, Sun, Lock, Baby };

/**
 * Storage rules for every product: glowing photo on the left, four glass
 * cards (gold icon tile, divider, uppercase title) in a 2×2 grid on the right.
 */
export function StorageWarnings() {
  return (
    <div className="ib-sec ib-bg-red w-full">
      <section className="mx-auto max-w-[1360px] px-5 py-12 md:px-8 md:py-16 lg:py-20">
        <div className="text-center">
          <p className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--ib-gold)] md:gap-5 md:text-[15px] lg:text-[18px]">
            <span aria-hidden className="h-[2px] w-8 bg-[color:var(--ib-gold)] md:w-16" />
            Para sa Lahat ng Produkto
            <span aria-hidden className="h-[2px] w-8 bg-[color:var(--ib-gold)] md:w-16" />
          </p>
          <h2 className="mt-3 text-[28px] font-black uppercase italic leading-[1.1] tracking-tight text-white md:text-[38px] lg:text-[48px]">
            Imbak at <span className="ib-text-gold pr-1">Pag-iingat</span>
          </h2>
        </div>

        <div className="mt-8 grid gap-4 md:mt-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,2.1fr)] lg:gap-6">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] border-2 border-[rgba(255,140,40,0.75)] bg-[#1a120d] shadow-[0_0_28px_rgba(255,110,30,0.35)] lg:aspect-auto lg:min-h-[100%]">
            <img
              src="/images/howtouse/imbak-bote-estante.webp"
              alt="Power On at Iron Beak Drops na nakatayo sa tuyong kahoy na estante"
              width={1200}
              height={900}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[30%_40%] transition-transform duration-700 ease-out hover:scale-[1.03]"
            />
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-fr lg:gap-6">
            {STORAGE_GUIDE.map((r) => {
              const Icon = ICONS[r.icon] ?? Lock;
              return (
                <li
                  key={r.title}
                  className="flex items-center gap-4 rounded-[20px] border border-[rgba(255,120,40,0.45)] bg-[linear-gradient(160deg,rgba(60,10,8,0.75)_0%,rgba(20,6,6,0.85)_100%)] px-4 py-5 shadow-[inset_0_1px_0_rgba(255,160,80,0.25),0_10px_30px_rgba(0,0,0,0.35)] transition-colors hover:border-[rgba(255,193,7,0.7)] md:gap-5 md:px-6 md:py-7"
                >
                  <span
                    aria-hidden
                    className="flex size-14 shrink-0 items-center justify-center rounded-[16px] bg-gradient-to-b from-[#ffd84a] to-[#f5a300] shadow-[0_0_18px_rgba(255,190,40,0.35)] md:size-[72px] md:rounded-[18px]"
                  >
                    <Icon size={30} strokeWidth={2.1} className="text-black md:size-9" />
                  </span>
                  <span aria-hidden className="w-px self-stretch bg-[rgba(255,150,60,0.55)]" />
                  <span className="min-w-0">
                    <span className="block text-[17px] font-black uppercase leading-[1.15] text-white md:text-[21px]">{r.title}</span>
                    <span className="mt-1.5 block text-[14px] leading-[1.45] text-white/85 md:text-[16px]">{r.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}

export default StorageWarnings;
