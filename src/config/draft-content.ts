// ============================================================
// ⚠️ DRAFT CONTENT — DO NOT SHIP TO PRODUCTION
// Every value flagged draft:true is UNVERIFIED and must be
// confirmed by the brand owner before launch.
// Pre-launch: run through PRELAUNCH_CHECKLIST below.
// ============================================================

export const DRAFT_MODE = true; // set false ONLY when all items verified

export const LOGO_URL =
  "https://ironbeakphilippines.b-cdn.net/Homepage/IronBeak%20Logo.png";

// Clean product visual for the home hero (bundle, transparent background).
// Rendered with object-contain — never stretched.
export const HERO_PRODUCT_IMAGE =
  "https://ironbeakphilippines.b-cdn.net/Homepage/BUNDLE%20TRANSPARENT.png";

// Coverflow carousel slides for the home hero.
// Rendered with object-contain — never stretched.
export const HERO_SLIDES = [
  {
    img: "/images/hero/power.webp",
    headline: "POWER ON — TIBAY NG PUNDASYON",
    description: "All-in-One daily liquid maintenance para sa kumpletong nutrisyon at matibay na pundasyon kahit 4 months pa lang.",
    volume: "120 mL",
    slug: "power-on",
  },
  {
    img: "/images/hero/drops.webp",
    headline: "IRON BEAK DROPS — TAPANG SA BAWAT LABAN",
    description: "Triple Edge Bio-Boost Formula na tumutulong sa stamina, focus, at recovery ng mga alaga nating warriors.",
    volume: "30 mL",
    slug: "gamefowl-drops",
  },
  {
    img: "/images/hero/bundle.webp",
    headline: "POWER ON + IRON BEAK DROPS — KUMPLETONG SUPORTA",
    description: "Kumpletong pangangalaga: pundasyon at boost sa iisang bundle.",
    volume: "SET",
    slug: "combo",
  },
  {
    img: "/images/hero/advantage.webp?v=2",
    headline: "ADVANTAGE — LAKAS SA HULING 7 ARAW",
    description: "Testosterone + Glucose Support para sa lakas, enerhiya at sigla ng manok sa huling 7 araw ng conditioning.",
    volume: "50 mL",
    slug: "advantage",
  },
];

export const BRAND = {
  name: "Iron Beak Philippines",
  shortName: "IRONBEAK",
  tagline: "Para sa tapang na hindi bumibitaw.",
  origin: "Made in Thailand", // VERIFIED
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  size: string;
  price: number | null;
  compareAt: number | null;
  draft: boolean;
  image: string | null;
  benefits: string[];
};

export const PRODUCTS: Product[] = [
  {
    id: "power-on-120",
    slug: "power-on",
    name: "Power On",
    subtitle: "All-in-1 Daily Feed Maintenance Liquid",
    size: "120 mL",
    price: 399,          // ⚠️ DRAFT
    compareAt: null,     // ⚠️ DRAFT
    draft: true,
    image: null,
    benefits: [
      "Pang-araw-araw na conditioning",
      "Suporta sa stamina at resistensya",
      "Tulong sa gana at bulto ng katawan",
    ],
  },
  {
    id: "ironbeak-drops-30",
    slug: "gamefowl-drops",
    name: "Iron Beak Drops",
    subtitle: "Triple Edge Bio-Boost Formula",
    size: "30 mL",
    price: null,         // ⚠️ DRAFT — CONFLICTING SOURCES (550 vs 1200)
    compareAt: null,
    draft: true,
    image: null,
    benefits: [
      "Suporta sa stamina at endurance",
      "Tulong sa mabilis na recovery",
      "Suporta sa focus at alertness",
    ],
  },
];

export type Bundle = {
  id: string;
  label: string;
  productId: string;
  qty: number;
  price: number;
  draft: boolean;
  highlight: boolean;
  ribbon?: string;
};

