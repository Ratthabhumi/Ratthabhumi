# Trims the 1px capture seam and writes each PNG in the folder as WebP. Needs Pillow.
import pathlib, sys
from PIL import Image

for f in pathlib.Path(sys.argv[1]).glob("*.png"):
    im = Image.open(f).convert("RGB")
    im.crop((0, 3, im.width, im.height - 3)).save(f.with_suffix(".webp"), quality=88, method=6)
    f.unlink()
