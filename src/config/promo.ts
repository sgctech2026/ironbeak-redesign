/**
 * Current promo: buy 3 bottles of Iron Beak Drops, get one Advantage by Iron Beak (50 mL, worth ₱599) free.
 * The order system (Pancake) has no Advantage item yet, so the gift travels in the order note.
 * Set FREE_GIFT.active to false to end the promo everywhere.
 */
export const FREE_GIFT = {
  active: true,
  productId: "gamefowl-drops",
  qty: 3,
  name: "Advantage by Iron Beak",
  size: "50 mL",
  worth: 599,
  /** Promo price, and the 1-bottle Drops price used to show what the pack is worth. */
  price: 999,
  unitPrice: 499,
  /** Bundle value shown on the promo card ("₱1,399 Bundle", so "Save ₱400"), from the owner's promo design. */
  bundleWorth: 1399,
  /** Seasonal look of the promo card on the Products page: "christmas", or null for the regular card. */
  theme: "christmas" as "christmas" | null,
  thumb: "/images/promo/advantage-thumb.webp?v=2",
  /** Bottle alone on a transparent background. */
  bottle: "/images/promo/advantage-bottle.webp",
  banner: "/images/promo/drops3-free-advantage.webp",
  /** Line added to the order note so the team packs the gift. */
  orderNote: "PROMO: + LIBRENG Advantage by Iron Beak 50 mL (P599)",
} as const;

/** The free gift for this product + quantity, or null. */
export function freeGiftFor(productId: string | null | undefined, qty: number | null | undefined) {
  if (!FREE_GIFT.active) return null;
  return productId === FREE_GIFT.productId && qty === FREE_GIFT.qty ? FREE_GIFT : null;
}
