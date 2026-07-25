"""
Download Google Fonts (Latin subset only) for self-hosting.
We use a Safari user-agent so Google serves us woff2 with subsetted unicode-range.
Only the Latin basic block (U+0000-00FF + friends) is fetched since the site is FR-only.
"""
import re
import sys
import urllib.request
from pathlib import Path

UA = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 "
    "(KHTML, like Gecko) Version/17.0 Safari/605.1.15"
)
FONTS_DIR = Path(__file__).resolve().parent.parent / "public" / "fonts"
FONTS_DIR.mkdir(parents=True, exist_ok=True)

# Google Fonts CSS family slug → (weights, slug for filename)
FONT_SETS = [
    ("Cormorant Garamond", [400, 500, 600, 700], "cormorant-garamond"),
    ("Inter", [300, 400, 500, 600, 700], "inter"),
]

CSS_URL_TEMPLATE = "https://fonts.googleapis.com/css2?family={family_q}:wght@{weights}&display=swap"


def fetch_css(family_q: str, weights: list[int]) -> str:
    weights_str = ";".join(str(w) for w in weights)
    url = CSS_URL_TEMPLATE.format(family_q=family_q, weights=weights_str)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read().decode("utf-8")


def extract_latin_url(css: str, family: str, weight: int) -> str | None:
    block_re = re.compile(r"@font-face\s*\{([^}]*)\}", re.DOTALL)
    for m in block_re.finditer(css):
        block = m.group(1)
        if f"font-family: '{family}'" not in block:
            continue
        if f"font-weight: {weight}" not in block:
            continue
        # Latin basic block starts with U+0000-00FF
        if "U+0000-00FF" not in block:
            continue
        url_match = re.search(r"src:\s*url\((https://[^)]+\.woff2)\)", block)
        if url_match:
            return url_match.group(1)
    return None


def main() -> int:
    for family, weights, slug in FONT_SETS:
        print(f"-- {family} --")
        # URL form: family name with '+' instead of spaces
        family_q = family.replace(" ", "+")
        try:
            css = fetch_css(family_q, weights)
        except Exception as e:
            print(f"  !! failed to fetch CSS: {e}", file=sys.stderr)
            return 1

        for w in weights:
            url = extract_latin_url(css, family, w)
            if not url:
                print(f"  !! no Latin subset for weight {w}", file=sys.stderr)
                continue
            filename = f"{slug}-{w}.woff2"
            target = FONTS_DIR / filename
            if target.exists() and target.stat().st_size > 0:
                print(f"  {filename} already present ({target.stat().st_size // 1024} KB)")
                continue
            print(f"  -> {filename}", end="", flush=True)
            try:
                req = urllib.request.Request(url, headers={"User-Agent": UA})
                with urllib.request.urlopen(req, timeout=60) as resp:
                    target.write_bytes(resp.read())
                size_kb = target.stat().st_size // 1024
                print(f" ({size_kb} KB)")
            except Exception as e:
                print(f" !! {e}", file=sys.stderr)
    print("\nDone.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
