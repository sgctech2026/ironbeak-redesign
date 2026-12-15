import { Link } from "@tanstack/react-router";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { CHECKOUT_COPY } from "@/config/draft-content";

export function CheckoutHeader() {
  return (
    <div>
      <nav
        aria-label="Breadcrumb"
        className="mb-4 hidden min-h-[44px] items-center gap-1.5 text-[13px] text-[color:var(--ib-muted)] md:flex"
      >
        <Link to="/" className="hover:text-[color:var(--ib-gold)]">
          Home
        </Link>
        <ChevronRight size={14} aria-hidden />
        <span className="font-bold text-[color:var(--ib-gold)]">Checkout</span>
      </nav>

      <h1 className="text-[26px] font-black uppercase tracking-tight text-[color:var(--ib-text)] md:text-[42px]">
        {CHECKOUT_COPY.headline}
      </h1>
      <p className="mt-2 max-w-[520px] text-[15px] text-[color:var(--ib-muted)] md:text-[17px]">
        {CHECKOUT_COPY.sub}
      </p>

      <div
        className="mt-3.5 flex items-start gap-2.5 rounded-[var(--ib-radius)] px-3.5 py-3 md:mt-[18px] md:px-4 md:py-3.5"
        style={{
          background: "rgba(0,230,118,0.08)",
          border: "1px solid rgba(0,230,118,0.35)",
        }}
      >
        <ShieldCheck size={20} className="mt-0.5 shrink-0 text-[color:var(--ib-success)]" aria-hidden />
        <p className="text-[14px] font-semibold text-[color:var(--ib-text)] md:text-[15px]">
          {CHECKOUT_COPY.codReassurance}
        </p>
      </div>
    </div>
  );
}

export default CheckoutHeader;