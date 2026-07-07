"""
Generates the app icon, adaptive-icon foreground, splash image, and favicon
for Magic Garden Pop — simple vector-style flower artwork drawn with
Pillow, matching the in-app color palette. No external image assets needed.
"""
from PIL import Image, ImageDraw
import math
import os

OUT_DIR = os.path.join(os.path.dirname(__file__))

SOIL_BG = (200, 230, 201)      # sproutlight equivalent bg
PETAL = (244, 143, 177)        # petalPink
CENTER = (255, 213, 79)        # sunYellow
STEM = (67, 160, 71)           # leafGreenDark
LEAF = (102, 187, 106)         # leafGreen


def draw_flower(size, bg_color=None, transparent=False, margin_ratio=0.18):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0) if transparent else bg_color)
    draw = ImageDraw.Draw(img)

    if not transparent and bg_color:
        draw.rectangle([0, 0, size, size], fill=bg_color)

    cx, cy = size / 2, size / 2 + size * 0.04
    r = size * (0.5 - margin_ratio)

    # Stem
    stem_w = max(2, int(size * 0.035))
    draw.line(
        [(cx, cy + r * 0.55), (cx, cy + r * 1.15)],
        fill=STEM,
        width=stem_w,
    )

    # Petals
    petal_r = r * 0.42
    petal_dist = r * 0.5
    for i in range(5):
        angle = math.radians(i * 72 - 90)
        px = cx + petal_dist * math.cos(angle)
        py = cy + petal_dist * math.sin(angle)
        bbox = [px - petal_r, py - petal_r * 1.25, px + petal_r, py + petal_r * 1.25]
        draw.ellipse(bbox, fill=PETAL)

    # Center
    center_r = r * 0.34
    draw.ellipse(
        [cx - center_r, cy - center_r, cx + center_r, cy + center_r],
        fill=CENTER,
    )

    return img


def make_icon():
    img = draw_flower(1024, bg_color=SOIL_BG, margin_ratio=0.16)
    img.convert("RGB").save(os.path.join(OUT_DIR, "icon.png"))
    print("Wrote icon.png")


def make_adaptive_icon():
    # Foreground only, transparent bg, smaller flower (Android safe zone).
    img = draw_flower(1024, transparent=True, margin_ratio=0.30)
    img.save(os.path.join(OUT_DIR, "adaptive-icon.png"))
    print("Wrote adaptive-icon.png")


def make_splash():
    img = draw_flower(1242, bg_color=(255, 248, 231), margin_ratio=0.32)
    img.convert("RGB").save(os.path.join(OUT_DIR, "splash.png"))
    print("Wrote splash.png")


def make_favicon():
    img = draw_flower(48, bg_color=SOIL_BG, margin_ratio=0.12)
    img.convert("RGB").save(os.path.join(OUT_DIR, "favicon.png"))
    print("Wrote favicon.png")


if __name__ == "__main__":
    make_icon()
    make_adaptive_icon()
    make_splash()
    make_favicon()
    print("All app icons/splash generated.")
