/** script/optimize-images.py-ийн үүсгэсэн WebP хувилбарууд */
const modules = import.meta.glob("@assets/webp/**/*.webp", { eager: true, import: "default" }) as Record<string, string>;

const byKey = new Map(Object.entries(modules).map(([path, src]) => [path.split("/webp/").pop()!, src]));

/** glob-ийн зам (…/attached_assets/gallery/birds/x.jpg) → WebP URL; байхгүй бол эх зураг */
export function preferWebp(path: string, original: string): string {
  return byKey.get(`${path.split("attached_assets/").pop()}.webp`) ?? original;
}

export const tourCardImage = (slug: string): string | undefined => byKey.get(`cards/${slug}.webp`);
export const tourHeroWebp = (slug: string): string | undefined => byKey.get(`tours/${slug}.webp`);
