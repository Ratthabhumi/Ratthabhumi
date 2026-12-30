"""Draw the moving system map and the details button: python3 tools/system_map.py <Portfolio checkout> assets/notes

Needs fonttools and brotli, and in the Portfolio checkout: npm ci && npm i --no-save @fontsource/jetbrains-mono
The text is tools/system-map.csv. Letters are drawn as shapes, so the SVG needs no font file.
Each map is written twice: moving, and still for people who turn animation off.
"""
import csv
import sys
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

site, out = map(Path, sys.argv[1:3])
ROYAL, NAVY, ICE, SKY, SOFT, GREEN = "#1f3fe0", "#0b1538", "#e4eaff", "#8fa8ff", "#9db0ea", "#5cd69a"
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

heads, *rows = csv.reader((Path(__file__).parent / "system-map.csv").open())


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


def arrow(x, y, colour):
    """An arrow 18 wide, centred on x, at half the height of a lowercase letter above the baseline y."""
    return f'<path d="M{x - 9} {y - 4.5}H{x + 8}M{x + 3.5} {y - 9}L{x + 8} {y - 4.5}L{x + 3.5} {y}" fill="none" stroke="{colour}" stroke-width="1.5"/>'


def tick(x, y, colour):
    return f'<path d="M{x} {y - 5}l4 4l7 -8" fill="none" stroke="{colour}" stroke-width="2"/>'


def draw(small, moving):
    """Every column, arrow and proof has one fixed x, so nothing depends on spaces or text length."""
    if small:
        w, left, size, step = 400, 20, 14, 112
        first, arrows, second = 44, (28, 184), 204  # two text columns, with an arrow before each
        h = 48 + step * len(rows) + 4
    else:
        w, left, size, step = 880, 24, 13, 46
        cols, arrows = (130, 265, 408, 543, 694), (248, 391, 526, 677)
        h = 48 + 44 + step * len(rows) + 2
    still, runs = [], []

    def run(row, y, words=(), points=(), proof=None):
        """One line of the map: text at fixed columns, arrows between them, and the proof in green."""
        def paint(text, line, good):
            return ("".join(TEXT.draw(x, y, t, size, text) for x, t in words) + "".join(arrow(x, y, line) for x in points)
                    + (tick(proof[0], y, good) + TEXT.draw(proof[0] + 20, y, proof[1], size, good) if proof else ""))
        x, text = (proof[0], proof[1]) if proof else max(words)
        end = x + (20 if proof else 0) + TEXT.width(text, size) + 2
        start = min([x for x, _ in words] + [x - 9 for x in points] + ([proof[0]] if proof else [])) - 1
        runs.append((row, start, y, end - start, paint(SOFT, "#5069c4", "#4d8f86"), paint("#fff", SKY, GREEN)))

    for r, (name, *cell) in enumerate(rows):
        if small:
            top = 48 + r * step
            if r:
                still.append(f'<path d="M{left} {top + .5}H{w - left}" stroke="#1d2f6d"/>')
            still.append(BOLD.draw(left, top + 29, name, 15, ICE))
            run(r, top + 52, [(first, cell[0]), (second, cell[1])], [arrows[1]])
            run(r, top + 74, [(first, cell[2]), (second, cell[3])], arrows)
            run(r, top + 96, proof=(first, cell[4]))
        else:
            top = 48 + 44 + r * step
            still.append(f'<path d="M{left} {top + .5}H{w - left}" stroke="#1d2f6d"/>')
            still.append(BOLD.draw(left, top + 28, name, 14, ICE))
            run(r, top + 28, list(zip(cols, cell[:4])), arrows, (cols[4], cell[4]))
    if not small:
        still += [TEXT.draw(x, 48 + 28, t, size, SKY) for x, t in zip((left, *cols), heads)]

    total = sum(line[3] for line in runs)
    clock, body = 0.3, ""
    for n, (r, x, y, length, dim, lit) in enumerate(runs):
        if not moving:
            body += lit
            continue
        spend = 7.6 * length / total
        body += dim + sweep(n, clock, clock + spend, x, y - 17, round(length, 1), 25, lit)
        clock += spend + (0.12 if n + 1 < len(runs) and runs[n + 1][0] != r else 0)
    title = "System map"
    bar = (f'<path fill="{ROYAL}" d="M0 0H{w}V48H0z"/>' + BOLD.draw(left, 30, title, 15, "#fff")
           + TEXT.draw(left + BOLD.width(title, 15) + 18, 30, "input to evidence", 14, "#c6d3ff"))
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><path fill="{NAVY}" d="M0 0H{w}V{h}H0z"/>'
           f'{bar}{"".join(still)}{body}<path d="M1 1H{w - 1}V{h - 1}H1z" fill="none" stroke="{ROYAL}" stroke-width="2"/></svg>\n')
    (out / f"system-map{'-small' if small else ''}{'' if moving else '-still'}.svg").write_text(svg)


for small in (False, True):
    for moving in (True, False):
        draw(small, moving)

label = "EXPLORE TECHNICAL DETAILS"
w = round(BOLD.width(label, 14)) + 60
(out / "details.svg").write_text(
    f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="36" viewBox="0 0 {w} 36"><rect width="{w}" height="36" rx="6" fill="{ROYAL}"/>'
    f'{BOLD.draw(16, 23, label, 14, "#fff")}<path d="M{w - 30} 15.5l6 6l6 -6" fill="none" stroke="#fff" stroke-width="2.25"/></svg>\n')
