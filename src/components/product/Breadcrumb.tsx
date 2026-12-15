import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function Breadcrumb({ productName }: { productName: string }) {
  return (
    <div className="w-full bg-[color:var(--ib-bg)]">
      <div className="mx-auto flex max-w-[1200px] items-center gap-2 px-5 py-4 text-[13px] text-[color:var(--ib-muted)] md:px-8">
        <Link to="/" className="inline-flex min-h-[44px] items-center hover:text-[color:var(--ib-text)]">
          Home
        </Link>
        <ChevronRight size={14} aria-hidden />
        <Link to="/products" className="inline-flex min-h-[44px] items-center hover:text-[color:var(--ib-text)]">
          Mga Produkto
        </Link>
        <ChevronRight size={14} aria-hidden />
        <span className="min-w-0 flex-1 truncate font-semibold text-[color:var(--ib-gold)]">
          {productName}
        </span>
      </div>
    </div>
  );
}

export default Breadcrumb;