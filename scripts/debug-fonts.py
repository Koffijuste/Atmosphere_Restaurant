"""Debug helper: print all @font-face blocks from Google Fonts CSS."""
import re
import sys
import urllib.request

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15"
url = sys.argv[1] if len(sys.argv) > 1 else "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400&display=swap"

req = urllib.request.Request(url, headers={"User-Agent": UA})
with urllib.request.urlopen(req) as r:
    css = r.read().decode("utf-8")

print("--- blocks ---")
for m in re.finditer(r"@font-face\s*\{([^}]*)\}", css, re.DOTALL):
    block = m.group(1)
    family_m = re.search(r"font-family:\s*'([^']+)'", block)
    weight_m = re.search(r"font-weight:\s*(\d+)", block)
    range_m = re.search(r"unicode-range:\s*([^;]+);", block)
    family = family_m.group(1) if family_m else "?"
    weight = weight_m.group(1) if weight_m else "?"
    rng = range_m.group(1)[:60] if range_m else "?"
    print(f"family={family} weight={weight} range={rng}")
