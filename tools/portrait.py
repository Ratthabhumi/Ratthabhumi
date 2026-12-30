"""Portrait photo to text: python3 tools/portrait.py <portrait.png> tools/terminal/portrait.txt (needs Pillow)."""
import sys

from PIL import Image, ImageFilter, ImageOps

COLS, ROWS = 96, 66
RAMP = " :;-=+*#%@"

photo = Image.open(sys.argv[1]).convert("RGBA")
alpha = photo.getchannel("A")
flat = Image.new("RGB", photo.size)
flat.paste(photo, mask=alpha)
left, top, right, _ = alpha.point(lambda a: 255 * (a > 128)).getbbox()
# Head and shoulders. A character cell is 3.6 by 6 pixels in terminal.js.
middle = (left + right) // 2
width = int((right - left) * 0.62)
box = (middle - width // 2, top - 12, middle + width // 2, top - 12 + int(width * ROWS * 6 / 3.6 / COLS))
grey = ImageOps.autocontrast(flat.crop(box).convert("L"), cutoff=1)
small = grey.resize((COLS, ROWS), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.5, 120, 0))
mask = alpha.crop(box).resize((COLS, ROWS), Image.LANCZOS)
lines = []
for y in range(ROWS):
    line = ""
    for x in range(COLS):
        if mask.getpixel((x, y)) < 128:
            line += " "
        else:  # keep dark hair and shirt visible on a dark screen
            level = (small.getpixel((x, y)) / 255) ** 0.9
            line += RAMP[max(1, round(level * (len(RAMP) - 1)))]
    lines.append(line.rstrip())
with open(sys.argv[2], "w") as out:
    out.write("\n".join(lines) + "\n")
