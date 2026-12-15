import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DraftBadge } from "@/components/DraftBadge";
import { Skeleton } from "@/components/catalog/CatalogStates";
import type { Product } from "@/types/catalog";

function Row({ label, value }: { label: string; value: string }) {
  const isPlaceholder = value.trim() === "[Idadagdag]";
  return (
    <div className="border-b border-[color:var(--ib-border)] py-3 md:flex md:min-h-[44px] md:items-center md:py-2">
      <p className="text-[13px] font-bold uppercase tracking-wide text-[color:var(--ib-muted)] md:w-[40%]">
        {label.replace(/_/g, " ")}
      </p>
      <p
        className={`mt-1 text-[15px] md:mt-0 md:w-[60%] ${
          isPlaceholder ? "text-[color:var(--ib-muted)]" : "text-[color:var(--ib-text)]"
        }`}
      >
        {value}
        {isPlaceholder && <DraftBadge />}
      </p>
    </div>
  );
}

export function ProductSpecification({
  product,
  loading = false,
}: {
  product: Product | null;
  loading?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);

  const entries = Object.entries(product?.specification ?? {})
    .filter(([, v]) => v != null && String(v).trim() !== "")
    .map(([k, v]) => [k, String(v)] as const);

  const first = entries.slice(0, 3);
  const rest = entries.slice(3);

  return (
    <div className="w-full bg-[color:var(--ib-bg)]">
      <Section>
        <SectionHeading eyebrow="DETALYE" title="Specification" align="left" />
        <div className="mt-6 max-w-[760px]">
          {loading ? (
            <div className="flex flex-col gap-3">
              <Skeleton className="h-[44px] w-full" />
              <Skeleton className="h-[44px] w-full" />
              <Skeleton className="h-[44px] w-full" />
            </div>
          ) : entries.length === 0 ? (
            <p className="text-[15px] text-[color:var(--ib-muted)]">
              Wala pang detalye na nakalista.
              <DraftBadge />
            </p>
          ) : (
            <>
              {first.map(([k, v]) => (
                <Row key={k} label={k} value={v} />
              ))}
              {rest.length > 0 && (
                <>
                  <div
                    className={`grid transition-all duration-[250ms] motion-reduce:transition-none ${
                      expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      {rest.map(([k, v]) => (
                        <Row key={k} label={k} value={v} />
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setExpanded((e) => !e)}
                    aria-expanded={expanded}
                    className="mx-auto mt-2 flex min-h-[48px] items-center justify-center gap-2 px-4 text-[14px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--ib-gold)]"
                  >
                    {expanded ? "See Less" : "See More"}
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-200 motion-reduce:transition-none motion-reduce:rotate-0 ${
                        expanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </>
              )}
            </>
          )}
        </div>
      </Section>
    </div>
  );
}

export default ProductSpecification;