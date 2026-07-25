"""
Génère og-image.png (1200x630) à partir de og-image.svg.
Beaucoup de réseaux sociaux (Facebook, LinkedIn, Twitter/X en particulier)
n'affichent pas les SVG en OG image — un PNG bitmap est obligatoire.
On rasterise en pur Python via Pillow en redessinant le SVG à la main
(le design est simple : texte + ligne + dégradé).
"""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og-image.png"
W, H = 1200, 630

# Palette OKLCH approximée en RGB
BG = (10, 10, 10)  # #0a0a0a
GOLD_LIGHT = (212, 175, 55)  # #d4af37
GOLD_DARK = (160, 122, 44)  # #a07a2c
CREAM = (232, 217, 176)  # #e8d9b0
GREY = (154, 154, 154)  # #9a9a9a

# Tente plusieurs chemins de fonts système
FONT_CANDIDATES_SERIF = [
    "C:/Windows/Fonts/georgia.ttf",
    "C:/Windows/Fonts/garamond.ttf",
    "C:/Windows/Fonts/times.ttf",
]
FONT_CANDIDATES_SANS = [
    "C:/Windows/Fonts/segoeui.ttf",
    "C:/Windows/Fonts/arial.ttf",
]


def first_existing(paths: list[str]) -> str | None:
    for p in paths:
        if Path(p).exists():
            return p
    return None


def main() -> int:
    serif = first_existing(FONT_CANDIDATES_SERIF)
    sans = first_existing(FONT_CANDIDATES_SANS)
    if not serif or not sans:
        print("Missing system fonts", file=__import__("sys").stderr)
        return 1

    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)

    # --- ATMOSPHERE (serif, dégradé or, large tracking) ---
    f_title = ImageFont.truetype(serif, 110)
    f_sub = ImageFont.truetype(sans, 30)
    f_desc = ImageFont.truetype(sans, 24)

    # Texte avec "couleur" unie (Pillow ne gère pas le dégradé natif,
    # on prend la couleur moyenne gold_light/gold_dark)
    title = "ATMOSPHERE"
    sub = "RESTAURANT . ABIDJAN"
    desc = "Cuisine fusion asiatique gastronomique"

    def centered_x(text: str, font: ImageFont.FreeTypeFont) -> int:
        bbox = draw.textbbox((0, 0), text, font=font)
        return (W - (bbox[2] - bbox[0])) // 2

    # Title
    draw.text((centered_x(title, f_title), 230), title, font=f_title, fill=GOLD_LIGHT)
    # Sub
    draw.text((centered_x(sub, f_sub), 330), sub, font=f_sub, fill=CREAM)
    # Decorative line
    draw.line([(450, 410), (750, 410)], fill=GOLD_LIGHT, width=2)
    # Description
    draw.text((centered_x(desc, f_desc), 440), desc, font=f_desc, fill=GREY)

    img.save(OUT, "PNG", optimize=True)
    print(f"Wrote {OUT} ({OUT.stat().st_size // 1024} KB)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