export const BUNDLES: Bundle[] = [
  { id: "po-1", label: "1 Bote", productId: "power-on-120", qty: 1, price: 399, draft: true, highlight: false },
  { id: "po-2", label: "2 Bote", productId: "power-on-120", qty: 2, price: 649, draft: true, highlight: true,  ribbon: "PINAKASULIT" },
  { id: "po-3", label: "3 Bote", productId: "power-on-120", qty: 3, price: 949, draft: true, highlight: false },
  { id: "combo", label: "Power On + Drops", productId: "combo", qty: 1, price: 699, draft: true, highlight: false, ribbon: "COMBO" },
];

// ⚠️ EMPTY BY DESIGN. Never invent reviews or UGC.
export const TESTIMONIALS: never[] = [];

// Marketing copy only — product/variant DATA now comes from the database.
export const BENEFITS_BY_SLUG: Record<string, string[]> = {
  "power-on": [
    "Pang-araw-araw na conditioning",
    "Suporta sa stamina at resistensya",
    "Tulong sa gana at bulto ng katawan",
  ],
  "gamefowl-drops": [
    "Suporta sa stamina at endurance",
    "Tulong sa mabilis na recovery",
    "Suporta sa focus at alertness",
  ],
  combo: [
    "Dalawang pormula sa isang order",
    "Power On sa araw-araw, Drops bago ang laban",
    "Mas sulit kaysa hiwalay na order",
  ],
};

export const UGC_IMAGES: never[] = [];

export const TRUST_BADGES = [
  { label: "COD Nationwide",    icon: "truck" },   // VERIFIED
  { label: "Bayad Pagdating",   icon: "wallet" },  // VERIFIED
  { label: "Made in Thailand",  icon: "globe" },   // VERIFIED
  { label: "Sariwa at Selyado", icon: "shield" },  // VERIFIED
] as const;

// ⚠️ BLOCKED CLAIMS — do NOT display anywhere until proof is provided:
// - "Veterinarian Approved"  (no endorsement doc)
// - "100% Natural"           (formula contains synthesized vitamins/minerals)
// - Any star rating, review count, or customer count
// - Any cure/treat/guaranteed-win language

export const LEGAL_DISCLAIMER =
  "Para sa hayop lamang. Ang produktong ito ay pandagdag-sustansya at hindi gamot. " +
  "Ang resulta ay maaaring mag-iba depende sa alaga, pagkain, at kondisyon.";

export const ANNOUNCEMENT = "7K+ Ka-IBgan · Sumali sa Sabungeros' Tribe";

export const PRELAUNCH_CHECKLIST = [
  "B1 — Confirm final LIVE price for every SKU",
  "B2 — Obtain cert/registration before showing any authority claim",
  "B3 — Load real testimonials + UGC images (no stock, no fabricated)",
  "B4 — Confirm hero product (Power On vs co-equal)",
  "B5 — Confirm exact SKU list for POS mapping",
  "Set DRAFT_MODE = false only after all above are cleared",
];

export const HERO_STATS = [
  { value: "7K+", caption: "Ka-IBgan", draft: false },
  { value: "THAILAND", caption: "Pinagmulan", draft: false },
  { value: "COD", caption: "Pilipinas", draft: false },
];

export const PROBLEM_SOLUTIONS = [
  { problem: "Mabilis mapagod, hingal agad", solution: "Suporta sa stamina at oxygen flow" },
  { problem: "Mabagal ang recovery", solution: "Tulong sa muscle recovery pagkatapos ng ensayo" },
  { problem: "Mahinang resistensya", solution: "Suporta sa immune system" },
  { problem: "Lutang, walang focus sa laban", solution: "Tulong sa alertness at reaction" },
  { problem: "Pumapangit ang balahibo", solution: "Biotin at amino acids para sa balahibo" },
  { problem: "Hindi pantay ang timbang", solution: "Suporta sa gana at bulto ng katawan" },
];

