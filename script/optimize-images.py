#!/usr/bin/env python3
"""
Сайтын зургуудын WebP хувилбарыг attached_assets/webp/ дотор үүсгэнэ (эх файлд хүрэхгүй).
Ажиллуулах: python3 script/optimize-images.py   (pip install pillow)

Шинэ зураг нэмсэн бол дахин ажиллуулна. WebP байхгүй зураг сайтад эх хувиараа гарна.
"""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent / "attached_assets"
OUT = ROOT / "webp"
MAX_SIDE = 1920
QUALITY = 78

DIRS = ["hero", "gallery/birds", "gallery/nomadic", "gallery/Winter",
        "comic/episode-01", "comic/episode-02", "comic/episode-03", "comic/episode-04"]

# slug → эх зураг. Картын жижиг (800px) хувилбар.
TOURS = {
    "summer-fishing": "freshwater-fishing-hero-1920.jpg",
    "winter-ice-fishing": "01_winter_camp_sunrise.png",
    "wildlife-photography": "bird-photography-hero-1920.jpg",
    "nomadic-culture": "nomadic-culture-hero-1920.jpg",
    "horseback-nomadic": "horseback-nomadic-hero.jpg",
    "winter-hunting": "winter-hunting-hero.png",
}
# Том WebP хувилбаргүй байсан hero зургууд
HEROES = ["winter-ice-fishing", "winter-hunting"]


def convert(src: Path, dst: Path, side: int, keep_if_smaller_only: bool) -> None:
    if dst.exists() and dst.stat().st_mtime >= src.stat().st_mtime:
        return
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im)
        im = im.convert("RGBA" if "A" in im.getbands() or "transparency" in im.info else "RGB")
        im.thumbnail((side, side), Image.LANCZOS)
        from io import BytesIO
        buf = BytesIO()
        im.save(buf, "WEBP", quality=QUALITY, method=5)
    if keep_if_smaller_only and buf.tell() >= src.stat().st_size:
        return
    dst.parent.mkdir(parents=True, exist_ok=True)
    dst.write_bytes(buf.getvalue())


for d in DIRS:
    for f in sorted((ROOT / d).iterdir()):
        if f.suffix.lower() in {".jpg", ".jpeg", ".png"}:
            convert(f, OUT / d / f"{f.name}.webp", MAX_SIDE, True)
for slug, name in TOURS.items():
    convert(ROOT / name, OUT / "cards" / f"{slug}.webp", 800, False)
for slug in HEROES:
    convert(ROOT / TOURS[slug], OUT / "tours" / f"{slug}.webp", MAX_SIDE, False)
print("done")
