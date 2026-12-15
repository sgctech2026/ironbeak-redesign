export type SkuKey =
  | "ib1" | "ib2" | "ib3" | "ib6" | "ib9"
  | "po1" | "po2" | "po3"
  | "combo1";

const ALLOWED: Record<string, string[]> = {
  ib: ["1", "2", "3", "6", "9"],
  po: ["1", "2", "3"],
  combo: ["1"],
};

function prefixFor(productId: string | null | undefined): "ib" | "po" | "combo" {
  const id = (productId ?? "").toLowerCase();
  if (id.includes("combo")) return "combo";
  if (id.includes("power")) return "po";
  return "ib";
}

/** Maps the chosen product + quantity to the server SKU key. */
export function toSku(productId: string | null | undefined, qty: number): SkuKey {
  const prefix = prefixFor(productId);
  const q = String(qty);
  const n = ALLOWED[prefix]!.includes(q) ? q : ALLOWED[prefix]![0]!;
  return `${prefix}${n}` as SkuKey;
}
