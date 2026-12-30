"""Turn the rendered PNGs into WebP: python3 tools/pack.py <png folder> assets (needs Pillow)."""
import pathlib
import sys

from PIL import Image

source, target = map(pathlib.Path, sys.argv[1:3])
for png in sorted(source.glob("*.png")):
    image = Image.open(png).convert("RGBA")
    if not png.stem.startswith("header"):
        # GitHub drops image margins, so a clear strip keeps text off the picture on phones.
        framed = Image.new("RGBA", (image.width, image.height + 32))
        framed.paste(image)
        image = framed
    image.save(target / f"{png.stem}.webp", quality=88, method=6)
