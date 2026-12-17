import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { DraftBadge } from "@/components/DraftBadge";
import type { FaqItem } from "@/config/draft-content";

export type AccordionItem = FaqItem;

type Props = {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultOpenIndex?: number | null;
  tone?: "onDark" | "onSurface";
  className?: string;
  /** Show only this many at first, with a "Tingnan pa" button for the rest. */
  initialCount?: number;
};

export function Accordion({
  items,
  allowMultiple = false,
  defaultOpenIndex = 0,
  tone = "onSurface",
  className = "",
  initialCount,
}: Props) {
  const [showAll, setShowAll] = useState(false);
  const limited = initialCount != null && items.length > initialCount;
  const shown = limited && !showAll ? items.slice(0, initialCount) : items;
  const [open, setOpen] = useState<Set<number>>(() => {
    const s = new Set<number>();
    if (defaultOpenIndex != null && defaultOpenIndex >= 0) s.add(defaultOpenIndex);
    return s;
  });
  const uid = useId();

  const toggle = (i: number) => {
    setOpen((prev) => {
      const next = new Set(allowMultiple ? prev : []);
      if (prev.has(i)) {
        if (allowMultiple) next.delete(i);
      } else {
        next.add(i);
      }
      return next;
    });
  };

  const itemBg = tone === "onSurface" ? "var(--ib-bg)" : "var(--ib-surface)";

  return (
    <div className={className}>
      {shown.map((item, i) => {
        const isOpen = open.has(i);
        const btnId = `acc-${uid}-btn-${i}`;
        const panelId = `acc-${uid}-panel-${i}`;
        return (
          <AccordionRow
            key={item.q}
            item={item}
            isOpen={isOpen}
            btnId={btnId}
            panelId={panelId}
            itemBg={itemBg}
            onToggle={() => toggle(i)}
          />
        );
      })}
      {limited && (
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-[color:var(--ib-gold)] px-6 text-[14px] font-extrabold uppercase tracking-[0.04em] text-[color:var(--ib-gold)] transition-colors hover:bg-[color:var(--ib-gold)] hover:text-black md:text-[15px]"
          >
            {showAll ? "Itago" : `Tingnan pa (${items.length - (initialCount ?? 0)})`}
            <ChevronDown size={18} aria-hidden className={`transition-transform duration-200 ${showAll ? "rotate-180" : ""}`} />
          </button>
        </div>
      )}
    </div>
  );
}

function AccordionRow({
  item,
  isOpen,
  btnId,
  panelId,
  itemBg,
  onToggle,
}: {
  item: AccordionItem;
  isOpen: boolean;
  btnId: string;
  panelId: string;
  itemBg: string;
  onToggle: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [maxH, setMaxH] = useState(0);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    setMaxH(isOpen ? el.scrollHeight : 0);
  }, [isOpen, item.a]);

  return (
    <div
      className="mb-2.5 overflow-hidden rounded-[var(--ib-radius)] border border-[color:var(--ib-border)]"
      style={{ background: itemBg }}
    >
      <button
        id={btnId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-[18px] text-left focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--ib-gold)]"
      >
        <span className="text-[16px] font-bold text-[color:var(--ib-text)] md:text-[17px]">
          {item.q}
        </span>
        <ChevronDown
          size={20}
          aria-hidden
          className={`shrink-0 text-[color:var(--ib-gold)] transition-transform duration-200 motion-reduce:transition-none ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        id={panelId}
        role="region"
        aria-labelledby={btnId}
        hidden={!isOpen && maxH === 0}
        style={{ maxHeight: maxH, transition: "max-height 250ms ease" }}
        className="overflow-hidden motion-reduce:!transition-none"
      >
        <div
          ref={panelRef}
          className="px-5 pb-5 text-[15px] leading-[1.65] text-[color:var(--ib-muted)] md:text-[16px]"
        >
          <span>{item.a}</span>
          {item.draft && <DraftBadge />}
        </div>
      </div>
    </div>
  );
}

export default Accordion;