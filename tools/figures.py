"""Draw the README's chart and diagrams as SVG: python3 tools/figures.py <Portfolio checkout> assets

Needs matplotlib, fonttools and brotli, and `npm ci` in the Portfolio checkout for its fonts.
- deeptraffic.svg: tools/deeptraffic-week.json, the committed test forecasts joined with the public UCI counts.
- eims-flow*.svg: EIMS backend/domain/asset_registry/controller.py (import_offline_report) and
  backend/domain/analyzer/services/import_pipeline.py.
- chat-hand.svg: the public case study. The source code is private.
"""
import json
import re
import sys
import tempfile
from datetime import datetime, timedelta
from pathlib import Path

import matplotlib
matplotlib.use("svg")
import matplotlib.dates as mdates
import matplotlib.pyplot as plt
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from matplotlib import font_manager as fm
from matplotlib.lines import Line2D
from matplotlib.patches import Patch, Rectangle

site, out = map(Path, sys.argv[1:3])
ROYAL, INK, MIST, SKY, RED, SOFT = "#1f3fe0", "#0a1230", "#e8edfb", "#c6d3ff", "#d92d1a", "#465078"
STRIP = 16  # clear space under side pictures, because GitHub drops image margins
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
TITLE, TEXT, BOLD = font("src/assets/fonts/archivo-display.woff2"), font(anuphan, 450), font(anuphan, 650)


def canvas(w, h, strip=0):
    """A figure where one unit is one CSS pixel and y runs down."""
    fig = plt.figure(figsize=(w / 72, (h + strip) / 72))
    ax = fig.add_axes((0, 0, 1, 1))
    ax.set(xlim=(0, w), ylim=(h + strip, 0))
    ax.axis("off")
    ax.add_patch(Rectangle((0, 0), w, h, fc=MIST, ec="none"))
    return fig, ax


def save(fig, name, scale=1):
    """scale 2 doubles the natural size, for pictures that the README loads at 2x."""
    path = out / name
    fig.savefig(path, facecolor="none", metadata={"Date": None, "Creator": None})
    plt.close(fig)
    w, h = (round(v * 72 * scale) for v in fig.get_size_inches())
    svg = re.sub(r'width="[\d.]+pt" height="[\d.]+pt"', f'width="{w}" height="{h}"', path.read_text(), count=1)
    path.write_text("\n".join(line.rstrip() for line in svg.splitlines()) + "\n")


def box(ax, x, y, w, h, title, lines, check=False):
    ax.add_patch(Rectangle((x, y), w, h, fc="#fff", ec=RED if check else ROYAL, lw=2 if check else 1.25))
    top = y + h / 2 - 9 * len(lines)
    ax.text(x + 12, top, title, fontproperties=BOLD(14.5), color=RED if check else INK, va="center")
    for i, line in enumerate(lines, 1):
        ax.text(x + 12, top + 18 * i, line, fontproperties=TEXT(13), color=SOFT, va="center")


def zone(ax, x, y, w, h, label):
    ax.add_patch(Rectangle((x, y), w, h, fc="none", ec=SOFT, lw=1, ls=(0, (4, 3))))
    ax.text(x + 12, y + 17, label, fontproperties=BOLD(13), color=ROYAL, va="center")


def arrow(ax, *points, label=None, at=None, ha="center"):
    xs, ys = zip(*points)
    ax.plot(xs[:-1], ys[:-1], color=INK, lw=1.5, solid_joinstyle="miter")
    ax.annotate("", points[-1], points[-2], arrowprops=dict(arrowstyle="-|>,head_width=.28,head_length=.55", color=INK, lw=1.5, shrinkA=0, shrinkB=0))
    if label:
        ax.text(*at, label, fontproperties=TEXT(12.5), color=INK, va="center", ha=ha)


