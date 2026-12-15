import { useEffect, useMemo, useState } from "react";
import { useSearch } from "@tanstack/react-router";
import { CheckoutHeader } from "@/components/checkout/CheckoutHeader";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { CheckoutTrust } from "@/components/checkout/CheckoutTrust";
import { LegalDisclaimer } from "@/components/LegalDisclaimer";
import { CatalogErrorCard, Skeleton } from "@/components/catalog/CatalogStates";
import { useCatalog } from "@/hooks/useCatalog";
import { PRODUCT_SOLO_IMAGES } from "@/config/product-images";
import type { Product, Variant } from "@/types/catalog";
import type { Selection } from "@/lib/selection";
import { newEventId, trackPixel } from "@/lib/meta-pixel";
import { sendCapiEvent } from "@/lib/meta-capi";

function resolveSelection(
  products: Product[],
  variants: Variant[],
  variantId?: string,
  productId?: string,
): { selection: Selection | null; fallback: boolean } {
  const fromVariant = (v: Variant): Selection => ({
    id: v.id,
    productId: v.product_id,
    kind: "bundle",
    label: v.label,
    qty: v.qty,
    unitPrice: v.price != null && v.qty > 0 ? Math.round(v.price / v.qty) : v.price,
    price: v.price,
    draft: v.is_draft,
  });

  if (variantId) {
    const v = variants.find((x) => x.id === variantId);
    if (v) return { selection: fromVariant(v), fallback: false };
  }
  if (productId) {
    const p = products.find((x) => x.id === productId);
    if (p) {
      const list = variants.filter((v) => v.product_id === p.id);
      const v = list.find((x) => x.is_highlight) ?? list[0];
      if (v) return { selection: { ...fromVariant(v), label: `${p.name} — ${v.label}` }, fallback: false };
    }
  }
  const highlighted = variants.find((v) => v.is_highlight) ?? variants[0] ?? null;
  return {
    selection: highlighted ? fromVariant(highlighted) : null,
    fallback: !!(variantId || productId),
  };
}

export function CheckoutPage() {
  const search = useSearch({ strict: false }) as { variant?: string; product?: string };
  const { products, variants, loading, error, refetch } = useCatalog();
  const { selection, fallback } = useMemo(
    () => resolveSelection(products, variants, search.variant, search.product),
    [products, variants, search.variant, search.product],
  );
  const [noticeDismissed, setNoticeDismissed] = useState(false);

  const selectionId = selection?.id ?? null;

  useEffect(() => {
    if (!selection || !selectionId) return;
    const eventId = newEventId("ic");
    try {
      sessionStorage.setItem("ib_ic_event_id", eventId);
    } catch {
      /* ignore */
    }
    trackPixel(
      "InitiateCheckout",
      {
        currency: "PHP",
        ...(selection.price != null ? { value: selection.price } : {}),
        num_items: selection.qty ?? 1,
        content_type: "product",
        contents: [{ id: selection.productId ?? selection.id, quantity: selection.qty ?? 1 }],
      },
      eventId,
    );
    void sendCapiEvent({
      event_name: "InitiateCheckout",
      event_id: eventId,
      value: selection.price,
      num_items: selection.qty ?? 1,
      contents: [
        { id: String(selection.productId ?? selection.id), quantity: selection.qty ?? 1 },
      ],
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectionId]);

  const item = useMemo(() => {
    if (!selection?.productId) return { image: null, name: null };
    const p = products.find((x) => x.id === selection.productId);
    if (!p) return { image: null, name: null };
    return { image: PRODUCT_SOLO_IMAGES[p.slug] ?? p.gallery?.[0] ?? null, name: p.name };
  }, [products, selection]);
  const itemImage = item.image;
  const itemName = item.name;

  useEffect(() => {
    setNoticeDismissed(false);
  }, [search.variant, search.product]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[color:var(--ib-bg)]">
        <div className="mx-auto flex max-w-[1100px] flex-col gap-4 px-5 pb-12 pt-6 md:px-8 md:pt-10">
          <Skeleton className="h-[48px] w-2/3" />
          <Skeleton className="h-[220px] w-full" />
          <Skeleton className="h-[420px] w-full" />
        </div>
      </div>
    );
  }

  if (error || !selection) {
    return (
      <div className="min-h-screen bg-[color:var(--ib-bg)]">
        <div className="mx-auto max-w-[720px] px-5 py-16 md:px-8">
          <CatalogErrorCard onRetry={refetch} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[color:var(--ib-bg)]">
      <div className="mx-auto max-w-[1100px] px-4 pb-12 pt-4 md:px-8 md:pt-10">
        <div className="md:hidden">
          <CheckoutHeader />
          <div className="mt-4">
            <OrderSummary
              selection={selection}
              imageUrl={itemImage}
              productName={itemName}
              showFallbackNotice={fallback && !noticeDismissed}
              onDismissNotice={() => setNoticeDismissed(true)}
            />
          </div>
          <div className="mt-4">
            <CheckoutForm selection={selection} />
          </div>
          <CheckoutTrust />
        </div>

        <div className="hidden md:grid md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <CheckoutHeader />
            <div className="mt-8">
              <CheckoutForm selection={selection} />
            </div>
            <CheckoutTrust />
          </div>
          <aside className="md:col-span-5">
            <div className="sticky top-[100px]">
              <OrderSummary
                selection={selection}
                imageUrl={itemImage}
              productName={itemName}
                showFallbackNotice={fallback && !noticeDismissed}
                onDismissNotice={() => setNoticeDismissed(true)}
              />
            </div>
          </aside>
        </div>

        <div className="mt-8 flex justify-center">
          <LegalDisclaimer className="text-center" />
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;