export const WHY_IRONBEAK = [
  {
    n: '01',
    problem: 'Mabilis Mapagod',
    problemDesc: 'Hinihingal agad, kaya humihina pagsapit ng ikalawang tama.',
    solution: 'Suporta sa Stamina',
    solutionDesc: 'Tumutulong panatilihin ang lakas mula umpisa hanggang dulo ng laban.'
  },
  {
    n: '02',
    problem: 'Mabagal Mag-Recover',
    problemDesc: 'Matagal bumalik sa dating sigla tuwing tapos ang ensayo o spar.',
    solution: 'Mas Mabilis na Recovery',
    solutionDesc: 'Tumutulong bumawi ang katawan para handa agad sa susunod na araw.'
  },
  {
    n: '03',
    problem: 'Madaling Magkasakit',
    problemDesc: 'Sipon, halak, at panghihina na dumarami tuwing malamig o umuulan.',
    solution: 'Suporta sa Resistensya',
    solutionDesc: 'Tumutulong sa depensa ng katawan laban sa pabago-bagong panahon.'
  },
  {
    n: '04',
    problem: 'Kulang sa Gana',
    problemDesc: 'Tamlay sa pagkain, kaya hindi umaabot sa sapat na sustansya araw-araw.',
    solution: 'Suporta sa Gana at Nutrisyon',
    solutionDesc: 'Tumutulong pasiglahin ang gana para mas kumpleto ang nakukuha.'
  },
  {
    n: '05',
    problem: 'Mahinang Katawan',
    problemDesc: 'Kulang sa bulto at tigas, kaya mahina ang dating sa timbangan.',
    solution: 'Suporta sa Lakas ng Katawan',
    solutionDesc: 'Tumutulong bumuo ng mas siksik at matibay na pangangatawan.'
  },
  {
    n: '06',
    problem: 'Kulang sa Focus',
    problemDesc: 'Mabagal tumugon at parang lutang sa gitna ng aksyon.',
    solution: 'Suporta sa Focus at Alertness',
    solutionDesc: 'Tumutulong mapanatiling gising at matalas ang tugon ng alaga mo.'
  },
];

export const KEY_ACTIVES = [
  { name: "Cordyceps Militaris", role: "Oxygen at Stamina", icon: "Sprout",   note: "Suporta sa oxygen uptake at endurance.", img: "/images/ingredients/cordyceps.webp" },
  { name: "Panax Ginseng",       role: "Focus",             icon: "Target",   note: "Suporta sa alertness at reaction.", img: "/images/ingredients/ginseng.webp" },
  { name: "Creatine",            role: "Lakas",             icon: "Dumbbell", note: "Suporta sa muscle recovery at power.", img: "/images/ingredients/creatine.webp" },
  { name: "L-Citrulline",        role: "Blood Flow",        icon: "Activity", note: "Suporta sa sirkulasyon ng dugo at endurance.", img: "/images/ingredients/citrulline.webp" },
  { name: "B-Complex",           role: "Enerhiya",          icon: "Zap",      note: "Suporta sa mas aktibong katawan at nerve function.", img: "/images/ingredients/bcomplex.webp" },
  { name: "Electrolytes",        role: "Hydration",         icon: "Droplets", note: "Suporta sa hydration at tamang paggana.", img: "/images/ingredients/electrolytes.webp" },
];

export const POWER_ON_ACTIVES = [
  { name: "Vitamins A, D3, E, C, K", role: "Immunity",     icon: "ShieldPlus", note: "Suporta sa resistensya at buto" },
  { name: "B-Complex",               role: "Enerhiya",     icon: "Zap",        note: "Tulong sa metabolismo at gana" },
  { name: "Lysine at Methionine",    role: "Muscle",       icon: "Dumbbell",   note: "Suporta sa laman at balahibo" },
  { name: "Trace Minerals",          role: "Bone at Dugo", icon: "Bone",       note: "Zinc, Iron, Copper, Selenium, Manganese" },
  { name: "Multi-Strain Probiotics", role: "Gut Health",   icon: "Sprout",     note: "Tulong sa digestion at absorption" },
  { name: "Biotin at Choline",       role: "Balahibo",     icon: "Feather",    note: "Suporta sa balahibo at atay" },
];

export type HowToUseEntry = {
  headline: string;
  steps: { label: string; text: string }[];
  warnings: string[];
  draft: boolean;
};

export const HOW_TO_USE: Record<string, HowToUseEntry> = {
  "power-on": {
    headline: "Paano Gamitin ang Power On",
    steps: [
      { label: "PRE-CON AT CONDITIONING", text: "Maglagay ng 1 kutsarita (5 mL) o ½ kutsara sa bawat takal ng patuka. Sapat ito para sa isang manok." },
      { label: "KAPAG MAY KARAMDAMAN", text: "Maghalo ng 4 na kutsarita (2 kutsara) sa bawat takal ng patuka sa loob ng 7 araw." },
      { label: "KAILAN MAGSISIMULA", text: "Mas mainam simulan sa 4 na buwang gulang na manok. Pwede rin sa poultry chickens." },
      { label: "TULOY-TULOY", text: "Ituloy ang paggamit para makita ang tunay na resulta." },
    ],
    warnings: [
      "Huwag sosobra sa inirerekomendang dosage.",
      "Para sa hayop lamang.",
      "Itago sa malamig at tuyong lugar, iwas sa sikat ng araw.",
      "Isara nang mahigpit ang bote pagkatapos gamitin.",
    ],
    draft: false,
  },
  "gamefowl-drops": {
    headline: "Paano Gamitin ang Iron Beak Drops",
    steps: [],
    warnings: [
      "Huwag sosobra sa inirerekomendang dosage.",
      "Para sa hayop lamang.",
      "Itago sa malamig at tuyong lugar, iwas sa sikat ng araw.",
    ],
    draft: true,
  },
};

export type FaqItem = { q: string; a: string; draft?: boolean };

export const PRODUCT_FAQ: FaqItem[] = [
  { q: "COD ba ito?", a: "Oo. Bayad ka lang pagdating ng padala. Walang bayad online." },
  { q: "Saan kayo nagpapadala?", a: "Buong Pilipinas, nationwide courier." },
  { q: "Ilang araw bago dumating?", a: "[To be confirmed — depende sa courier at lugar.]", draft: true },
  { q: "Pwede ba sa ibang manok, hindi lang panabong?", a: "Oo, pwede rin sa poultry chickens. Pareho ang proseso ng paggamit." },
  { q: "Gamot ba ito?", a: "Hindi. Ito ay pandagdag-sustansya (supplement), hindi gamot." },
];

export const PRODUCT_COMPARISON = {
  rows: [
    { label: "Gamit",       powerOn: "Pang-araw-araw na conditioning", drops: "Pang-performance at recovery" },
    { label: "Laki",        powerOn: "120 mL",                          drops: "30 mL" },
    { label: "Paraan",      powerOn: "Halo sa patuka",                  drops: "Dropper" },
    { label: "Pinakabagay", powerOn: "Araw-araw na alaga",              drops: "Bago at pagkatapos ng ensayo" },
    { label: "Pinagmulan",  powerOn: "Thailand",                        drops: "Thailand" },
  ],
  draft: false,
};

export const SHIPPING = {
  fee: 0,                    // ⚠️ DRAFT — shipping fee not yet confirmed
  feeLabel: "LIBRE",         // ⚠️ DRAFT
  draft: true,
  note: "Ang bayad sa padala ay maaaring magbago depende sa lugar.",
};

export const CHECKOUT_COPY = {
  headline: "I-ORDER MO NA",
  sub: "Punan lang ang form. Tatawagan ka namin para kumpirmahin bago ipadala.",
  codReassurance:
    "Walang bayad online. Bayad ka lang pagdating ng padala sa inyong bahay.",
};

export const THANKYOU_COPY = {
  headline: "SALAMAT! NATANGGAP NA NAMIN ANG ORDER MO.",
  sub: "Hindi pa ito tapos — may tatawag sa iyo mula sa amin para kumpirmahin bago namin ipadala.",
  callWindow: "Karaniwang tumatawag kami sa loob ng 24 oras.", // ⚠️ DRAFT — response time not yet confirmed
  callWindowDraft: true,
};

export const NEXT_STEPS = [
  { icon: "PhoneCall",    title: "TATAWAGAN KA NAMIN",  text: "May kokontak sa iyo para kumpirmahin ang order at address mo." },
  { icon: "PackageCheck", title: "IHAHANDA ANG PADALA", text: "Kapag kumpirmado na, ipapadala namin agad sa courier." },
  { icon: "Wallet",       title: "BAYAD PAGDATING",     text: "Ibigay lang ang bayad sa rider pagdating ng padala. Walang bayad online." },
] as const;

export const CONTACT_FALLBACK = {
  messengerUrl: "https://m.me/61593719562418", // Main Account (official pages list)
  phoneDisplay: "09974295564",             // VERIFIED
  phoneHref: "tel:09974295564" as string | null,
  draft: true,
};

export type FaqGroup = {
  id: string;
  title: string;
  icon: string;
  items: FaqItem[];
};

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "order",
    title: "ORDER AT PAGBABAYAD",
    icon: "ShoppingBag",
    items: [
      { q: "COD ba ito? Kailangan ko bang magbayad online?", a: "COD lang kami. Walang bayad online. Bayad ka lang pagdating ng padala sa inyong bahay." },
      { q: "Paano ako mag-oorder?", a: "Piliin ang produkto o bundle, punan ang order form, at ipadala. Tatawagan ka namin para kumpirmahin bago namin ipadala." },
      { q: "Tatawagan ba ako bago ipadala?", a: "Oo. May kokontak sa iyo para kumpirmahin ang order at address mo bago namin ihanda ang padala." },
      { q: "Pwede ko bang baguhin o kanselahin ang order ko?", a: "Pwede, basta sabihin mo lang kapag tumawag kami para kumpirmahin. Ipaalam agad kung may mali sa address o numero." },
      { q: "Magkano ang bayad sa padala?", a: "[Kokumpirmahin — depende sa lugar at courier.]", draft: true },
      { q: "May bundle discount ba?", a: "Oo, mas mura kada bote kapag bultuhan. Tingnan ang bundle deals sa page ng mga produkto.", draft: true },
    ],
  },
  {
    id: "delivery",
    title: "PADALA AT DELIVERY",
    icon: "Truck",
    items: [
      { q: "Saan kayo nagpapadala?", a: "Buong Pilipinas, sa pamamagitan ng nationwide courier." },
      { q: "Ilang araw bago dumating ang order ko?", a: "[Kokumpirmahin — depende sa courier at sa lugar mo.]", draft: true },
      { q: "Paano kung wala ako sa bahay pagdating ng rider?", a: "Karaniwang tumatawag muna ang rider. Maglagay ng pangalawang numero o landmark sa order form para mas madali kang makontak." },
      { q: "Paano ko malalaman kung nasaan na ang padala ko?", a: "[Kokumpirmahin — idadagdag ang paraan ng pag-track.]", draft: true },
    ],
  },
  {
    id: "product",
    title: "TUNGKOL SA PRODUKTO",
    icon: "Package",
    items: [
      { q: "Ano ang pagkakaiba ng Power On at Iron Beak Drops?", a: "Ang Power On ay para sa pang-araw-araw na conditioning, halo sa patuka. Ang Iron Beak Drops naman ay dropper, para sa suporta sa performance at recovery." },
      { q: "Gamot ba ito?", a: "Hindi. Ito ay pandagdag-sustansya (supplement), hindi gamot. Hindi ito para gamutin o pigilan ang anumang sakit." },
      { q: "Saan gawa ang produkto?", a: "Gawa sa Thailand, para sa gamefowl." },
      { q: "Pwede ba ito sa ibang manok, hindi lang panabong?", a: "Oo, pwede rin sa poultry chickens. Pareho ang proseso ng paggamit." },
      { q: "Ilang buwang gulang na manok pwedeng bigyan?", a: "Mas mainam simulan sa apat na buwang gulang pataas, para maagang masuportahan ang pundasyon habang lumalaki." },
      { q: "May side effect ba kapag sumobra?", a: "Huwag sosobra sa inirerekomendang dosage. Ang sobrang bitamina ay maaaring magdulot ng problema. Sundin lang ang nakasulat na dami." },
      { q: "Gaano katagal bago makita ang resulta?", a: "Nag-iiba-iba ito depende sa alaga, pagkain, at kondisyon. Ang tuloy-tuloy na paggamit ang mas mainam." },
    ],
  },
  {
    id: "usage",
    title: "PAGGAMIT AT IMBAK",
    icon: "Droplets",
    items: [
      { q: "Paano ihahalo sa patuka?", a: "Para sa Power On: isang kutsarita (5 mL) o kalahating kutsara sa bawat takal ng patuka, sapat para sa isang manok. Tingnan ang buong gabay sa page ng paggamit." },
      { q: "Pwede bang isabay sa ibang bitamina?", a: "[Kokumpirmahin — kumonsulta muna sa inyong beterinaryo bago paghaluin ang mga produkto.]", draft: true },
      { q: "Paano itago ang bote?", a: "Itago sa malamig at tuyong lugar, iwas sa direktang sikat ng araw. Isara nang mahigpit pagkatapos gamitin." },
      { q: "Gaano katagal bago ma-expire?", a: "[Kokumpirmahin — nakasulat sa bote ang petsa.]", draft: true },
    ],
  },
];

export const DOSAGE_TABLE = {
  headers: ["SITWASYON", "DAMI", "GAANO KADALAS"],
  rows: [
    { situation: "Pre-conditioning at conditioning", amount: "1 kutsarita (5 mL) o ½ kutsara", frequency: "Bawat takal ng patuka" },
    { situation: "May karamdaman ang manok", amount: "4 na kutsarita (2 kutsara)", frequency: "Bawat takal, sa loob ng 7 araw" },
  ],
  note: "Isang kutsarita ay katumbas ng 5 mL. Isang kutsarita ay sapat para sa isang manok o isang ulo.",
  productNote: "Ang gabay na ito ay para sa POWER ON. Ang dosage guide para sa Iron Beak Drops ay idadagdag pa.",
  draft: false,
};

export const USAGE_TIMELINE = [
  { phase: "4 NA BUWAN PATAAS", text: "Mainam nang simulan ang paggamit para maagang masuportahan ang pundasyon ng manok habang lumalaki." },
  { phase: "ARAW-ARAW",         text: "Ihalo sa patuka bilang bahagi ng pang-araw-araw na conditioning." },
  { phase: "TULOY-TULOY",       text: "Ang tuloy-tuloy na paggamit ang mas mainam kaysa paputol-putol." },
];

export const STORAGE_RULES = [
  { icon: "Snowflake", title: "Malamig at Tuyong Lugar", text: "Itago sa malamig at tuyong lugar." },
  { icon: "Sun", title: "Iwasan ang Direktang Araw", text: "Iwasan ang direktang sikat ng araw." },
  { icon: "Lock", title: "Isara nang Mahigpit", text: "Isara nang mahigpit ang bote pagkatapos gamitin." },
  { icon: "Ban", title: "Tamang Dosage", text: "Huwag sosobra sa inirerekomendang dosage." },
  { icon: "Baby", title: "Ilayo sa mga Bata", text: "Para sa hayop lamang. Ilayo sa mga bata." },
];

/** Swappable product visual for the "Paano Itago" storage section. */
export const STORAGE_IMAGE =
  "https://ironbeakphilippines.b-cdn.net/Homepage/BUNDLE%20TRANSPARENT(2).png";

export const ABOUT = {
  eyebrow: "TUNGKOL SA AMIN",
  headline: "IRON BEAK PHILIPPINES",
  intro:
    "Isang supplement brand para sa mga sabungerong Pilipino. Gawa sa Thailand, dala sa Pilipinas para sa alagang panabong.",
  introDraft: true,
  story: "[Kwento ng brand — idadagdag pa ng may-ari.]",
  storyDraft: true,
  foundedYear: null as number | null,
  founderName: null as string | null,
  officeAddress: null as string | null,
};

export const BRAND_VALUES = [
  { icon: "Zap",         title: "RELENTLESS", text: "Suporta para sa alagang hindi bumibitaw." },
  { icon: "Bird",        title: "PROUD",      text: "Nakaugat sa kultura ng sabong at pagka-Pilipino." },
  { icon: "ShieldCheck", title: "PREMIUM",    text: "Maingat na formulation at malinaw na paggamit." },
];

export const WHY_US = [
  { icon: "Globe",         title: "GAWA SA THAILAND", text: "Ini-import na formulation para sa gamefowl." },
  { icon: "Truck",         title: "COD NATIONWIDE",   text: "Padala sa buong Pilipinas, bayad pagdating." },
  { icon: "PhoneCall",     title: "MAY TAWAG MUNA",   text: "Kinukumpirma namin ang bawat order bago ipadala." },
  { icon: "MessageCircle", title: "MADALING KAUSAP",  text: "Message lang kami kung may tanong sa alaga mo." },
];

export type ContactChannel = {
  id: string;
  icon: string;
  label: string;
  value: string;
  href: string | null;
  note: string;
  primary: boolean;
  draft: boolean;
};

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: "messenger",
    icon: "MessageCircle",
    label: "FACEBOOK MESSENGER",
    value: "[Facebook Page — idadagdag]",
    href: null,
    note: "Pinakamabilis na paraan para makausap kami.",
    primary: true,
    draft: true,
  },
  {
    id: "phone",
    icon: "Phone",
    label: "TAWAG O TEXT",
    value: "09974295564",
    href: "tel:09974295564",
    note: "Para sa order at katanungan.",
    primary: false,
    draft: false,
  },
];

export const CONTACT_HOURS = {
  text: "[Oras ng pagsagot — idadagdag]",
  draft: true,
};

export const CONTACT_REASONS = [
  { icon: "ShoppingBag", title: "ORDER AT PRESYO",   text: "Tanong tungkol sa produkto, bundle, o presyo." },
  { icon: "Truck",       title: "PADALA",            text: "Status ng order o pagbabago sa address." },
  { icon: "Droplets",    title: "PAGGAMIT",          text: "Tanong sa tamang dami o paraan ng paghalo." },
  { icon: "Store",       title: "DEALER O RESELLER", text: "Interesado maging dealer o bumili nang bultuhan." },
];

export const PRODUCT_BLURBS: Record<string, string> = {
  "gamefowl-drops":
    "Ipatak bago at pagkatapos ng laban. Tulong sa tibay, focus at pagbawi ng lakas.",
  "power-on":
    "Ihalo lang sa patuka araw-araw. Para sa resistensya, gana at bulto.",
  combo: "Pang-araw-araw at pang-laban sa isang order. Mas tipid.",
};

export const PRODUCT_BENEFITS: Record<string, string[]> = {
  "gamefowl-drops": ["Tibay sa laban", "Mabilis makabawi", "Alerto at nakatutok"],
  "power-on": ["Malakas kumain", "Matibay ang resistensya", "Maganda ang bulto"],
  combo: ["Pang-araw-araw + pang-laban", "Isang order lang", "Mas tipid"],
};
