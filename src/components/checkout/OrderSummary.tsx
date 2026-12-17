import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Info, ShoppingBag, Wallet } from "lucide-react";
import { DraftBadge } from "@/components/DraftBadge";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SHIPPING } from "@/config/draft-content";
import { useSettings } from "@/hooks/useSettings";
import { peso, unitOfLabel } from "@/lib/format";
import type { Selection } from "@/lib/selection";
import { freeGiftFor } from "@/config/promo";
import { FreeGiftLine } from "@/components/promo/FreeGiftLine";

type Props = {
  selection: Selection;
  imageUrl?: string | null;
  /** Product name; the selection label alone is only the quantity ("3 Bote"). */
  productName?: string | null;
  showFallbackNotice: boolean;
  onDismissNotice: () => void;
};

export function OrderSummary({ selection, imageUrl, productName, showFallbackNotice, onDismissNotice }: Props) {
  const [openMobile, setOpenMobile] = useState(false);
  const { settings } = useSettings();
  const hasPrice = selection.price != null;
  const subtotal = selection.price;
  const total = subtotal;

  const totalText = hasPrice ? peso(total as number) : "₱—";
  // Avoid "Power On — Power On — 2 Bote" when the label already carries the name.
  const title = productName && !selection.label.includes(productName) ? productName : selection.label;
  const subtitle = title === selection.label ? null : selection.label;
  const unit = unitOfLabel(subtitle ?? selection.label.split("—").pop());
  const thumb = (size: string) =>
    imageUrl ? (
      <span className={`block ${size} shrink-0 overflow-hidden rounded-[10px] border border-[color:var(--ib-border)] bg-[color:var(--ib-surface2)]`}>
        <img src={imageUrl} alt="" loading="lazy" className="h-full w-full object-contain" />
      </span>
    ) : null;

  return (
    <div className="rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-surface)] px-4 py-3 md:p-6">
      {showFallbackNotice && (
        <div
          className="mb-4 flex items-start gap-2.5 rounded-[var(--ib-radius)] px-3.5 py-3"
          style={{
            background: "rgba(255,193,7,0.10)",
            border: "1px solid var(--ib-gold)",
          }}
        >
          <Info size={18} className="mt-0.5 shrink-0 text-[color:var(--ib-gold)]" aria-hidden />
          <p className="flex-1 text-[14px] text-[color:var(--ib-text)]">
            Hindi nakita ang napiling deal. Ito ang default naming alok.
          </p>
          <button
            onClick={onDismissNotice}
            className="text-[13px] font-bold text-[color:var(--ib-gold)]"
            aria-label="Isara"
          >
            ✕
          </button>
        </div>
      )}

      {/* Mobile collapsed header */}
      <button
        type="button"
        onClick={() => setOpenMobile((v) => !v)}
        aria-expanded={openMobile}
        className="flex min-h-[56px] w-full items-center justify-between gap-3 text-left md:hidden"
      >
        <span className="flex min-w-0 items-center gap-3">
          {thumb("h-12 w-12") ?? (
            <ShoppingBag size={20} className="shrink-0 text-[color:var(--ib-gold)]" aria-hidden />
          )}
          <span className="min-w-0">
            <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[color:var(--ib-muted)]">
              Ang Order Mo
            </span>
            <span className="line-clamp-2 text-[15px] font-extrabold leading-[1.25] text-[color:var(--ib-text)]">
              {title}
            </span>
            {subtitle && (
              <span className="block text-[13px] text-[color:var(--ib-muted)]">{subtitle}</span>
            )}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-1.5">
          <span className="text-[20px] font-black text-[color:var(--ib-gold)]">{totalText}</span>
          <DraftBadge />
          <ChevronDown
            size={20}
            className={`text-[color:var(--ib-gold)] transition-transform duration-200 ${openMobile ? "rotate-180" : ""}`}
            aria-hidden
          />
        </span>
      </button>

      <div className={`${openMobile ? "block" : "hidden"} md:block`}>
        <div className="mt-4 hidden items-start gap-3 md:mt-0 md:flex">
          <div className="h-16 w-16 shrink-0">
            {imageUrl ? (
              <div className="h-16 w-16 overflow-hidden rounded-[10px] border border-[color:var(--ib-border)] bg-[color:var(--ib-surface2)]">
                <img
                  src={imageUrl}
                  alt={selection.label}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
            ) : (
              <ImagePlaceholder label="" aspect="square" className="!p-2" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[16px] font-extrabold text-[color:var(--ib-text)]">{title}</p>
            {(subtitle || (selection.qty > 1 && hasPrice)) && (
              <p className="mt-0.5 text-[13px] text-[color:var(--ib-muted)]">
                {subtitle ?? `${selection.qty} ${unit}`}
                {selection.qty > 1 && hasPrice && ` · ${peso(selection.price! / selection.qty)} kada ${unit}`}
              </p>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <span className="text-[18px] font-black text-[color:var(--ib-gold)]">
              {hasPrice ? peso(selection.price!) : "₱—"}
            </span>
            <DraftBadge />
          </div>
        </div>

        {freeGiftFor(selection.productId, selection.qty) && <FreeGiftLine className="mt-3" />}

        {!hasPrice && (
          <p className="mt-2 flex items-center gap-1.5 text-[13px] text-[color:var(--ib-cta)]">
            Hindi pa nakatakda ang presyo. Kokumpirmahin namin sa tawag.
            <DraftBadge />
          </p>
        )}

        <hr className="my-4 border-[color:var(--ib-border)]" />

        {selection.qty > 1 && hasPrice && (
          <p className="mb-2 text-[13px] text-[color:var(--ib-muted)] md:hidden">
            {peso(selection.price! / selection.qty)} kada {unit}
          </p>
        )}
        <div className="flex items-center justify-between">
          <span className="text-[15px] text-[color:var(--ib-muted)]">Subtotal</span>
          <span className="flex items-center gap-1">
            <span className="text-[16px] font-bold text-[color:var(--ib-text)]">
              {hasPrice ? peso(subtotal as number) : "₱—"}
            </span>
            <DraftBadge />
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <span className="text-[15px] text-[color:var(--ib-muted)]">Padala</span>
          <span className="flex items-center gap-1">
            <span
              className={`text-[16px] font-bold ${settings.shipping_fee === 0 ? "text-[color:var(--ib-success)]" : "text-[color:var(--ib-text)]"}`}
            >
              {settings.shipping_label}
            </span>
            <DraftBadge />
          </span>
        </div>
        <p className="mt-1 text-[12px] text-[color:var(--ib-muted)]">{SHIPPING.note}</p>

        <hr className="my-4 border-[color:var(--ib-border)]" />

        <div className="flex items-center justify-between">
          <span className="text-[16px] font-black uppercase text-[color:var(--ib-text)]">KABUUAN</span>
          <span className="flex items-center gap-1">
            <span className="text-[26px] font-black text-[color:var(--ib-gold)]">
              {hasPrice ? totalText : "₱— (kokumpirmahin)"}
            </span>
            <DraftBadge />
          </span>
        </div>

        <div className="mt-3.5 rounded-[var(--ib-radius)] bg-[color:var(--ib-surface2)] p-3">
          <div className="flex items-center gap-2">
            <Wallet size={18} className="text-[color:var(--ib-gold)]" aria-hidden />
            <span className="text-[15px] font-bold text-[color:var(--ib-text)]">
              Cash on Delivery (COD)
            </span>
          </div>
          <p className="mt-1 text-[13px] text-[color:var(--ib-muted)]">Bayad pagdating ng padala.</p>
        </div>

        <Link
          to="/products"
          className="mt-3 inline-flex min-h-[44px] items-center text-[14px] text-[color:var(--ib-gold)] hover:underline"
        >
          Palitan ang order
        </Link>
      </div>
    </div>
  );
}

export default OrderSummary;