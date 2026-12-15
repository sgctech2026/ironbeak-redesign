import { AlertTriangle } from "lucide-react";
import { CTAButton } from "@/components/ui/CTAButton";
import { Skeleton } from "@/components/catalog/CatalogStates";

export function FaqSkeletonRows({ count = 4 }: { count?: number }) {
  return (
    <div>
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} className="mb-2.5 h-[64px] w-full" />
      ))}
    </div>
  );
}

export function FaqErrorCard({ onRetry }: { onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="mx-auto max-w-[560px] rounded-[var(--ib-radius)] border border-[color:var(--ib-cta)] p-5"
      style={{ background: "rgba(255,59,48,0.08)" }}
    >
      <div className="flex items-start gap-3">
        <AlertTriangle size={22} className="mt-0.5 shrink-0 text-[color:var(--ib-cta)]" aria-hidden />
        <p className="text-[16px] text-[color:var(--ib-text)]">
          Hindi ma-load ang mga tanong. Subukang i-refresh.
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

export function FaqEmpty() {
  return (
    <p className="text-center text-[16px] text-[color:var(--ib-muted)]">Wala pang tanong na nakalista.</p>
  );
}
