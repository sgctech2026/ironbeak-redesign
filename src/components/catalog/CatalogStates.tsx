import { AlertTriangle } from "lucide-react";
import { CTAButton } from "@/components/ui/CTAButton";

export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`animate-pulse rounded-[var(--ib-radius)] bg-[color:var(--ib-surface-2)] motion-reduce:animate-none ${className}`}
    />
  );
}

export function CatalogErrorCard({ onRetry }: { onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="mx-auto mt-10 max-w-[560px] rounded-[var(--ib-radius)] border border-[color:var(--ib-cta)] p-5"
      style={{ background: "rgba(255,59,48,0.08)", padding: 20 }}
    >
      <div className="flex items-start gap-3">
        <AlertTriangle size={22} className="mt-0.5 shrink-0 text-[color:var(--ib-cta)]" aria-hidden />
        <p className="text-[16px] text-[color:var(--ib-text)]">
          Hindi ma-load ang mga produkto. Subukang i-refresh.
        </p>
      </div>
      <div className="mt-4">
        <CTAButton variant="secondary" size="md" onClick={onRetry}>
          Subukan Ulit
        </CTAButton>
      </div>
    </div>
  );
}

export function ProductCardSkeletonGrid({ count = 2 }: { count?: number }) {
  return (
    <div className="mx-auto mt-10 grid max-w-[900px] grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} className="h-[520px] w-full" />
      ))}
    </div>
  );
}

export function BundleCardSkeletonGrid({ count = 3 }: { count?: number }) {
  return (
    <div className="mt-12 grid grid-cols-1 gap-3.5 md:grid-cols-3 md:gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} className="h-[360px] w-full" />
      ))}
    </div>
  );
}
