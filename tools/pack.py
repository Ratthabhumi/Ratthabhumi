"""Turn the rendered PNGs into WebP: python3 tools/pack.py <png folder> assets (needs Pillow)."""
import pathlib
import sys

from PIL import Image

source, target = map(pathlib.Path, sys.argv[1:3])
for png in sorted(source.glob("*.png")):
    image = Image.open(png).convert("RGBA")
    image.save(target / f"{png.stem}.webp", quality=88, method=6)
