/**
 * Front-end overrides for the product "solo" (first) gallery image.
 * Keyed by product slug. Everything else still comes from the database gallery.
 */
export const PRODUCT_SOLO_IMAGES: Record<string, string> = {
  "gamefowl-drops":
    "https://ironbeakphilippines.b-cdn.net/CRO%20Page/IronBeak%20Drops/iron%20beak%20drops%20solo%20%281%29.png",
};

/**
 * Swap individual database gallery photos for newer ones, keeping their position.
 * Keyed by product slug, then by the original image URL.
 */
export const PRODUCT_GALLERY_SWAPS: Record<string, Record<string, string>> = {
  combo: {
    "https://ironbeakphilippines.b-cdn.net/CRO%20Page/Combo%20IB%20%2B%20PO/COMBO%20DEALS%20BENEFIT.png":
      "/images/combo/combo-bundle-benefits.webp",
  },
};
