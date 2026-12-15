import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export function BackToProducts() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 50);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <Link
      to="/products"
      aria-label="Balik sa mga produkto"
      className={[
        "fixed z-40 flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2.5 text-[13px] font-bold md:text-[14px]",
        "border-[color:var(--ib-border)] bg-[rgba(26,26,26,0.9)] text-[color:var(--ib-text)] shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md",
        "transition-all duration-300 ease-out motion-reduce:transition-none",
        "hover:-translate-y-px hover:border-[color:var(--ib-gold)] hover:bg-[rgba(26,26,26,1)] hover:shadow-[0_12px_28px_rgba(0,0,0,0.55)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ib-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--ib-bg)]",
        visible ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0",
      ].join(" ")}
      style={{
        top: "calc(116px + env(safe-area-inset-top))",
        left: "calc(1rem + env(safe-area-inset-left))",
      }}
    >
      <ArrowLeft size={18} className="shrink-0 text-[color:var(--ib-gold)]" aria-hidden />
      <span className="hidden min-[360px]:inline whitespace-nowrap">Balik sa Products</span>
    </Link>
  );
}

export default BackToProducts;
