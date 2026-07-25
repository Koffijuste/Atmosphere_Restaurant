"""
Optimize all images in public/images:
- Generate WebP (q=82) and AVIF (q=55) variants at multiple sizes
- Skip generation if the target file is already up to date
- Default sizes for responsive images
"""
import os
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "public" / "images"

# Sizes for responsive images (width in pixels)
SIZES = [640, 1024, 1600, 1920]

# Quality settings
WEBP_QUALITY = 82
AVIF_QUALITY = 55
JPEG_QUALITY = 85

# Hero gets bigger sizes
HERO_SIZES = [640, 960, 1280, 1920, 2560]


def optimize_one(src: Path) -> list[Path]:
    """Convert a single source image to WebP + AVIF at multiple sizes."""
    outputs: list[Path] = []
    try:
        with Image.open(src) as img:
            # Convert palette / RGBA → RGB for JPEG, keep for others
            base_name = src.stem
            sizes = HERO_SIZES if "hero" in base_name else SIZES

            for w in sizes:
                # Skip sizes larger than the source
                if w > img.width:
                    continue

                # WebP
                webp_path = src.with_name(f"{base_name}-{w}.webp")
                if not webp_path.exists() or webp_path.stat().st_mtime < src.stat().st_mtime:
                    resized = img.copy()
                    resized.thumbnail((w, 99999), Image.LANCZOS)
                    resized.save(webp_path, "WEBP", quality=WEBP_QUALITY, method=6)
                outputs.append(webp_path)

                # AVIF
                avif_path = src.with_name(f"{base_name}-{w}.avif")
                if not avif_path.exists() or avif_path.stat().st_mtime < src.stat().st_mtime:
                    resized = img.copy()
                    resized.thumbnail((w, 99999), Image.LANCZOS)
                    resized.save(avif_path, "AVIF", quality=AVIF_QUALITY)
                outputs.append(avif_path)

            # Also re-encode the original JPG a bit more aggressively
            # (skip — we want to preserve the original as a fallback)

    except Exception as e:
        print(f"  !! error processing {src.name}: {e}", file=sys.stderr)
    return outputs


def main() -> int:
    if not IMG_DIR.exists():
        print(f"Images dir not found: {IMG_DIR}", file=sys.stderr)
        return 1

    sources = sorted(IMG_DIR.glob("*.jpg"))
    if not sources:
        print("No JPG images found.")
        return 0

    print(f"Found {len(sources)} source images. Optimizing...")
    for src in sources:
        print(f"- {src.name} ({src.stat().st_size // 1024} KB)")
        outputs = optimize_one(src)
        for out in outputs:
            print(f"    -> {out.name} ({out.stat().st_size // 1024} KB)")

    # Cleanup test files
    for f in IMG_DIR.glob("test.*"):
        f.unlink()

    print("\nDone.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
