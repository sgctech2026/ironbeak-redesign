/**
 * Products page heading: a problem question that hooks the buyer, then the
 * product as the answer. "Suporta" wording only: no cure or win claims.
 */
export const PRODUCT_HOOKS: Record<string, { question: string; answer: string }> = {
  "power-on": {
    question: "Mahina kumain? Payat? Naglulugon?",
    answer: "Gumamit ng Power On.",
  },
  "gamefowl-drops": {
    question: "Mabilis mapagod? Lutang sa laban?",
    answer: "Ipatak ang Iron Beak Drops.",
  },
  combo: {
    question: "Gusto mo ng kumpletong programa?",
    answer: "Power On + Iron Beak Drops.",
  },
  advantage: {
    question: "Huling 7 araw na bago ang laban?",
    answer: "Ihanda gamit ang Advantage.",
  },
};