def deeptraffic():
    rows = json.loads((Path(__file__).parent / "deeptraffic-week.json").read_text())["hours"]
    time = [datetime.fromisoformat(r[0] + ":00") for r in rows]
    low, high, seen = ([r[k] if r[k] is not None else float("nan") for r in rows] for k in (1, 2, 3))
    miss = [i for i, (a, b, v) in enumerate(zip(low, high, seen)) if v < a or v > b]
    scored = sum(v == v and a == a for a, v in zip(low, seen))
    w, h = 400, 304
    fig, back = canvas(w, h, STRIP)
    back.text(16, 24, "Traffic against its forecast range", fontproperties=TITLE(18), color=INK, va="center")
    back.text(16, 45, "Vehicles per hour, I-94 westbound, 2017", fontproperties=TEXT(13), color=SOFT, va="center")
    total = h + STRIP
    ax = fig.add_axes((52 / w, (total - 226) / total, (w - 68) / w, 162 / total), facecolor="#fff")
    ax.fill_between(time, low, high, step="mid", color="#9db1fb", lw=0)
    ax.plot(time, seen, color=INK, lw=1.1)
    ax.plot([time[i] for i in miss], [seen[i] for i in miss], "o", color=RED, ms=4, mew=0)
    ax.set(xlim=(time[0], time[0] + timedelta(days=7)), ylim=(0, 7000), yticks=range(0, 7000, 2000))
    ax.yaxis.set_major_formatter(lambda v, _: f"{v:,.0f}")
    ax.xaxis.set_major_locator(mdates.DayLocator())
    ax.xaxis.set_major_formatter(mdates.DateFormatter(""))
    ax.grid(axis="both", color="#d5dbea", lw=.7)
    ax.set_axisbelow(True)
    ax.tick_params(length=0, pad=5)
    for side in ("top", "right", "left"):
        ax.spines[side].set_visible(False)
    ax.spines["bottom"].set_color(SOFT)
    for t in ax.get_yticklabels():
        t.set(fontproperties=TEXT(12), color=SOFT)
    for d in range(7):
        day = time[0] + timedelta(days=d)
        back.text(52 + (w - 68) * (d + .5) / 7, 238, f"{day.day} Dec", fontproperties=TEXT(12), color=SOFT, ha="center", va="center")
    key = [(Patch(color="#9db1fb", lw=0), "90% range"), (Line2D([], [], color=INK, lw=1.5), "Counted"),
           (Line2D([], [], color=RED, marker="o", ms=5, mew=0, ls=""), f"Outside: {len(miss)} of {scored} hours")]
    fig.legend(*zip(*key), prop=TEXT(12.5), labelcolor=INK, ncols=3, frameon=False, loc="center left", borderpad=0, borderaxespad=0,
               bbox_to_anchor=(16 / w, 1 - 272 / total), handlelength=1.3, handletextpad=.5, columnspacing=1.2)
    save(fig, "deeptraffic.svg", 2)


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


def chat_hand():
    fig, ax = canvas(400, 304, STRIP)
    ax.text(16, 24, "Nothing runs without my approval", fontproperties=TITLE(18), color=INK, va="center")
    box(ax, 16, 76, 92, 52, "ChatGPT", ["Asks"])
    zone(ax, 148, 44, 236, 244, "My PC")
    box(ax, 164, 76, 180, 52, "Control plane", ["Checks project, changes"])
    box(ax, 164, 140, 180, 48, "My approval", ["Typed here, or a grant"], check=True)
    box(ax, 164, 200, 180, 48, "Sandbox", ["Reaches one project"])
    ax.text(176, 269, "Every step is kept in an audit log", fontproperties=TEXT(12.5), color=SOFT, va="center")
    arrow(ax, (108, 92), (164, 92), label="job", at=(128, 82))
    arrow(ax, (164, 112), (108, 112), label="result", at=(128, 123))
    arrow(ax, (254, 128), (254, 140))
    arrow(ax, (254, 188), (254, 200))
    arrow(ax, (344, 224), (364, 224), (364, 102), (344, 102))
    save(fig, "chat-hand.svg", 2)


deeptraffic()
eims()
chat_hand()
