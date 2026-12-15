export type TipidTier = {
  qty: number;
  label: string;
  price: number;
  compareAt: number | null;
  perUnit: number | null;
  highlight?: boolean;
};

export type TipidBundle = {
  slug: string;
  name: string;
  label: string;
  unit: string;
  vsSeparate?: boolean;
  tiers: TipidTier[];
};

export const TIPID_BUNDLES: TipidBundle[] = [
  {
    slug: "gamefowl-drops",
    name: "Iron Beak Gamefowl Drops",
    label: "IRON BEAK GAMEFOWL DROPS",
    unit: "bote",
    tiers: [
      { qty: 1, label: "1 Bote", price: 499, compareAt: null, perUnit: null },
      { qty: 2, label: "2 Bote", price: 699, compareAt: null, perUnit: 350 },
      { qty: 3, label: "3 Bote", price: 999, compareAt: null, perUnit: 333, highlight: true },
      { qty: 6, label: "6 Bote", price: 1998, compareAt: null, perUnit: 333 },
      { qty: 9, label: "9 Bote", price: 2998, compareAt: null, perUnit: 333 },
    ],
  },
  {
    slug: "power-on",
    name: "Power On",
    label: "POWER ON",
    unit: "bote",
    tiers: [
      { qty: 1, label: "1 Bote", price: 399, compareAt: null, perUnit: null },
      { qty: 2, label: "2 Bote", price: 649, compareAt: 798, perUnit: 325, highlight: true },
      { qty: 3, label: "3 Bote", price: 949, compareAt: 1197, perUnit: 316 },
    ],
  },
  {
    slug: "combo",
    name: "Combo: Drops + Power On",
    label: "COMBO: DROPS + POWER ON",
    unit: "set",
    vsSeparate: true,
    tiers: [
      { qty: 1, label: "1 Set", price: 699, compareAt: null, perUnit: null, highlight: true },
      { qty: 2, label: "2 Set", price: 1349, compareAt: 1796, perUnit: 675 },
      { qty: 3, label: "3 Set", price: 1999, compareAt: 2694, perUnit: 666 },
    ],
  },
];
