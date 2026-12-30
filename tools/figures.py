"""Draw the EIMS diagram as SVG: python3 tools/figures.py <Portfolio checkout> assets

Needs matplotlib, fonttools and brotli, and `npm ci` in the Portfolio checkout for its fonts.
- eims-flow*.svg: EIMS backend/domain/asset_registry/controller.py (import_offline_report) and
  backend/domain/analyzer/services/import_pipeline.py.
"""
import re
import sys
import tempfile
from pathlib import Path

import matplotlib
matplotlib.use("svg")
import matplotlib.pyplot as plt
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from matplotlib import font_manager as fm
from matplotlib.patches import Rectangle

site, out = map(Path, sys.argv[1:3])
ROYAL, INK, PANEL, BACK, SOFT = "#3f5fff", "#e4eaff", "#14235a", "#0b1538", "#9db0ea"
plt.rcParams.update({"svg.hashsalt": "readme", "svg.fonttype": "path"})


def font(source, weight=None):
    face = TTFont(site / source)
    if weight:
        face = instantiateVariableFont(face, {"wght": weight})
    face.flavor = None
    # matplotlib names shared glyph outlines after the font, so two weights need two names.
    for record in face["name"].names:
        if record.nameID in (1, 4, 6, 16):
            record.string = f"{Path(source).stem}{weight or ''}".replace("-", "")
    path = Path(tempfile.mkdtemp()) / "font.ttf"
    face.save(path)
    return lambda px: fm.FontProperties(fname=path, size=px)


anuphan = "node_modules/@fontsource-variable/anuphan/files/anuphan-latin-wght-normal.woff2"
TEXT, BOLD = font(anuphan, 450), font(anuphan, 650)


def canvas(w, h):
    """A figure where one unit is one CSS pixel and y runs down."""
    fig = plt.figure(figsize=(w / 72, h / 72))
    ax = fig.add_axes((0, 0, 1, 1))
    ax.set(xlim=(0, w), ylim=(h, 0))
    ax.axis("off")
    ax.add_patch(Rectangle((0, 0), w, h, fc=BACK, ec="none"))
    return fig, ax


def save(fig, name, scale=1):
    """scale 2 doubles the natural size, for pictures that the README loads at 2x."""
    path = out / name
    fig.savefig(path, facecolor="none", metadata={"Date": None, "Creator": None})
    plt.close(fig)
    w, h = (round(v * 72 * scale) for v in fig.get_size_inches())
    svg = re.sub(r'width="[\d.]+pt" height="[\d.]+pt"', f'width="{w}" height="{h}"', path.read_text(), count=1)
    path.write_text("\n".join(line.rstrip() for line in svg.splitlines()) + "\n")


def box(ax, x, y, w, h, title, lines):
    ax.add_patch(Rectangle((x, y), w, h, fc=PANEL, ec=ROYAL, lw=1.25))
    top = y + h / 2 - 9 * len(lines)
    ax.text(x + 12, top, title, fontproperties=BOLD(14.5), color="#fff", va="center")
    for i, line in enumerate(lines, 1):
        ax.text(x + 12, top + 18 * i, line, fontproperties=TEXT(13), color=SOFT, va="center")


def zone(ax, x, y, w, h, label):
    ax.add_patch(Rectangle((x, y), w, h, fc="none", ec=SOFT, lw=1, ls=(0, (4, 3))))
    ax.text(x + 12, y + 17, label, fontproperties=BOLD(13), color=INK, va="center")


def arrow(ax, *points, label=None, at=None, ha="center"):
    xs, ys = zip(*points)
    ax.plot(xs[:-1], ys[:-1], color=INK, lw=1.5, solid_joinstyle="miter")
    ax.annotate("", points[-1], points[-2], arrowprops=dict(arrowstyle="-|>,head_width=.28,head_length=.55", color=INK, lw=1.5, shrinkA=0, shrinkB=0))
    if label:
        ax.text(*at, label, fontproperties=TEXT(12.5), color=INK, va="center", ha=ha)


def eims():
    fig, ax = canvas(720, 300)
    zone(ax, 16, 16, 190, 268, "Offline PC")
    box(ax, 32, 52, 158, 82, "USB auditor", ["Reads event logs,", "installs nothing"])
    box(ax, 32, 186, 158, 82, "JSON report", ["Saved on the", "USB drive"])
    arrow(ax, (111, 134), (111, 186))
    zone(ax, 246, 16, 458, 268, "EIMS server, no network link to the PC")
    box(ax, 262, 186, 126, 82, "Import API", ["Finds or adds", "the asset"])
    box(ax, 262, 52, 126, 82, "SHA-256 key", ["Skips events", "already saved"])
    box(ax, 412, 52, 126, 82, "PostgreSQL", ["Events and", "findings"])
    box(ax, 412, 186, 126, 82, "Analyzer", ["10 new events", "at most"])
    box(ax, 562, 52, 126, 82, "Dashboard", ["Each finding", "names its event"])
    arrow(ax, (190, 227), (262, 227), label="USB", at=(226, 216))
    arrow(ax, (325, 186), (325, 134))
    arrow(ax, (388, 93), (412, 93))
    arrow(ax, (450, 134), (450, 186), label="worst first", at=(444, 160), ha="right")
    arrow(ax, (500, 186), (500, 134), label="findings", at=(507, 160), ha="left")
    arrow(ax, (538, 93), (562, 93))
    save(fig, "eims-flow.svg", 2)

    fig, ax = canvas(360, 584)
    zone(ax, 12, 12, 336, 152, "Offline PC")
    box(ax, 28, 44, 144, 104, "USB auditor", ["Reads event", "logs, installs", "nothing"])
    box(ax, 200, 44, 132, 104, "JSON report", ["Saved on the", "USB drive"])
    arrow(ax, (172, 96), (200, 96))
    zone(ax, 12, 204, 336, 368, "EIMS server, no network link to the PC")
    box(ax, 200, 240, 132, 76, "Import API", ["Finds or adds", "the asset"])
    box(ax, 28, 240, 132, 76, "SHA-256 key", ["Skips events", "already saved"])
    box(ax, 28, 360, 132, 76, "PostgreSQL", ["Events and", "findings"])
    box(ax, 200, 360, 132, 76, "Analyzer", ["10 new events", "at most"])
    box(ax, 28, 480, 132, 76, "Dashboard", ["Each finding", "names its event"])
    arrow(ax, (266, 148), (266, 240), label="USB", at=(274, 184), ha="left")
    arrow(ax, (200, 278), (160, 278))
    arrow(ax, (94, 316), (94, 360))
    arrow(ax, (160, 384), (200, 384), label="worst first", at=(180, 348))
    arrow(ax, (200, 412), (160, 412), label="findings", at=(180, 449))
    arrow(ax, (94, 436), (94, 480))
    save(fig, "eims-flow-small.svg", 2)


eims()
