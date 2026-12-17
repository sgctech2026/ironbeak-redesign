import { Info, Phone, ShoppingBag } from "lucide-react";
import { DraftBadge } from "@/components/DraftBadge";
import { SHIPPING } from "@/config/draft-content";
import { PRODUCT_SOLO_IMAGES } from "@/config/product-images";
import { useCatalog } from "@/hooks/useCatalog";
import { useSettings } from "@/hooks/useSettings";
import { peso, unitOfLabel } from "@/lib/format";
import type { OrderPayload } from "@/lib/order";
import { freeGiftFor } from "@/config/promo";
import { FreeGiftLine } from "@/components/promo/FreeGiftLine";

export function OrderRecap({ payload }: { payload: OrderPayload }) {
  const { settings } = useSettings();
  const { order, customer, shippingFee } = payload;
  const total = order.price != null ? order.price + (shippingFee ?? 0) : null;

  // The stored order only carries the quantity label ("3 Bote"), so look the
  // product up to show its name and photo.
  const { products, variants } = useCatalog();
  const productId =
    variants.find((v) => v.id === order.id)?.product_id ??
    products.find((p) => p.id === order.id)?.id ??
    null;
  const product = products.find((p) => p.id === productId) ?? null;
  const image = product ? (PRODUCT_SOLO_IMAGES[product.slug] ?? product.gallery?.[0] ?? null) : null;
  const title = product && !order.label.includes(product.name) ? product.name : order.label;
  const subtitle = title === order.label ? null : order.label;
  const unit = unitOfLabel(subtitle ?? order.label.split("—").pop());

  const address = [customer.street, customer.barangay, customer.city, customer.province]
    .filter((s) => s && s.trim())
    .join(", ");

  return (
    <section className="mt-5 rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-surface)] p-5 md:p-6">
      <div className="mb-4 flex items-center gap-2">
        <ShoppingBag size={20} className="text-[color:var(--ib-gold)]" aria-hidden />
        <h2 className="text-[16px] font-black uppercase text-[color:var(--ib-text)]">Ang order mo</h2>
      </div>

      <div className="flex items-start gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-[color:var(--ib-border)] bg-[color:var(--ib-surface-2)]">
          {image ? (
            <img src={image} alt="" loading="lazy" className="h-full w-full object-contain" />
          ) : (
            <ShoppingBag size={22} className="text-[color:var(--ib-muted)]" aria-hidden />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[16px] font-extrabold leading-[1.3] text-[color:var(--ib-text)]">{title}</p>
          {(subtitle || order.qty > 1) && (
            <p className="mt-1 text-[13px] text-[color:var(--ib-muted)]">
              {subtitle ?? `${order.qty} ${unit}`}
              {order.qty > 1 && order.price != null && ` · ${peso(order.price / order.qty)} kada ${unit}`}
            </p>
          )}
        </div>
        <div className="shrink-0 text-right">
          {order.price != null ? (
            <span className="inline-flex items-center text-[18px] font-black text-[color:var(--ib-gold)]">
              {peso(order.price)}
              <DraftBadge />
            </span>
          ) : (
            <span className="inline-flex items-center text-[15px] text-[color:var(--ib-cta)]">
              ₱— (kokumpirmahin sa tawag)
              <DraftBadge />
            </span>
          )}
        </div>
      </div>

      {freeGiftFor(productId, order.qty) && <FreeGiftLine className="mt-3" />}

      <hr className="my-4 border-t border-[color:var(--ib-border)]" />

      <dl className="space-y-1 text-[15px]">
        <Row label="Padala">
          <span className="inline-flex items-center">
            {settings.shipping_label}
            {SHIPPING.draft && <DraftBadge />}
          </span>
        </Row>
        <Row label="Bayad">Cash on Delivery (COD)</Row>
        <Row label="Kabuuan">
          <span className="inline-flex items-center text-[20px] font-black text-[color:var(--ib-gold)]">
            {total != null ? peso(total) : "₱—"}
            <DraftBadge />
          </span>
        </Row>
      </dl>

      <hr className="my-4 border-t border-[color:var(--ib-border)]" />

      <div>
        <h3 className="mb-2 text-[13px] font-extrabold uppercase tracking-[0.1em] text-[color:var(--ib-muted)]">
          Ipapadala sa
        </h3>
        <p className="text-[16px] font-bold text-[color:var(--ib-text)]">{customer.fullName}</p>
        <p className="mt-1 break-words text-[15px] leading-[1.6] text-[color:var(--ib-muted)]">{address}</p>
        {customer.landmark && customer.landmark.trim() && (
          <p className="mt-1 text-[14px] text-[color:var(--ib-muted)]">
            Landmark: {customer.landmark}
          </p>
        )}
        <p className="mt-2 inline-flex items-center gap-2 text-[15px] font-semibold text-[color:var(--ib-text)]">
          <Phone size={16} className="text-[color:var(--ib-gold)]" aria-hidden />
          {customer.phone}
        </p>
      </div>

      <div
        className="mt-4 flex items-start gap-2 rounded-[var(--ib-radius)] p-[14px]"
        style={{ background: "rgba(255,193,7,0.10)", border: "1px solid rgba(255,193,7,0.4)" }}
      >
        <Info size={18} className="mt-0.5 shrink-0 text-[color:var(--ib-gold)]" aria-hidden />
        <p className="text-[14px] text-[color:var(--ib-text)]">
          Kung may mali sa address o numero, sabihin agad sa amin kapag tumawag kami.
        </p>
      </div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-10 items-center justify-between gap-3">
      <dt className="text-[color:var(--ib-muted)]">{label}</dt>
      <dd className="text-right text-[color:var(--ib-text)]">{children}</dd>
    </div>
  );
}

export default OrderRecap;