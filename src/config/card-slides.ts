const B = "https://ironbeakphilippines.b-cdn.net/CRO%20Page";

export const CARD_SLIDES_BY_SLUG: Record<string, string[]> = {
  "power-on": [
    `${B}/Power%20On/10%20(1).png`,
    `${B}/Power%20On/11%20(1).png`,
    `${B}/Power%20On/12%20(1).png`,
    `${B}/Power%20On/9%20(1).png`,
  ],
  "gamefowl-drops": [
    `${B}/IronBeak%20Drops/5.png`,
    `${B}/IronBeak%20Drops/6.png`,
    `${B}/IronBeak%20Drops/7.png`,
    `${B}/IronBeak%20Drops/8.png`,
  ],
  combo: [
    `${B}/Combo%20IB%20%2B%20PO/2.png`,
    `${B}/Combo%20IB%20%2B%20PO/3.png`,
    `${B}/Combo%20IB%20%2B%20PO/12.png`,
    `${B}/Combo%20IB%20%2B%20PO/9.png`,
  ],
};

export function slidesFor(slug: string, fallback?: string | null) {
  const list = CARD_SLIDES_BY_SLUG[slug];
  if (list?.length) return list;
  return fallback ? [fallback] : [];
}
