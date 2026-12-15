import { Baby, Lock, Snowflake, Sun, type LucideIcon } from "lucide-react";
import { STORAGE_GUIDE } from "@/config/usage-guides";

const ICONS: Record<string, LucideIcon> = { Snowflake, Sun, Lock, Baby };

/**
 * Storage rules for every product: photo on the left (40%), four compact
 * cards in a 2×2 grid on the right, on the same deep red as the home page.
 */
export function StorageWarnings() {
  return (
    <div className="ib-sec ib-bg-red w-full">
      <section className="mx-auto max-w-[1280px] px-5 py-9 md:px-8 md:py-9">
        <div className="text-center">
          <p className="ib-eyebrow text-[11px] font-extrabold uppercase tracking-[0.1em] text-[color:var(--ib-gold)] md:text-[13px] md:tracking-[0.16em]">
            Para sa Lahat ng Produkto
          </p>
          <h2 className="mt-2 text-[26px] font-black uppercase leading-[1.1] text-white md:text-[36px]">Imbak at Pag-iingat</h2>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-[1fr_2fr] md:gap-5">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] border border-white/15 bg-[#1a120d]">
            <img
              src="/images/howtouse/imbak-bote-estante.webp"
              alt="Power On at Iron Beak Drops na nakatayo sa tuyong kahoy na estante"
              width={1200}
              height={900}
              className="absolute inset-0 h-full w-full object-cover object-[30%_40%] transition-transform duration-700 ease-out hover:scale-[1.03]"
            />
          </div>

          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:grid-rows-2 md:gap-4">
            {STORAGE_GUIDE.map((r) => {
              const Icon = ICONS[r.icon] ?? Lock;
              return (
                <li key={r.title} className="flex items-center gap-4 rounded-[16px] border border-white/15 bg-black/35 px-4 py-4 backdrop-blur-[2px] transition-colors hover:border-[rgba(255,193,7,0.5)] md:px-5">
                  <span
                    aria-hidden
                    className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-gradient-to-b from-[#ffe070] to-[#e5a200]"
                  >
                    <Icon size={21} strokeWidth={2.25} className="text-black" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[16px] font-extrabold leading-[1.25] text-white md:text-[17px]">{r.title}</span>
                    <span className="mt-1 block text-[14px] leading-[1.45] text-white/80">{r.text}</span>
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
