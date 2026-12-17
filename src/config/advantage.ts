import type { Product, Variant } from "@/types/catalog";

/**
 * Advantage by Iron Beak, shown on the site before it is in the catalog database and the order system.
 * Until then it is ordered through Messenger (ORDER_VIA_CONTACT); move it to the database and the
 * Pancake order function, then delete this file.
 */
export const ADVANTAGE_SLUG = "advantage";
export const ADVANTAGE_ORDER_VIA_CONTACT = true;

export const ADVANTAGE_PRODUCT: Product = {
  id: ADVANTAGE_SLUG,
  slug: ADVANTAGE_SLUG,
  name: "Advantage by Iron Beak",
  subtitle: "Testosterone + Glucose Support",
  size: "50 mL",
  origin: null,
  description: "Advantage by Iron Beak: suporta sa lakas, enerhiya at sigla ng manok.",
  specification: null,
  gallery: ["/images/compare/advantage.webp", "/images/promo/advantage-599.webp"],
  featured_videos: [],
  is_active: true,
  sort_order: 4,
};

export const ADVANTAGE_VARIANTS: Variant[] = [
  {
    id: "advantage-1",
    product_id: ADVANTAGE_SLUG,
    label: "1 Bote",
    qty: 1,
    price: 599,
    compare_at: null,
    is_highlight: false,
    is_draft: false,
    sort_order: 1,
  },
];

export const ADVANTAGE_BENEFITS = ["Suporta sa lakas", "Suporta sa enerhiya", "Suporta sa sigla"];
