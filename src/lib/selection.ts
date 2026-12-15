export type Selection = {
  id: string;
  productId?: string | null;
  kind: "bundle" | "product";
  label: string;
  qty: number;
  unitPrice: number | null;
  price: number | null;
  draft: boolean;
};