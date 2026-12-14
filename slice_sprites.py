#!/usr/bin/env python3
"""Slice and normalize 16-bit sprite sheets from raw-sprites/ into wedding-nfc/sprites/.

- Flood-fills near-white background from the outer image edges (preserving interior whites).
- Auto-segments connected character blobs from left to right.
- Crops tight bounding boxes and normalizes onto transparent RGBA canvases
  anchored bottom-center (bottom_padding=2) with NEAREST resampling.
"""

from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image


CANVAS_W = 64
CANVAS_H = 112
BOTTOM_PAD = 2

SHEET_MAPPINGS = {
    "groom-walk-sheet": {
        "names": [
            "groom-idle.png",
            "groom-walk1.png",
            "groom-walk2.png",
            "groom-walk3.png",
        ],
        "canvas_w": 64,
    },
    "bride-sheet": {
        "names": [
            "bride-idle.png",
            "bride-walk1.png",
            "bride-walk2.png",
            "bride-walk3.png",
        ],
        "canvas_w": 64,
    },
    "groom-wedding": {
        "names": ["groom-tux.png"],
        "canvas_w": 64,
        "clear_leg_gap": True,
    },
    "bride-wedding": {
        "names": ["bride-dress.png"],
        "canvas_w": 92,
    },
    "guy_sprite_sheet": {
        "names": [
            "guy-pop1.png",
            "guy-pop2.png",
            "guy-pop3.png",
            "guy-pop4.png",
        ],
        "canvas_w": 64,
    },
    "girl_sprite_sheet": {
        "names": [
            "girl-pop1.png",
            "girl-pop2.png",
            "girl-pop3.png",
            "girl-pop4.png",
        ],
        "canvas_w": 64,
    },
    "dog-ring": {
        "names": ["dog-ring.png"],
        "canvas_w": 128,
        "canvas_h": 160,
        "bg_mode": "black",
        "resample": Image.Resampling.NEAREST,
    },
}


def flood_fill_remove_bg(rgba: np.ndarray, white_thresh: int = 232) -> np.ndarray:
    """Remove solid/near-white background connected to the outer edges via BFS."""
    h, w, _ = rgba.shape
    rgb = rgba[:, :, :3].astype(np.int16)
    is_bg_candidate = (
        (rgb[:, :, 0] >= white_thresh)
        & (rgb[:, :, 1] >= white_thresh)
        & (rgb[:, :, 2] >= white_thresh)
    )

    visited = np.zeros((h, w), dtype=bool)
    q = deque()

    for x in range(w):
        if is_bg_candidate[0, x] and not visited[0, x]:
            visited[0, x] = True
            q.append((0, x))
        if is_bg_candidate[h - 1, x] and not visited[h - 1, x]:
            visited[h - 1, x] = True
            q.append((h - 1, x))
    for y in range(h):
        if is_bg_candidate[y, 0] and not visited[y, 0]:
            visited[y, 0] = True
            q.append((y, 0))
        if is_bg_candidate[y, w - 1] and not visited[y, w - 1]:
            visited[y, w - 1] = True
            q.append((y, w - 1))

    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx] and is_bg_candidate[ny, nx]:
                visited[ny, nx] = True
                q.append((ny, nx))

    out = rgba.copy()
    out[visited, 3] = 0
    return out


def flood_fill_remove_black_bg(rgba: np.ndarray, black_thresh: int = 24) -> np.ndarray:
    """Remove near-black background from outer edges and ring interior via BFS."""
    h, w, _ = rgba.shape
    rgb = rgba[:, :, :3].astype(np.int16)
    is_bg_candidate = (
        (rgb[:, :, 0] <= black_thresh)
        & (rgb[:, :, 1] <= black_thresh)
        & (rgb[:, :, 2] <= black_thresh)
    )

    visited = np.zeros((h, w), dtype=bool)
    q = deque()

    def seed(sy: int, sx: int) -> None:
        if 0 <= sy < h and 0 <= sx < w and is_bg_candidate[sy, sx] and not visited[sy, sx]:
            visited[sy, sx] = True
            q.append((sy, sx))

    for x in range(w):
        seed(0, x)
        seed(h - 1, x)
    for y in range(h):
        seed(y, 0)
        seed(y, w - 1)

    # Seed interior of the ring above the dog's head
    for sy in range(int(h * 0.35), int(h * 0.45), 10):
        seed(sy, w // 2)

    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx] and is_bg_candidate[ny, nx]:
                visited[ny, nx] = True
                q.append((ny, nx))

    out = rgba.copy()
    out[visited, 3] = 0
    return out


def clear_enclosed_leg_gap(rgba: np.ndarray, white_thresh: int = 240) -> np.ndarray:
    """Clear enclosed near-white gap between legs in the lower 30% of the sprite."""
    h, w, _ = rgba.shape
    y_start = int(h * 0.70)
    sub = rgba[y_start:, :, :]
    is_white = (
        (sub[:, :, 3] > 0)
        & (sub[:, :, 0] >= white_thresh)
        & (sub[:, :, 1] >= white_thresh)
        & (sub[:, :, 2] >= white_thresh)
    )
    out = rgba.copy()
    out[y_start:, :, 3][is_white] = 0
    return out


def segment_blobs_left_to_right(rgba: np.ndarray, min_area: int = 200) -> list[tuple[int, int, int, int]]:
    """Find 8-connected opaque blobs, merge horizontally overlapping parts, sort left-to-right."""
    h, w, _ = rgba.shape
    fg = rgba[:, :, 3] > 0
    visited = np.zeros((h, w), dtype=bool)
    raw_blobs = []

    for y in range(h):
        for x in range(w):
            if fg[y, x] and not visited[y, x]:
                q = deque([(y, x)])
                visited[y, x] = True
                min_x = max_x = x
                min_y = max_y = y
                area = 0
                while q:
                    cy, cx = q.popleft()
                    area += 1
                    if cx < min_x:
                        min_x = cx
                    if cx > max_x:
                        max_x = cx
                    if cy < min_y:
                        min_y = cy
                    if cy > max_y:
                        max_y = cy
                    for dy in (-1, 0, 1):
                        for dx in (-1, 0, 1):
                            if dy == 0 and dx == 0:
                                continue
                            ny, nx = cy + dy, cx + dx
                            if 0 <= ny < h and 0 <= nx < w and fg[ny, nx] and not visited[ny, nx]:
                                visited[ny, nx] = True
                                q.append((ny, nx))
                if area >= min_area:
                    raw_blobs.append((area, [min_x, min_y, max_x + 1, max_y + 1]))

    if not raw_blobs:
        return []
    max_area = max(a for a, _ in raw_blobs)
    boxes = [b for a, b in raw_blobs if a >= max_area * 0.05]

    boxes.sort(key=lambda b: b[0])
    merged: list[list[int]] = []
    for b in boxes:
        if merged and b[0] <= merged[-1][2]:
            merged[-1][0] = min(merged[-1][0], b[0])
            merged[-1][1] = min(merged[-1][1], b[1])
            merged[-1][2] = max(merged[-1][2], b[2])
            merged[-1][3] = max(merged[-1][3], b[3])
        else:
            merged.append(b)

    return [tuple(b) for b in merged]


def normalize_crop(
    crop_img: Image.Image,
    canvas_w: int,
    canvas_h: int = CANVAS_H,
    resample: Image.Resampling = Image.Resampling.NEAREST,
) -> Image.Image:
    """Scale and anchor bottom-center on canvas_w x canvas_h canvas."""
    sw, sh = crop_img.size
    max_w = canvas_w - 2
    max_h = canvas_h - BOTTOM_PAD - 2

    scale = min(max_w / sw, max_h / sh)
    new_w = max(1, round(sw * scale))
    new_h = max(1, round(sh * scale))
    resized = crop_img.resize((new_w, new_h), resample)

    canvas = Image.new("RGBA", (canvas_w, canvas_h), (0, 0, 0, 0))
    paste_x = (canvas_w - new_w) // 2
    paste_y = canvas_h - new_h - BOTTOM_PAD
    canvas.paste(resized, (paste_x, paste_y), resized)
    return canvas


def process_sheet(sheet_path: Path, out_dir: Path, cfg: dict) -> None:
    img = Image.open(sheet_path).convert("RGBA")
    rgba = np.array(img)
    if cfg.get("bg_mode") == "black":
        clean_rgba = flood_fill_remove_black_bg(rgba)
    else:
        clean_rgba = flood_fill_remove_bg(rgba)
    if cfg.get("clear_leg_gap"):
        clean_rgba = clear_enclosed_leg_gap(clean_rgba)

    boxes = segment_blobs_left_to_right(clean_rgba)
    names = cfg["names"]
    canvas_w = cfg["canvas_w"]
    canvas_h = cfg.get("canvas_h", CANVAS_H)
    resample = cfg.get("resample", Image.Resampling.NEAREST)

    if len(boxes) != len(names):
        raise RuntimeError(
            f"Expected {len(names)} frames in {sheet_path.name}, found {len(boxes)}: {boxes}"
        )

    clean_img = Image.fromarray(clean_rgba, mode="RGBA")
    out_dir.mkdir(parents=True, exist_ok=True)

    for box, out_name in zip(boxes, names):
        cropped = clean_img.crop(box)
        normalized = normalize_crop(cropped, canvas_w, canvas_h, resample)
        out_path = out_dir / out_name
        normalized.save(out_path, format="PNG")
        print(
            f"Saved {out_path.name} (raw {box[2]-box[0]}x{box[3]-box[1]} -> {canvas_w}x{canvas_h})"
        )


def main() -> None:
    root = Path(__file__).resolve().parent
    raw_dir = root / "raw-sprites"
    out_dir = root / "wedding-nfc" / "sprites"

    for sheet_stem, cfg in SHEET_MAPPINGS.items():
        matches = list(raw_dir.glob(f"{sheet_stem}.*"))
        if not matches:
            continue
        process_sheet(matches[0], out_dir, cfg)


if __name__ == "__main__":
    main()
