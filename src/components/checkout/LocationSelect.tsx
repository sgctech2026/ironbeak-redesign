import { useEffect, useMemo, useRef, useState } from "react";
import { AlertCircle, Check, ChevronDown, Loader2, Search } from "lucide-react";
import type { LocationOption } from "@/lib/ph-locations";

type Props = {
  id: string;
  label: string;
  placeholder: string;
  options: LocationOption[];
  valueId: string;
  valueName: string;
  onSelect: (opt: LocationOption) => void;
  onBlurField: () => void;
  disabled?: boolean;
  loading?: boolean;
  error?: string | undefined;
  showError?: boolean;
  helper?: string;
  emptyText?: string;
};

export function LocationSelect({
  id, label, placeholder, options, valueId, valueName, onSelect, onBlurField,
  disabled, loading, error, showError, helper, emptyText,
}: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
        onBlurField();
      }
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open, onBlurField]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => searchRef.current?.focus(), 40);
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q ? options.filter((o) => o.name.toLowerCase().includes(q)) : options;
    return list.slice(0, 300);
  }, [options, query]);

  const isError = !!error && !!showError;
  const stateCls = isError
    ? "border-2 border-[color:var(--ib-cta)]"
    : valueId
      ? "border-2 border-[rgba(0,230,118,0.5)]"
      : "border-2 border-[color:var(--ib-border)]";

  return (
    <div className="mb-[18px]" ref={wrapRef}>
      <label
        htmlFor={id}
        className="mb-2 block text-[14px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--ib-text)]"
      >
        {label}
        <span className="text-[color:var(--ib-gold)]"> *</span>
      </label>
      <div className="relative">
        <button
          id={id}
          type="button"
          disabled={disabled || loading}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-invalid={isError ? true : undefined}
          onClick={() => setOpen((v) => !v)}
          className={`flex min-h-[56px] w-full items-center justify-between gap-2 rounded-[var(--ib-radius)] bg-[color:var(--ib-surface)] px-4 text-left text-[16px] text-[color:var(--ib-text)] transition-colors focus:outline-none focus:shadow-[0_0_0_3px_rgba(255,193,7,0.18)] disabled:cursor-not-allowed disabled:opacity-60 ${stateCls}`}
        >
          <span className={valueName ? "" : "opacity-70"}>{valueName || placeholder}</span>
          {loading ? (
            <Loader2 size={18} className="shrink-0 motion-safe:animate-spin text-[color:var(--ib-gold)]" aria-hidden />
          ) : (
            <ChevronDown size={20} className="shrink-0 text-[color:var(--ib-gold)]" aria-hidden />
          )}
        </button>

        {open && !disabled && (
          <div
            className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 overflow-hidden rounded-[var(--ib-radius)] border-2 border-[color:var(--ib-border)] bg-[color:var(--ib-surface)] shadow-[0_16px_40px_rgba(0,0,0,0.5)]"
            role="listbox"
          >
            <div className="flex items-center gap-2 border-b border-[color:var(--ib-border)] px-3">
              <Search size={18} className="shrink-0 text-[color:var(--ib-muted)]" aria-hidden />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Maghanap..."
                aria-label={`Maghanap ng ${label.toLowerCase()}`}
                className="min-h-[52px] w-full bg-transparent text-[16px] text-[color:var(--ib-text)] placeholder:opacity-70 focus:outline-none"
              />
            </div>
            <ul className="max-h-[280px] overflow-y-auto overscroll-contain">
              {filtered.length === 0 && (
                <li className="px-4 py-4 text-[15px] text-[color:var(--ib-muted)]">
                  {emptyText ?? "Walang nahanap."}
                </li>
              )}
              {filtered.map((opt) => (
                <li key={opt.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={opt.id === valueId}
                    onClick={() => {
                      onSelect(opt);
                      setOpen(false);
                    }}
                    className="flex min-h-[48px] w-full items-center justify-between gap-2 px-4 py-2 text-left text-[16px] text-[color:var(--ib-text)] hover:bg-[color:var(--ib-surface-2)]"
                  >
                    {opt.name}
                    {opt.id === valueId && (
                      <Check size={18} className="shrink-0 text-[color:var(--ib-success)]" aria-hidden />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {helper && !isError && (
        <p className="mt-1.5 text-[13px] text-[color:var(--ib-muted)]">{helper}</p>
      )}
      {isError && (
        <p className="mt-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-[color:var(--ib-cta)]">
          <AlertCircle size={14} aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}

export default LocationSelect;
