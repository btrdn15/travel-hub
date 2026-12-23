/**
 * Gallery-ийн зургууд — attached_assets/gallery/<хавтас>/ доторх файлуудыг автоматаар уншина.
 *
 * Шинэ зураг нэмэх: тухайн хавтсанд (birds, nomadic, Winter) хуулахад л хангалттай.
 *   - gallery-order.json-д байхгүй (шинээр нэмсэн) зургууд хамгийн ДЭЭР гарна.
 *   - Дараа нь python3 script/optimize-images.py ажиллуулж WebP хувилбарыг үүсгэнэ.
 *   - Зургийг вэбэд тохирох хэмжээтэй (урт тал ~1600px, 1 MB-аас бага) JPG болгож хийнэ үү.
 *     40 MB-ийн эх файлууд сайтыг удаашруулна.
 *
 * Хасагдсан шувууны зургууд: attached_assets/gallery-archive/birds/ (сайтад гарахгүй).
 */
import galleryOrder from "./gallery-order.json";
import { preferWebp } from "./webp";

export type GalleryImage = {
  src: string;
  alt: string;
};

export type GalleryCategoryId = "birds" | "nomadic" | "winter";

type GlobMap = Record<string, string>;

const birdModules = import.meta.glob("@assets/gallery/birds/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
}) as GlobMap;

const nomadicModules = import.meta.glob("@assets/gallery/nomadic/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
}) as GlobMap;

const winterModules = import.meta.glob("@assets/gallery/Winter/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
}) as GlobMap;

const fileName = (path: string) => path.split("/").pop() ?? path;

/**
 * Дараалал: gallery-order.json-д байхгүй (шинэ) зургууд эхэнд (нэрээр),
 * дараа нь json-д бичсэн дарааллаар (хамгийн сүүлд нэмсэн нь эхэнд).
 */
function ordered(modules: GlobMap, known: readonly string[], altPrefix: string): GalleryImage[] {
  const byName = new Map(Object.entries(modules).map(([path, src]) => [fileName(path), preferWebp(path, src)]));
  const knownSet = new Set(known);
  const fresh = Array.from(byName.keys()).filter((n) => !knownSet.has(n)).sort();
  const names = [...fresh, ...known.filter((n) => byName.has(n))];
  return names.map((name, i) => ({ src: byName.get(name)!, alt: `${altPrefix} ${i + 1}` }));
}

export const GALLERY_IMAGES: Record<GalleryCategoryId, GalleryImage[]> = {
  // "Birds & Nature": 2026-12-23-нд Birds, Nature хоёрыг нэгтгэв. Байгалийн шинэ зургийг birds хавтсанд нэмнэ.
  birds: ordered(birdModules, galleryOrder.birds, "Шувууд ба байгаль"),
  nomadic: ordered(nomadicModules, galleryOrder.nomadic, "Нүүдэлчин ахуй"),
  winter: ordered(winterModules, galleryOrder.Winter, "Өвөл"),
};

export function getGalleryImages(categoryId: string): GalleryImage[] {
  return GALLERY_IMAGES[categoryId as GalleryCategoryId] ?? [];
}
