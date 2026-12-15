/** Official Iron Beak Philippines pages, as given by the owner. */
export const MAIN_FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61593719562418";
/** Opens a Messenger chat with the main account. */
export const MESSENGER_URL = "https://m.me/61593719562418";
export const SHOPEE_URL = "https://ph.shp.ee/JsRXH5su";
export const TIKTOK_URL = "https://www.tiktok.com/@ironbeakphilippines";
export const YOUTUBE_URL = "https://www.youtube.com/@IRONBEAKPH";

export type OfficialPage = { name: string; url: string; kind?: "youtube" };

export const OFFICIAL_FACEBOOK_PAGES: OfficialPage[] = [
  { name: "Iron Beak PH – Main Account", url: MAIN_FACEBOOK_URL },
  { name: "Iron Beak PH – Warriors", url: "https://www.facebook.com/IronBeakPHWarriors" },
  { name: "Iron Beak PH – Backyard", url: "https://www.facebook.com/IronBeakPHBackyard" },
  { name: "Iron Beak – Poultry Support", url: "https://www.facebook.com/IronBeakPoultry" },
  { name: "Iron Beak – Luzon Distributor", url: "https://www.facebook.com/IronBeakLuzon" },
  { name: "Iron Beak – Gamefarm Supplements", url: "https://www.facebook.com/IronBeakGamefarm" },
];

export const OFFICIAL_SHOPS: OfficialPage[] = [
  { name: "Shopee: Iron Beak PH", url: SHOPEE_URL },
  { name: "TikTok Shop: @ironbeakphilippines", url: TIKTOK_URL },
  { name: "YouTube: IRON BEAK PH", url: YOUTUBE_URL, kind: "youtube" },
];
