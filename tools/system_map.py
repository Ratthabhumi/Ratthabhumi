"""Draw the moving system map and the blue details button: python3 tools/system_map.py <Portfolio checkout> assets/notes

Needs fonttools and brotli, and in the Portfolio checkout: npm ci && npm i --no-save @fontsource/jetbrains-mono
The text is tools/system-map.txt. Letters are drawn as shapes, so the SVG needs no font file.
Each map is written twice: moving, and still for people who turn animation off.
"""
import re
import sys
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

site, out = map(Path, sys.argv[1:3])
ROYAL, NAVY, ICE, SKY, SOFT = "#1f3fe0", "#0b1538", "#e4eaff", "#8fa8ff", "#9db0ea"
LOOP = 12  # seconds


class Face:
    def __init__(self, file):
        self.font = TTFont(site / file)
        self.glyphs, self.names = self.font.getGlyphSet(), self.font.getBestCmap()
        self.unit = self.font["head"].unitsPerEm

    def width(self, text, size):
        return sum(self.glyphs[self.names[ord(c)]].width for c in text) * size / self.unit

    def draw(self, x, y, text, size, fill):
        pen, k = SVGPathPen(self.glyphs, lambda v: f"{v:.1f}".rstrip("0").rstrip(".")), size / self.unit
        for c in text:
            glyph = self.glyphs[self.names[ord(c)]]
            glyph.draw(TransformPen(pen, (k, 0, 0, -k, x, y)))
            x += glyph.width * k
        return f'<path fill="{fill}" d="{pen.getCommands()}"/>'


mono = "node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-{}-normal.woff2"
TEXT, BOLD = Face(mono.format(400)), Face(mono.format(700))

lines = [l for l in (Path(__file__).parent / "system-map.txt").read_text().splitlines() if l.strip()]
heads = lines[0].split()
rows = [re.split(r"\s*->\s*", re.sub(r" +", "->", l.strip(), count=1)) for l in lines[1:]]


def sweep(n, start, end, x, y, w, h, body):
    """Light the text from left to right behind a cursor, hold it, then fade and start again."""
    a, b = start / LOOP, end / LOOP
    times = f"0;{a:.4f};{b:.4f};.96;1"
    timing = f'dur="{LOOP}s" repeatCount="indefinite"'
    return (f'<clipPath id="c{n}"><rect x="{x}" y="{y}" width="{w}" height="{h}">'
            f'<animate attributeName="width" values="0;0;{w};{w};{w}" keyTimes="{times}" {timing}/></rect></clipPath>'
            f'<g clip-path="url(#c{n})">{body}<animate attributeName="opacity" values="1;1;0" keyTimes="0;.96;1" {timing}/></g>'
            f'<rect x="{x}" y="{y + 4}" width="8" height="{h - 8}" fill="#fff" opacity="0">'
            f'<animate attributeName="x" values="{x};{x};{x + w};{x + w};{x + w}" keyTimes="{times}" {timing}/>'
            f'<animate attributeName="opacity" calcMode="discrete" values="0;1;0" keyTimes="0;{a:.4f};{b:.4f}" {timing}/></rect>')


def draw(small, moving):
    size = 14 if small else 13
    left = 16 if small else 20
    still, runs = [], []  # runs: x, baseline, parts (text or proof), one after another

    def parts(x, y, words, chip=False):
        """Text with its arrows, or a proof on blue. Gives the quiet and the lit drawing."""
        if chip:
            w = TEXT.width(words, size) + 20
            box = f'x="{x + .5}" y="{y - 17.5}" width="{w - 1:.1f}" height="25"'
            return w, (f'<rect {box} fill="none" stroke="#2c4193"/>' + TEXT.draw(x + 10, y, words, size, SOFT),
                       f'<rect {box} fill="{ROYAL}" stroke="{ROYAL}"/>' + TEXT.draw(x + 10, y, words, size, "#fff"))
        dim = lit = ""
        end = x
        for at, word in words:
            arrow = word == "->"
            dim += TEXT.draw(at, y, word, size, "#5069c4" if arrow else SOFT)
            lit += TEXT.draw(at, y, word, size, SKY if arrow else "#fff")
            end = at + TEXT.width(word, size)
        return end - x, (dim, lit)

    if small:
        w, step = 400, 116
        h = 48 + 14 + step * len(rows)
        for r, (name, *cell) in enumerate(rows):
            y = 48 + 32 + r * step
            still.append(BOLD.draw(left, y, name, 15, ICE))
            if r:
                still.append(f'<path d="M{left} {y - 25}H{w - left}" stroke="#1d2f6d"/>')
            char = TEXT.width("0", size)
            for n, words in enumerate(([cell[0], "->", cell[1]], ["->", cell[2], "->", cell[3]])):
                x, line = left, []
                for word in words:
                    line.append((x, word))
                    x += char * (len(word) + 1)
                runs.append((r, left, y + 24 + n * 21, *parts(left, y + 24 + n * 21, line)))
            runs.append((r, left, y + 73, *parts(left, y + 73, cell[4], True)))
    else:
        w, step = 880, 46
        h = 48 + 46 + step * len(rows) + 4
        cols = [138, 268, 404, 534, 694]
        still += [TEXT.draw(x, 48 + 32, t.capitalize(), size, SKY) for x, t in zip(cols, heads)]
        for r, (name, *cell) in enumerate(rows):
            y = 48 + 46 + 28 + r * step
            still.append(f'<path d="M{left} {y - 28.5}H{w - left}" stroke="#1d2f6d"/>')
            still.append(BOLD.draw(left, y, name, 14, ICE))
            line = []
            for k in range(4):
                line += [(cols[k], cell[k]), (cols[k + 1] - 24, "->")]
            runs.append((r, cols[0], y, *parts(cols[0], y, line)))
            runs.append((r, cols[4], y, *parts(cols[4], y, cell[4], True)))

    total = sum(run[3] for run in runs)
    clock, body = 0.3, ""
    for n, (r, x, y, length, (dim, lit)) in enumerate(runs):
        if not moving:
            body += lit
            continue
        spend = 7.6 * length / total
        body += dim + sweep(n, clock, clock + spend, x, y - 18, round(length, 1), 26, lit)
        clock += spend + (0.12 if n + 1 < len(runs) and runs[n + 1][0] != r else 0)
    title = "System map"
    bar = (f'<path fill="{ROYAL}" d="M0 0H{w}V48H0z"/>' + BOLD.draw(left, 30, title, 15, "#fff")
           + TEXT.draw(left + BOLD.width(title + "  ", 15), 30, "input to evidence", 14, "#c6d3ff"))
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><path fill="{NAVY}" d="M0 0H{w}V{h}H0z"/>{bar}{"".join(still)}{body}</svg>\n'
    (out / f"system-map{'-small' if small else ''}{'' if moving else '-still'}.svg").write_text(svg)


for small in (False, True):
    for moving in (True, False):
        draw(small, moving)

label = "View technical details"
w = round(BOLD.width(label, 13)) + 32
(out / "details.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="28"><path fill="{ROYAL}" d="M0 0H{w}V28H0z"/>{BOLD.draw(16, 18.5, label, 13, "#fff")}</svg>\n')
