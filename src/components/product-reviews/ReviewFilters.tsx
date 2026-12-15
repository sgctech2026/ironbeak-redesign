export type FilterOption = { key: string; label: string; count: number };

export function ReviewFilters({
  options,
  active,
  onChange,
}: {
  options: FilterOption[];
  active: string;
  onChange: (key: string) => void;
}) {
  return (
    <div 
      data-review-filter 
      className="sticky top-16 z-40 bg-[#0D0D0D] py-3 md:top-20"
      style={{ opacity: 1 }}
    >
      <div className="mx-auto max-w-[900px] px-5">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,92px),1fr))] gap-2 px-4">
          {options.map((o) => {
            const isActive = o.key === active;
            return (
              <button
                key={o.key}
                type="button"
                onClick={() => onChange(o.key)}
                aria-pressed={isActive}
                className={`flex h-11 min-w-0 items-center justify-center rounded-full px-2 text-center text-[13px] font-bold leading-tight transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--ib-gold)] md:text-[14px] ${
                  isActive
                    ? "bg-[color:var(--ib-gold)] text-[#0D0D0D]"
                    : "border border-[color:var(--ib-border)] bg-[color:var(--ib-surface-2)] text-[color:var(--ib-muted)] hover:border-[color:var(--ib-gold)]"
                }`}
              >
                <span className="line-clamp-2">{o.label} ({o.count})</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ReviewFilters;
