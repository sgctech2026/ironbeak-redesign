/**
 * Short how-to-use summaries, one per product, for the /how-to-use page.
 *
 * The numbers follow the printed usage card that ships with the products, but
 * the wording is our own short summary: the page should not read as a copy of
 * that card. Change a dose here only if the card changes.
 */

export type UsageStep = {
  /** Short verb, shown large. */
  title: string;
  /** The figure or detail to remember. */
  text: string;
};

export type UsageGuide = {
  slug: "power-on" | "gamefowl-drops" | "combo" | "advantage";
  tab: string;
  name: string;
  /** How it is given, in a few words. */
  method: string;
  steps: UsageStep[];
  /** One short line of caution. */
  caution: string;
};

export const USAGE_GUIDES: UsageGuide[] = [
  {
    slug: "power-on",
    tab: "Power On",
    name: "Power On",
    method: "Sa patuka",
    steps: [
      { title: "Sukatin", text: "1 kutsarita bawat manok" },
      { title: "Ihalo", text: "Sa bawat pakain ng patuka" },
      { title: "Ulitin", text: "Araw-araw, mula 4 na buwang gulang" },
    ],
    caution: "Huwag sosobra sa dami. Isara nang mahigpit ang bote.",
  },
  {
    slug: "gamefowl-drops",
    tab: "Iron Beak Drops",
    name: "Iron Beak Drops",
    method: "Sa bibig",
    steps: [
      { title: "Timbangin", text: "3 patak kung 1.7 kg pababa; 5 patak kung 1.8 kg pataas" },
      { title: "Ipatak", text: "Diretso sa bibig, araw-araw sa 7, 14 o 21 araw" },
      { title: "Pointing", text: "5 patak, 30 minuto bago lumaban" },
    ],
    caution: "Huwag ihalo sa inuming tubig. Para sa malusog na manok lamang. Normal kung dumilaw ang dumi dahil sa B-Complex.",
  },
  {
    slug: "combo",
    tab: "Combo",
    name: "Combo",
    method: "Patuka + bibig",
    steps: [
      { title: "Power On", text: "1 kutsarita sa patuka, araw-araw" },
      { title: "Drops", text: "3–5 patak sa bibig, sa 7, 14 o 21 araw bago laban" },
      { title: "Pointing", text: "5 patak ng Drops, 30 minuto bago lumaban" },
    ],
    caution: "Magkaiba ang paraan: sa patuka ang Power On, sa bibig ang Drops.",
  },
  {
    slug: "advantage",
    tab: "Advantage",
    name: "Advantage",
    method: "Sa patuka",
    steps: [
      { title: "Sukatin", text: "1 kutsara bawat manok" },
      { title: "Ihalo", text: "Sa patuka, isang beses araw-araw" },
      { title: "Kailan", text: "Sa huling 7 araw lang ng conditioning" },
    ],
    caution: "Huwag sobrahan. Para sa malusog at naka-condition na manok lamang. Mas maganda kung kasabay ng Power On.",
  },
];

/** Storage and safety rules that apply to every product. */
export const STORAGE_GUIDE = [
  { icon: "Snowflake", title: "Malamig at tuyong lugar", text: "Itago sa malamig at tuyong lugar." },
  { icon: "Sun", title: "Iwas sa araw", text: "Iwasan ang direktang sikat ng araw." },
  { icon: "Lock", title: "Isara nang mahigpit", text: "Isara nang mahigpit ang bote pagkatapos gamitin." },
  { icon: "Baby", title: "Ilayo sa mga bata", text: "Para sa hayop lamang. Ilayo sa mga bata." },
] as const;
