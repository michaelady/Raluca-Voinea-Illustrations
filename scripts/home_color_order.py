#!/usr/bin/env python3
"""Compute a deterministic home-page order from each illustration's dominant color.

Downscales each JPEG, drops near-white pixels and pale/black border pixels when
those look like a mat or scan edge, then runs a small k-means pass. Chromatic
works sort by hue (red through purple). Low-saturation or near-black works go
last. The committed result is src/home-order.json.
"""

from __future__ import annotations

import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]

HOME_WORKS = [
    {
        "id": "where-are-you-going-sweet-girl",
        "title": "Where are you going, sweet girl?",
        "tag": "tagBookCover",
        "src": "./artwork/instagram/02-where-are-you-going-sweet-girl.jpg",
        "file": "public/artwork/instagram/02-where-are-you-going-sweet-girl.jpg",
        "alt": "Where are you going, sweet girl?",
        "heroAltKey": "heroAlt",
        "heroAlt": "Where are you going, sweet girl? — book-cover illustration by Raluca Voinea of a child in a red cloak looking up at a wolf",
    },
    {
        "id": "torrevieja",
        "title": "We'll always have Torrevieja",
        "tag": "tagTravel",
        "src": "./artwork/instagram/03-we-ll-always-have-torrevieja.jpg",
        "file": "public/artwork/instagram/03-we-ll-always-have-torrevieja.jpg",
        "alt": "We'll always have Torrevieja",
    },
    {
        "id": "capybara-family",
        "title": "Capybara Family",
        "tag": "tagNature",
        "src": "./artwork/instagram/07-did-you-know-that-capybara-moms-rely-on-support-.jpg",
        "file": "public/artwork/instagram/07-did-you-know-that-capybara-moms-rely-on-support-.jpg",
        "alt": "Capybara Family",
    },
    {
        "id": "magnolia",
        "title": "Magnolia",
        "tag": "tagFloral",
        "src": "./artwork/instagram/09-did-you-know-that-magnolia-trees-with-their-anci.jpg",
        "file": "public/artwork/instagram/09-did-you-know-that-magnolia-trees-with-their-anci.jpg",
        "alt": "Magnolia",
    },
    {
        "id": "sweet-child",
        "title": "Sweet Child",
        "tag": "tagPortrait",
        "src": "./artwork/instagram/08-sweet-child.jpg",
        "file": "public/artwork/instagram/08-sweet-child.jpg",
        "alt": "Sweet Child",
    },
    {
        "id": "echos-within",
        "title": "The Echos Within",
        "tag": "tagBookCover",
        "src": "./artwork/instagram/12-hey.jpg",
        "file": "public/artwork/instagram/12-hey.jpg",
        "alt": "The Echos Within",
    },
    {
        "id": "my-muse",
        "title": "My Muse",
        "tag": "tagPortrait",
        "src": "./artwork/instagram/10-my-muse.jpg",
        "file": "public/artwork/instagram/10-my-muse.jpg",
        "alt": "My Muse",
    },
    {
        "id": "hilma-tribute",
        "title": "Hilma Tribute",
        "tag": "tagTribute",
        "src": "./artwork/hilma-tribute.jpg",
        "file": "public/artwork/hilma-tribute.jpg",
        "alt": "Hilma Tribute",
    },
    {
        "id": "coming-back",
        "title": "Coming Back",
        "tag": "tagNightValley",
        "src": "./artwork/coming-back.jpg",
        "file": "public/artwork/coming-back.jpg",
        "alt": "Coming Back",
    },
    {
        "id": "her-mind",
        "title": "Her Mind",
        "tag": "tagAtmosphere",
        "src": "./artwork/her-mind.jpg",
        "file": "public/artwork/her-mind.jpg",
        "alt": "Her Mind",
    },
    {
        "id": "silence",
        "title": "Silence",
        "tag": "tagPortrait",
        "src": "./artwork/silence.jpg",
        "file": "public/artwork/silence.jpg",
        "alt": "Silence",
    },
    {
        "id": "yayoi-tribute",
        "title": "Yayoi Tribute",
        "tag": "tagTribute",
        "src": "./artwork/yayoi-tribute.jpg",
        "file": "public/artwork/yayoi-tribute.jpg",
        "alt": "Yayoi Tribute",
    },
]


def rgb_to_hsv(r: int, g: int, b: int) -> tuple[float, float, float]:
    rf, gf, bf = r / 255, g / 255, b / 255
    mx, mn = max(rf, gf, bf), min(rf, gf, bf)
    delta = mx - mn
    hue = 0.0
    if delta:
        if mx == rf:
            hue = ((gf - bf) / delta) % 6
        elif mx == gf:
            hue = (bf - rf) / delta + 2
        else:
            hue = (rf - gf) / delta + 4
        hue *= 60
        if hue < 0:
            hue += 360
    sat = 0.0 if mx == 0 else delta / mx
    return hue, sat, mx


def sample_pixels(path: Path, max_side: int = 72) -> list[tuple[int, int, int, int, int, int, int]]:
    image = Image.open(path).convert("RGB")
    image.thumbnail((max_side, max_side))
    w, h = image.size
    pixels = []
    for y in range(h):
        for x in range(w):
            r, g, b = image.getpixel((x, y))
            pixels.append((r, g, b, x, y, w, h))
    return pixels


