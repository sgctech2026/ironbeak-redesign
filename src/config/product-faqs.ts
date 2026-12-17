import type { Faq } from "@/types/catalog";

/**
 * Product and how-to-use questions written from the owner's product sheets.
 * They live in code (not the faqs table) and are added after the database rows.
 * Support wording only: no cure, guarantee or "100% safe" claims.
 */
const ROWS: Array<Pick<Faq, "category" | "question" | "answer">> = [
  // Advantage
  {
    category: "product",
    question: "Para saan ang Advantage by Iron Beak?",
    answer:
      "Pang-finishing supplement ito para sa huling 7 araw ng conditioning. May Tongkat Ali, Shilajit, Glucose Monohydrate at Alpha GPC para suportahan ang lakas, enerhiya at sigla ng manok.",
  },
  {
    category: "usage",
    question: "Paano gamitin ang Advantage?",
    answer:
      "1 kutsara, ihalo sa patuka, isang beses araw-araw, sa huling 7 araw lang ng conditioning. Mas maganda kung kasabay ng Power On.",
  },
  {
    category: "usage",
    question: "Bakit 7 araw lang ang Advantage?",
    answer:
      "Hindi ito pang-araw-araw na maintenance. Ginawa ito para sa huling 7 araw ng conditioning, kaya sundin ang 7 araw na nasa label at huwag sobrahan ang dosage.",
  },
  {
    category: "product",
    question: "Pwede ba ang Advantage sa inahin o pang-araw-araw?",
    answer:
      "Hindi po. Para ito sa conditioning ng malulusog na panabong na manok bago ang laban, hindi sa regular na maintenance.",
  },
  {
    category: "order",
    question: "Paano umorder ng Advantage?",
    answer:
      "Sa ngayon, sa Messenger muna ang order ng Advantage. COD pa rin, bayad pagdating. Kasama rin ito nang libre kapag umorder ka ng 3 Iron Beak Drops sa ₱999.",
  },
  // Iron Beak Drops
  {
    category: "usage",
    question: "Paano gamitin ang Iron Beak Drops?",
    answer:
      "3 patak kung 1.7 kg pababa ang manok, 5 patak kung 1.8 kg pataas. Ipatak diretso sa bibig araw-araw sa 7, 14 o 21 araw bago ang laban. Sa pointing, 5 patak 30 minuto bago lumaban. Huwag ihalo sa inuming tubig.",
  },
  {
    category: "product",
    question: "Ano ang laman ng Iron Beak Drops?",
    answer:
      "Cordyceps Militaris, Panax Ginseng, Creatine, L-Citrulline, B-Complex at Electrolytes, para suportahan ang stamina, recovery at focus ng manok.",
  },
  {
    category: "usage",
    question: "Normal ba na dumilaw ang dumi habang gumagamit ng Iron Beak Drops?",
    answer:
      "Oo. Dahil sa B-Complex, puwedeng maging matingkad na dilaw ang dumi. Normal ito. Siguraduhing may sapat na inuming tubig ang manok at huwag sobrahan ang dosage.",
  },
  // Power On
  {
    category: "usage",
    question: "Paano gamitin ang Power On?",
    answer:
      "1 kutsarita (5 mL) o ½ kutsara sa bawat takal ng patuka, araw-araw. Sapat ito para sa isang manok. Mas mainam simulan sa 4 na buwang gulang.",
  },
  {
    category: "product",
    question: "Ano ang laman ng Power On?",
    answer:
      "Bitamina (A, D3, E, C at B-Complex), minerals (Iron, Copper, Zinc, Manganese, Selenium, Iodine), amino acids (Lysine at Methionine), probiotics, Biotin at Choline. Suporta ito sa buto, laman, balahibo, gana at tiyan ng manok.",
  },
  // Together
  {
    category: "usage",
    question: "Pwede bang pagsabayin ang Power On, Iron Beak Drops at Advantage?",
    answer:
      "Oo. Araw-araw ang Power On sa patuka. Ang Drops ay sa bibig sa 7, 14 o 21 araw bago ang laban. Ang Advantage ay sa patuka sa huling 7 araw lang.",
  },
];

export const PRODUCT_FAQS: Faq[] = ROWS.map((r, i) => ({
  ...r,
  id: -(i + 1),
  is_draft: false,
  sort_order: 1000 + i,
}));
