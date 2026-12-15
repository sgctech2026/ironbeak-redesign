export type OrderPayload = {
  ref: string;
  createdAt: string;
  customer: {
    fullName: string;
    phone: string;
    phoneAlt: string | null;
    province: string;
    city: string;
    barangay: string;
    street: string;
    landmark: string;
    notes: string;
  };
  order: {
    id: string;
    kind: "bundle" | "product";
    label: string;
    qty: number;
    price: number | null;
  };
  payment: "COD";
  shippingFee: number;
  draft: boolean;
};

export function readLastOrder(): OrderPayload | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem("ib_last_order");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      typeof parsed !== "object" ||
      typeof parsed.ref !== "string" ||
      !parsed.customer ||
      typeof parsed.customer.fullName !== "string" ||
      !parsed.order ||
      typeof parsed.order.label !== "string"
    ) {
      return null;
    }
    return parsed as OrderPayload;
  } catch {
    return null;
  }
}