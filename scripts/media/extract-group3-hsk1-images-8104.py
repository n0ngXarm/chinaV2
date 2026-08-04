#!/usr/bin/env python3
"""Extract scene images for HSK1 lessons (Group 3, 8104) from hsk1-2.pdf.

Each scene uses the full-width 16:9 band of its dialogue page, aligned to the
top saturated (photo) band when one exists. Outputs:
  public/assets/group3/lesson-hsk1-l{n}-{scene}-v1.webp      (1400x788)
  public/assets/group3/lesson-hsk1-l{n}-{scene}-720w-v1.webp (720x405)
"""

from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[2]
PDF = ROOT / "docs/references/hsk/sources/hsk1-2.pdf"
OUT = ROOT / "apps/frontend/public/assets/group3"

# (pdf_page, lesson_label, scene_key)
SCENES = [
    (17, "hsk1-l1", "office"),
    (18, "hsk1-l1", "classroom"),
    (19, "hsk1-l1", "farewell"),
    (22, "hsk1-l2", "classroom"),
    (23, "hsk1-l2", "campus"),
    (24, "hsk1-l2", "firstmeet"),
    (26, "hsk1-l3", "campus"),
    (28, "hsk1-l3", "photos"),
    (30, "hsk1-l3", "videocall"),
    (35, "hsk1-l4", "home"),
    (38, "hsk1-l4", "company"),
    (40, "hsk1-l4", "street"),
    (44, "hsk1-l5", "home"),
    (46, "hsk1-l5", "cooking"),
    (48, "hsk1-l5", "computer"),
    (52, "hsk1-l6", "number"),
    (53, "hsk1-l6", "supermarket"),
    (55, "hsk1-l6", "family"),
    (62, "hsk1-l7", "time"),
    (65, "hsk1-l7", "cinema"),
    (67, "hsk1-l7", "evening"),
    (71, "hsk1-l8", "cat"),
    (73, "hsk1-l8", "bookstore"),
    (75, "hsk1-l8", "hospital"),
    (78, "hsk1-l9", "front"),
    (81, "hsk1-l9", "book"),
    (82, "hsk1-l9", "saturday"),
    (95, "hsk1-l11", "taxi"),
    (97, "hsk1-l11", "restaurant"),
    (99, "hsk1-l11", "brother"),
]

BAND_W = 1636
BAND_H = 920  # 16:9 of full page width
TARGET = (1400, 788)
TARGET_SMALL = (720, 405)

SAT_THRESHOLD = 40.0


def top_photo_band_start(sat: np.ndarray, height: int) -> int | None:
    """Find the y where the topmost saturated (photo) region begins."""
    best = None
    y = 0
    while y < height - 120:
        band = sat[y : y + 120]
        if float(band.mean()) > SAT_THRESHOLD:
            if best is None:
                best = y
        elif best is not None:
            return best
        y += 120
    return best


def render_page(page: int) -> Image.Image:
    import subprocess

    tmp = Path("/tmp/opencode/imgt")
    tmp.mkdir(parents=True, exist_ok=True)
    png = tmp / f"h1-{page:03d}.png"
    subprocess.run(
        ["pdftoppm", "-png", "-r", "200", "-f", str(page), "-l", str(page), "-singlefile", str(PDF), str(png.with_suffix(""))],
        check=True,
    )
    return Image.open(png).convert("RGB")


def save_webp(img: Image.Image, path: Path) -> None:
    img.save(path, "WEBP", quality=82, method=6)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    rendered: dict[int, Image.Image] = {}
    for pdf_page, label, scene in SCENES:
        if pdf_page not in rendered:
            im = render_page(pdf_page)
            rendered[pdf_page] = im
        page = rendered[pdf_page]
        h, w = page.size[1], page.size[0]
        hsv = ImageOps.grayscale(page.convert("HSV").getchannel("S"))
        sat = np.asarray(hsv, dtype=np.float32)
        start = top_photo_band_start(sat, h)
        y0 = 0 if start is None else max(0, start - 40)
        y0 = min(y0, h - BAND_H)
        band = page.crop((0, y0, BAND_W, y0 + BAND_H))
        full = band.resize(TARGET, Image.LANCZOS)
        small = band.resize(TARGET_SMALL, Image.LANCZOS)
        base = f"lesson-{label}-{scene}"
        save_webp(full, OUT / f"{base}-v1.webp")
        save_webp(small, OUT / f"{base}-720w-v1.webp")
        print(f"{base}: band y {y0}-{y0 + BAND_H} sat_start={start}")


if __name__ == "__main__":
    main()
