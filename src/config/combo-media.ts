/**
 * Combo (Drops + Power ON) featured media videos.
 * Reuses the EXACT same asset paths already used by the Iron Beak Drops
 * and Power ON product pages — no new uploads, no duplicated files.
 */
export type GalleryVideo = { src: string; poster?: string };

const DROPS = "https://ironbeakphilippines.b-cdn.net/CRO%20Page/IronBeak%20Drops";
const PO = "https://ironbeakphilippines.b-cdn.net/CRO%20Page/Power%20On";

export const COMBO_GALLERY_VIDEOS: GalleryVideo[] = [
  // Iron Beak Drops — huling dalawang video (3rd at 4th)
  { src: `${DROPS}/Featured%20Videos/3.mp4`, poster: `${DROPS}/IRON%20BEAK%20DROPS.png` },
  { src: `${DROPS}/Featured%20Videos/4.mp4`, poster: `${DROPS}/IBD%20FORMULATION.png` },
  // Power ON — pinakahuling video
  { src: `${PO}/Featured%20Photos/PO%203%20(1).mp4`, poster: `${PO}/POWER%20ON.png` },
];

export const GALLERY_VIDEOS_BY_SLUG: Record<string, GalleryVideo[]> = {
  combo: COMBO_GALLERY_VIDEOS,
};
