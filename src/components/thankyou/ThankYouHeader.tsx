import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { THANKYOU_COPY } from "@/config/draft-content";

export function ThankYouHeader({ refValue, h1Ref }: { refValue: string; h1Ref: React.RefObject<HTMLHeadingElement | null> }) {
  const [copied, setCopied] = useState(false);
  const [animate, setAnimate] = useState(false);
  const spanRef = useRef<HTMLSpanElement>(null);
  const hasRef = typeof refValue === "string" && refValue.trim().length > 0;

  useEffect(() => {
    const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) setAnimate(true);
  }, []);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(refValue);
    } catch {
      const el = spanRef.current;
      if (el) {
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="text-center">
      <div
        aria-hidden
        className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-2"
        style={{
          background: "rgba(0,230,118,0.12)",
          borderColor: "var(--ib-success)",
          transform: animate ? "scale(1)" : "scale(0.85)",
          opacity: animate ? 1 : 0,
          transition: "transform 300ms ease-out, opacity 300ms ease-out",
        }}
      >
        <Check size={40} className="text-[color:var(--ib-success)]" />
      </div>
      <h1
        ref={h1Ref}
        tabIndex={-1}
        className="text-[26px] font-black uppercase leading-[1.15] tracking-tight text-[color:var(--ib-text)] outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ib-gold)] md:text-[40px]"
      >
        {THANKYOU_COPY.headline}
      </h1>
      <p className="mx-auto mt-[14px] max-w-[560px] text-[16px] text-[color:var(--ib-muted)] md:text-[18px]">
        {THANKYOU_COPY.sub}
      </p>

      {hasRef && (
        <>
          <div
            className="mx-auto mt-5 inline-flex max-w-full items-center gap-[10px] rounded-full border px-5 py-3"
            style={{ background: "var(--ib-surface)", borderColor: "var(--ib-gold)" }}
          >
            <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[color:var(--ib-muted)]">
              REFERENCE:
            </span>
            <span
              ref={spanRef}
              className="min-w-0 break-all text-[16px] font-black tabular-nums tracking-[0.05em] text-[color:var(--ib-gold)] sm:text-[18px] md:text-[20px]"
            >
              {refValue}
            </span>
            <button
              type="button"
              onClick={onCopy}
              aria-label="Kopyahin ang reference number"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[color:var(--ib-muted)] transition-colors hover:text-[color:var(--ib-gold)] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--ib-gold)]"
            >
              {copied ? <Check size={18} className="text-[color:var(--ib-success)]" /> : <Copy size={18} />}
            </button>
          </div>
          <p className="mt-[10px] text-[13px] text-[color:var(--ib-muted)]">
            I-screenshot o isulat ang reference number na ito.
          </p>
        </>
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? "Nakopya ang reference." : ""}
      </span>
    </header>
  );
}

export default ThankYouHeader;