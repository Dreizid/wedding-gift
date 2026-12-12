#!/usr/bin/env python3
"""Normalize character sprites onto uniform 64x64 bottom-center transparent canvases.

Usage:
  python3 normalize_sprites.py <input_dir> <output_dir> [--bg "#FF00FF"] [--tolerance 35] [--padding 2]
"""

import argparse
from pathlib import Path
from PIL import Image


def parse_hex_color(hex_str: str) -> tuple[int, int, int]:
    hex_str = hex_str.lstrip("#")
    if len(hex_str) != 6:
        raise ValueError(f"Invalid hex color: {hex_str}")
    return tuple(int(hex_str[i : i + 2], 16) for i in (0, 2, 4))


def strip_background(img: Image.Image, bg_rgb: tuple[int, int, int], tolerance: int) -> Image.Image:
    rgba = img.convert("RGBA")
    pixels = rgba.load()
    w, h = rgba.size
    br, bg, bb = bg_rgb
    for y in range(h):
        for x in range(w):
            r, g, b, a = pixels[x, y]
            if a == 0:
                continue
            if abs(r - br) <= tolerance and abs(g - bg) <= tolerance and abs(b - bb) <= tolerance:
                pixels[x, y] = (0, 0, 0, 0)
    return rgba


def normalize_sprite(
    src_path: Path,
    dst_path: Path,
    bg_rgb: tuple[int, int, int] | None,
    tolerance: int,
    canvas_size: int = 64,
    bottom_padding: int = 2,
) -> None:
    img = Image.open(src_path).convert("RGBA")
    if bg_rgb is not None:
        img = strip_background(img, bg_rgb, tolerance)

    bbox = img.getbbox()
    if bbox is None:
        raise ValueError(f"Sprite {src_path} is completely transparent after background removal.")

    cropped = img.crop(bbox)
    sw, sh = cropped.size

    max_h = canvas_size - bottom_padding
    max_w = canvas_size
    if sw > max_w or sh > max_h:
        scale = min(max_w / sw, max_h / sh)
        new_w = max(1, int(sw * scale))
        new_h = max(1, int(sh * scale))
        cropped = cropped.resize((new_w, new_h), Image.Resampling.NEAREST)
        sw, sh = cropped.size

    canvas = Image.new("RGBA", (canvas_size, canvas_size), (0, 0, 0, 0))
    paste_x = (canvas_size - sw) // 2
    paste_y = canvas_size - sh - bottom_padding
    canvas.paste(cropped, (paste_x, paste_y), cropped)

    dst_path.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(dst_path, format="PNG")


def main() -> None:
    parser = argparse.ArgumentParser(description="Normalize sprites to 64x64 bottom-center PNGs.")
    parser.add_argument("input_dir", type=Path, help="Directory of raw sprite PNGs")
    parser.add_argument("output_dir", type=Path, help="Output directory (e.g. wedding-nfc/sprites)")
    parser.add_argument("--bg", default="#FF00FF", help="Background hex color to strip (or 'none')")
    parser.add_argument("--tolerance", type=int, default=35, help="Color distance tolerance per channel")
    parser.add_argument("--padding", type=int, default=2, help="Bottom padding in pixels")
    args = parser.parse_args()

    bg_rgb = None if args.bg.lower() == "none" else parse_hex_color(args.bg)

    for src in sorted(args.input_dir.glob("*.png")):
        dst = args.output_dir / src.name
        normalize_sprite(src, dst, bg_rgb, args.tolerance, bottom_padding=args.padding)
        print(f"Normalized {src.name} -> {dst}")


if __name__ == "__main__":
    main()
