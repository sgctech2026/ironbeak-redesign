import { Link, useRouterState } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import { DraftBadge } from "@/components/DraftBadge";
import { useOffer } from "@/context/OfferContext";
import { ContactTrigger } from "@/context/ContactContext";
import { peso } from "@/lib/format";

/** Order bar pinned to the bottom of the screen on phones only. */
export function StickyOrderBar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { offer } = useOffer();

  if (pathname === "/checkout" || pathname === "/thank-you" || pathname === "/salamat") return null;

  const hasOffer = !!offer;
  // On the shop page the fallback CTA would only link back to this same page.
  if (!hasOffer && pathname === "/products") return null;
  const label = hasOffer ? offer!.label : "Bayad pagdating";
  const priceText = hasOffer
    ? offer!.price != null
      ? peso(offer!.price)
      : "₱—"
    : null;
  const showDraft = hasOffer ? offer!.draft : true;
  const href = hasOffer
    ? offer!.variantId
      ? `/checkout?variant=${offer!.variantId}`
      : "/checkout"
    : "/products";

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 flex h-[72px] items-center justify-between bg-[color:var(--ib-surface)] px-4 md:hidden" style={{ boxShadow: "0 -4px 20px rgba(0,0,0,0.6)" }}>
        <div className="flex min-w-0 flex-col pr-3">
          <span className="truncate text-[12px] font-bold uppercase tracking-[0.06em] text-[color:var(--ib-muted)]">{label}</span>
          <span className="flex items-center text-[18px] font-black text-[color:var(--ib-gold)]">
            {hasOffer ? priceText : "Mula ₱399"}
            {showDraft && <DraftBadge />}
          </span>
        </div>
        {offer?.contactOnly ? (
          <ContactTrigger className="ib-cta-fx ib-cta-fx--lite inline-flex min-h-[52px] shrink-0 items-center justify-center rounded-[var(--ib-radius)] bg-[color:var(--ib-cta)] px-5 text-[15px] font-black uppercase text-white">
            <ShoppingCart size={18} strokeWidth={2.5} className="mr-2" aria-hidden />
            Mag-message
          </ContactTrigger>
        ) : (
          <a href={href} className="ib-cta-fx ib-cta-fx--lite inline-flex min-h-[52px] shrink-0 items-center justify-center rounded-[var(--ib-radius)] bg-[color:var(--ib-cta)] px-5 text-[15px] font-black uppercase text-white">
            <ShoppingCart size={18} strokeWidth={2.5} className="mr-2" aria-hidden />
            I-Order (COD)
          </a>
        )}
      </div>

    </>
  );
}

export default StickyOrderBar;