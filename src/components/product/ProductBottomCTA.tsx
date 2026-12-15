import { ArrowUp } from "lucide-react";

function scrollToBuyBlock() {
  const el = document.getElementById("buy-block");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!el) {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    return;
  }
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

export function ProductBottomCTA() {
  return (
    <div
      className="relative w-full"
      style={{ backgroundImage: "linear-gradient(135deg, #B30D0D 0%, #7A0E0E 100%)" }}
    >
      <div className="w-full" style={{ background: "rgba(0,0,0,0.25)" }}>
        <div className="mx-auto max-w-[640px] px-5 py-12 text-center md:px-8 md:py-16">
          <h2 className="text-[26px] font-black uppercase text-white md:text-[38px]">
            Handa Na Bang Mag-Order?
          </h2>
          <p className="mt-2.5 text-[15px] md:text-[17px]" style={{ color: "rgba(255,255,255,0.85)" }}>
            Piliin ang dami sa taas, tapos i-order — bayad pagdating.
          </p>
          <button
            type="button"
            onClick={scrollToBuyBlock}
            className="mt-6 inline-flex min-h-[56px] w-full items-center justify-center rounded-[var(--ib-radius)] bg-[color:var(--ib-gold)] px-6 text-[15px] font-extrabold uppercase tracking-[0.06em] text-[#0D0D0D] transition-colors duration-150 hover:bg-[#FFD54F] md:w-auto"
          >
            I-Order Na (COD)
          </button>
          <div className="mt-4">
            <button
              type="button"
              onClick={scrollToBuyBlock}
              className="mx-auto inline-flex min-h-[44px] items-center justify-center gap-2 px-3 text-[14px]"
              style={{ color: "rgba(255,255,255,0.85)" }}
            >
              <ArrowUp size={16} />
              Balik sa taas
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductBottomCTA;