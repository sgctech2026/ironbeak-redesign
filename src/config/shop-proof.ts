/**
 * Shop page proof that still needs real material from the owner.
 * Leave a list empty until the real files exist: empty sections are
 * hidden on the live site and shown as dashed placeholders only in dev.
 */

/** Customer testimonial videos, portrait 9:16, with the customer's permission. */
export type TestimonialVideo = { src: string; poster?: string; name?: string };
const VIDEO_CDN = "https://ironbeakphilippines.b-cdn.net/customervideo";
export const TESTIMONIAL_VIDEOS: TestimonialVideo[] = [1, 2, 3, 4, 5, 6, 7].map((n) => ({
  src: `${VIDEO_CDN}/${n}.mp4`,
}));

/** Messenger review graphics (square, 1080×1080), from the owner's CDN. */
const REVIEW_CDN = "https://ironbeakphilippines.b-cdn.net/customerreview";
export const MESSENGER_SHOTS: string[] = [
  `${REVIEW_CDN}/79.webp`,
  `${REVIEW_CDN}/Bernard%20Camacho.webp`,
  `${REVIEW_CDN}/Carlos%20Pariol.webp`,
  `${REVIEW_CDN}/Denolan%20Rogie.webp`,
  `${REVIEW_CDN}/Eduardo%20Muyco%20III.webp`,
  `${REVIEW_CDN}/Jeffrey%20Timtim%20Abarquez.webp`,
  `${REVIEW_CDN}/Jeric%20Ramirez.webp`,
  `${REVIEW_CDN}/Joey%20Dela%20Torre.webp`,
  `${REVIEW_CDN}/John%20Martin%20Sumbileng%20Sangasa.webp`,
  `${REVIEW_CDN}/Jose%20Jonathan.webp`,
  `${REVIEW_CDN}/Lino%20Burlat.webp`,
  `${REVIEW_CDN}/Moises%20Junio.webp`,
  `${REVIEW_CDN}/Prospero%20Jimenez.webp`,
  `${REVIEW_CDN}/Ralph%20Sebastian%20Puertojr.webp`,
  `${REVIEW_CDN}/Ric%20Ymbol.webp`,
  `${REVIEW_CDN}/Rodelyn%20Yabo.webp`,
  `${REVIEW_CDN}/Ruben%20Paloga.webp`,
  `${REVIEW_CDN}/Thepz%20Castilla.webp`,
  `${REVIEW_CDN}/Tungpalan%20Almonte%20Dan.webp`,
  `${REVIEW_CDN}/Victorio%20Oncepido.webp`,
];

/**
 * The owner's real guarantee policy. Keep null until confirmed.
 * Only promise what the shop will honour (e.g. damaged or wrong item replaced);
 * never promise results in a fight.
 */
export type Guarantee = { title: string; text: string; steps?: string[] };
export const GUARANTEE: Guarantee | null = null;

/** Shown only during development, so the layout can be reviewed before content arrives. */
export const SHOW_PROOF_PLACEHOLDERS = import.meta.env.DEV;

/** Customer photos for the home "Mga Litrato Mula sa Community" strip (shown as 3:4 portrait cards). */
const CUSTOMER_IMAGE_CDN = "https://ironbeakphilippines.b-cdn.net/customerimage";
export const COMMUNITY_PHOTOS: string[] = [
  "6",
  "image%20%209",
  ...Array.from({ length: 14 }, (_, i) => `image%20(${34 + i})`),
  "image%201",
  "image%2010",
  "image%2011",
  "image%2012",
  "image%2013",
  "image%2014",
  "image%2015",
  "image%202",
  "image%203",
  "image%205",
  "image%207",
  "image%208",
].map((name) => `${CUSTOMER_IMAGE_CDN}/${name}.webp`);
