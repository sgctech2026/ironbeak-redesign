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
  origin: "Made in Thailand",
  description:
    "Ang Advantage by Iron Beak ay pang-finishing supplement para sa huling 7 araw ng conditioning. May Tongkat Ali, Shilajit, Glucose Monohydrate at Alpha GPC para suportahan ang lakas, enerhiya at sigla ng manok. Gawa sa Thailand.",
  specification: null,
  gallery: ["/images/compare/advantage-sunset.webp", "/images/promo/advantage-599-red.webp"],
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

export const ADVANTAGE_BENEFITS = [
  "Suporta sa lakas at tapang",
  "Suporta sa enerhiya at stamina",
  "Suporta sa reflexes at focus",
];

/** What is in the bottle, from the owner's product sheet (support wording only). */
export const ADVANTAGE_INGREDIENTS = [
  { name: "Tongkat Ali", text: "Suporta sa tapang at sa pagbuo ng laman" },
  { name: "Shilajit (may Fulvic Acid)", text: "Suporta sa enerhiya at recovery" },
  { name: "Glucose Monohydrate", text: "Mabilis na gasolina para sa muscles" },
  { name: "Alpha GPC (Choline)", text: "Suporta sa reflexes at bilis ng reaksyon" },
];
