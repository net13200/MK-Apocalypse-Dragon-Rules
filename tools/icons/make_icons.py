"""Draw the app icons: an original design of a horizontal sword wrapped in lightning on maroon.
Usage: python3 tools/icons/make_icons.py  -> assets/*.png  (needs Pillow). Outputs are committed."""
import math
import os
import random

from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, "assets")
MAROON = (125, 29, 27)
DARK = (58, 10, 10)
GOLD = (224, 170, 69)
GOLD_DARK = (150, 100, 30)
STEEL = (214, 222, 230)
STEEL_DARK = (128, 138, 150)
GRIP = (92, 52, 28)
BOLT = (255, 232, 120)
BOLT_CORE = (255, 255, 240)


def background(S, rounded):
    im = Image.new("RGBA", (S, S))
    d = ImageDraw.Draw(im)
    for y in range(S):  # radial-ish: lighter centre band, darker edges
        t = abs(y / S - 0.5) * 2
        col = tuple(int(MAROON[k] * (1 - t * 0.55) + DARK[k] * t * 0.55) for k in range(3)) + (255,)
        d.line([(0, y), (S, y)], fill=col)
    if rounded:
        mask = Image.new("L", (S, S), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=255)
        im.putalpha(mask)
    return im


def bolt_path(x0, x1, yc, amp, seed, S):
    """A jagged horizontal lightning bolt from x0 to x1 around height yc."""
    rnd = random.Random(seed)
    pts, n = [], 7
    sign = rnd.choice([-1, 1])
    for i in range(n + 1):
        x = x0 + (x1 - x0) * (i + (rnd.uniform(-0.25, 0.25) if 0 < i < n else 0)) / n
        y = yc + (sign * rnd.uniform(0.55, 1) * amp if 0 < i < n else 0)
        sign = -sign
        pts.append((x, y))
    return pts


def sword_layer(S, scale):
    lay = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    c = S / 2
    L = S * 0.84 * scale           # overall length
    left = c - L / 2
    bw = S * 0.13 * scale         # blade width
    pr = bw * 0.55                 # pommel radius
    guard_x = left + L * 0.30
    grip_len = guard_x - (left + pr * 1.9)
    tip = left + L
    # blade (with a central ridge)
    d.polygon([(guard_x, c - bw / 2), (tip - bw * 1.2, c - bw / 2), (tip, c), (tip - bw * 1.2, c + bw / 2), (guard_x, c + bw / 2)], fill=STEEL)
    d.polygon([(guard_x, c), (tip - bw * 1.2, c), (tip, c), (tip - bw * 1.2, c + bw / 2), (guard_x, c + bw / 2)], fill=STEEL_DARK)
    d.line([(guard_x, c), (tip - bw, c)], fill=(245, 248, 252), width=max(1, int(S * 0.006)))
    # grip
    gx0 = guard_x - grip_len
    d.rounded_rectangle([gx0, c - bw * 0.42, guard_x, c + bw * 0.42], radius=bw * 0.2, fill=GRIP)
    for k in range(1, 5):
        x = gx0 + grip_len * k / 5
        d.line([(x, c - bw * 0.42), (x - bw * 0.25, c + bw * 0.42)], fill=(60, 32, 16), width=max(1, int(S * 0.008)))
    # crossguard
    gh = S * 0.40 * scale
    d.rounded_rectangle([guard_x - bw * 0.38, c - gh / 2, guard_x + bw * 0.12, c + gh / 2], radius=bw * 0.22, fill=GOLD)
    d.rounded_rectangle([guard_x - bw * 0.38, c, guard_x + bw * 0.12, c + gh / 2], radius=bw * 0.22, fill=GOLD_DARK)
    # pommel
    px = left + pr
    d.ellipse([px - pr, c - pr, px + pr, c + pr], fill=GOLD)
    d.ellipse([px - pr * 0.45, c - pr * 0.45, px + pr * 0.45, c + pr * 0.45], fill=MAROON)
    return lay, left, tip, bw


def lightning_layer(S, left, tip, bw):
    c = S / 2
    glow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    core = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    gd, cd = ImageDraw.Draw(glow), ImageDraw.Draw(core)
    bolts = [(left + (tip - left) * 0.33, tip - bw * 0.3, c, bw * 0.75, 7, 1.0),
             (left + (tip - left) * 0.38, tip - bw * 1.2, c, bw * 1.15, 22, 0.6)]
    for x0, x1, yc, amp, seed, wscale in bolts:
        pts = bolt_path(x0, x1, yc, amp, seed, S)
        gd.line(pts, fill=BOLT + (255,), width=int(S * 0.05 * wscale), joint="curve")
        cd.line(pts, fill=BOLT + (255,), width=int(S * 0.022 * wscale), joint="curve")
        cd.line(pts, fill=BOLT_CORE + (255,), width=max(1, int(S * 0.009 * wscale)), joint="curve")
        # small forks
        rnd = random.Random(seed + 1)
        for i in (2, 5):
            x, y = pts[i]
            fx, fy = x + rnd.uniform(0.04, 0.08) * S, y + rnd.choice([-1, 1]) * rnd.uniform(0.05, 0.09) * S
            cd.line([(x, y), ((x + fx) / 2, (y + fy) / 2 + rnd.uniform(-0.015, 0.015) * S), (fx, fy)],
                    fill=BOLT + (255,), width=max(1, int(S * 0.010 * wscale)), joint="curve")
    glow = glow.filter(ImageFilter.GaussianBlur(S * 0.03))
    a = glow.split()[3].point(lambda v: int(v * 0.85))
    glow.putalpha(a)
    return glow, core


def icon(size, maskable=False, rounded=True):
    S = size * 4  # supersample
    im = background(S, rounded and not maskable)
    scale = 0.78 if maskable else 1.0
    sword, left, tip, bw = sword_layer(S, scale)
    glow, core = lightning_layer(S, left, tip, bw)
    im.alpha_composite(glow)
    im.alpha_composite(sword)
    im.alpha_composite(core)
    if rounded and not maskable:  # keep the rounded corners clean after compositing
        mask = Image.new("L", (S, S), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=255)
        im.putalpha(mask)
    return im.resize((size, size), Image.LANCZOS)


os.makedirs(OUT, exist_ok=True)
for s in (192, 512):
    icon(s).save(os.path.join(OUT, f"icon-{s}.png"))
icon(512, maskable=True).save(os.path.join(OUT, "icon-maskable-512.png"))
icon(180, rounded=False).convert("RGB").save(os.path.join(OUT, "apple-touch-icon.png"))
icon(64).save(os.path.join(OUT, "favicon-64.png"))
print("icons written to assets/")
