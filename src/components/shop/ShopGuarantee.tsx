import { ShieldCheck } from "lucide-react";
import { GUARANTEE, SHOW_PROOF_PLACEHOLDERS } from "@/config/shop-proof";

/** The owner's guarantee. Hidden on the live site until GUARANTEE is filled in. */
export function ShopGuarantee() {
  if (!GUARANTEE && !SHOW_PROOF_PLACEHOLDERS) return null;
  const g = GUARANTEE;

  return (
    <div className="ib-sec ib-bg-a w-full px-5 py-12 md:px-8 md:py-16">
      <section className="ib-bg-red mx-auto flex max-w-[1000px] flex-col items-center gap-5 overflow-hidden rounded-[24px] border border-[rgba(255,193,7,0.3)] px-5 py-8 text-center shadow-[0_20px_60px_rgba(0,0,0,0.5)] md:flex-row md:gap-8 md:px-10 md:py-10 md:text-left">
        <span className="flex size-24 shrink-0 items-center justify-center rounded-full border-2 border-[color:var(--ib-gold)] bg-black/30 md:size-28">
          <ShieldCheck size={44} className="text-[color:var(--ib-gold)]" aria-hidden />
        </span>
        <div className={g ? "" : "rounded-[16px] border-2 border-dashed border-white/30 p-4"}>
          <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[color:var(--ib-gold)]">Aming pangako</p>
          <h2 className="mt-1 text-[24px] font-black uppercase leading-[1.1] text-white md:text-[32px]">
            {g ? g.title : "[Guarantee: hinihintay ang patakaran ng may-ari]"}
          </h2>
          <p className="mt-2 text-[15px] leading-[1.55] text-white/80 md:text-[16px]">
            {g
              ? g.text
              : "Halimbawa lang: Sira o mali ang dumating? Papalitan namin. Ilalabas lang ito kapag kinumpirma ng may-ari. Lumalabas lang ang kahong ito sa dev."}
          </p>
          {g?.steps && (
            <ol className="mt-3 space-y-1 text-[14px] text-white/75">
              {g.steps.map((s, i) => (
                <li key={s}>
                  {i + 1}. {s}
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>
    </div>
  );
}

export default ShopGuarantee;