def is_near_white(r: int, g: int, b: int) -> bool:
    return r >= 242 and g >= 242 and b >= 242


def is_near_black(r: int, g: int, b: int) -> bool:
    return r <= 18 and g <= 18 and b <= 18


def usable_pixels(pixels):
    border = [p for p in pixels if p[3] < 2 or p[4] < 2 or p[3] >= p[5] - 2 or p[4] >= p[6] - 2]
    pale_border = sum(1 for p in border if is_near_white(*p[:3]) or is_near_black(*p[:3]))
    ignore_border = pale_border / max(1, len(border)) >= 0.45
    filtered = []
    for r, g, b, x, y, w, h in pixels:
        on_border = x < 2 or y < 2 or x >= w - 2 or y >= h - 2
        if ignore_border and on_border and (is_near_white(r, g, b) or is_near_black(r, g, b)):
            continue
        if is_near_white(r, g, b):
            continue
        filtered.append((r, g, b))
    return filtered if len(filtered) >= 24 else [(p[0], p[1], p[2]) for p in pixels]


def kmeans(pixels: list[tuple[int, int, int]], k: int = 4, rounds: int = 12):
    centers = [pixels[int((i + 0.5) * (len(pixels) / k))] for i in range(k)]
    assignment = [0] * len(pixels)
    for _ in range(rounds):
        for i, (r, g, b) in enumerate(pixels):
            best = 0
            best_dist = 10**12
            for c, (cr, cg, cb) in enumerate(centers):
                dist = (r - cr) ** 2 + (g - cg) ** 2 + (b - cb) ** 2
                if dist < best_dist:
                    best_dist = dist
                    best = c
            assignment[i] = best
        sums = [[0, 0, 0, 0] for _ in range(k)]
        for (r, g, b), c in zip(pixels, assignment):
            sums[c][0] += r
            sums[c][1] += g
            sums[c][2] += b
            sums[c][3] += 1
        for c in range(k):
            if sums[c][3]:
                centers[c] = (
                    round(sums[c][0] / sums[c][3]),
                    round(sums[c][1] / sums[c][3]),
                    round(sums[c][2] / sums[c][3]),
                )
    counts = [0] * k
    for c in assignment:
        counts[c] += 1
    clusters = []
    for i, (r, g, b) in enumerate(centers):
        clusters.append({"r": r, "g": g, "b": b, "count": counts[i], "share": counts[i] / len(pixels)})
    clusters.sort(key=lambda item: item["count"], reverse=True)
    return clusters


def dominant_color(path: Path) -> dict:
    clusters = kmeans(usable_pixels(sample_pixels(path)))
    chromatic = []
    for cluster in clusters:
        hue, sat, val = rgb_to_hsv(cluster["r"], cluster["g"], cluster["b"])
        if sat >= 0.16 and val >= 0.12 and cluster["share"] >= 0.12:
            chromatic.append((cluster, hue, sat, val))
    if chromatic:
        cluster, hue, sat, val = chromatic[0]
    else:
        cluster = clusters[0]
        hue, sat, val = rgb_to_hsv(cluster["r"], cluster["g"], cluster["b"])
    return {
        "hex": "#{:02x}{:02x}{:02x}".format(cluster["r"], cluster["g"], cluster["b"]),
        "hue": round(hue, 1),
        "saturation": round(sat, 3),
        "value": round(val, 3),
        "neutral": sat < 0.16 or val < 0.12,
    }


def sort_key(item: dict):
    color = item["color"]
    if color["neutral"]:
        return (1, -color["value"], item["id"])
    # Keep reds together: hues just below 360 sit with hues just above 0.
    hue = color["hue"] - 360 if color["hue"] >= 345 else color["hue"]
    return (0, hue, -color["saturation"], item["id"])


def compute_home_order() -> list[dict]:
    analyzed = []
    for work in HOME_WORKS:
        color = dominant_color(ROOT / work["file"])
        analyzed.append({**work, "color": color})
    analyzed.sort(key=sort_key)
    order = []
    for index, work in enumerate(analyzed, start=1):
        order.append(
            {
                "order": index,
                "id": work["id"],
                "title": work["title"],
                "tag": work["tag"],
                "src": work["src"],
                "file": work["file"],
                "alt": work["alt"],
                "heroAltKey": work.get("heroAltKey"),
                "heroAlt": work.get("heroAlt") or work["alt"],
                "dominantHex": work["color"]["hex"],
                "hue": work["color"]["hue"],
                "saturation": work["color"]["saturation"],
                "value": work["color"]["value"],
                "neutral": work["color"]["neutral"],
            }
        )
    return order


if __name__ == "__main__":
    order = compute_home_order()
    out = ROOT / "src" / "home-order.json"
    out.write_text(json.dumps(order, indent=2) + "\n")
    for item in order:
        kind = "neutral" if item["neutral"] else "color"
        print(
            f"{item['order']:02d}  {item['dominantHex']}  h={item['hue']:5.1f}  "
            f"s={item['saturation']:.3f}  {kind:7}  {item['title']}"
        )
    print(f"Wrote {out}")
