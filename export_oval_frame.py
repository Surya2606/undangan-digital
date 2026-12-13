from pathlib import Path
from PIL import Image, ImageFilter

RAW_PATH = Path("raw_assets/hero-frame-oval.png")
FALLBACK_RAW_PATH = Path("public/images/hero-frame-oval.png")
OUT_PATH = Path("public/images/hero-frame-oval.png")


def export_oval_frame(
    bg_threshold: int = 238,
    clear_center_oval: bool = True,
    center_rx_ratio: float = 0.35,
    center_ry_ratio: float = 0.37,
):
    if RAW_PATH.exists():
        source_path = RAW_PATH
    elif FALLBACK_RAW_PATH.exists():
        source_path = FALLBACK_RAW_PATH
    else:
        raise FileNotFoundError(f"File sumber tidak ditemukan di {RAW_PATH} maupun {FALLBACK_RAW_PATH}")

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)

    img = Image.open(source_path).convert("RGBA")
    w, h = img.size
    pixels = img.load()

    # 1. Bersihkan latar terang/pucat di area luar tanpa menyentuh ornamen emas/gelap
    for y in range(h):
        for x in range(w):
            r, g, b, a = pixels[x, y]
            if a == 0:
                continue

            max_c = max(r, g, b)
            min_c = min(r, g, b)
            saturation_like = max_c - min_c

            if r >= bg_threshold and g >= bg_threshold and b >= bg_threshold and saturation_like < 28:
                pixels[x, y] = (r, g, b, 0)

    # 2. Kosongkan bagian dalam oval agar teks di tengah tetap bersih dan terbaca
    if clear_center_oval:
        cx, cy = w / 2.0, h / 2.0
        rx = w * center_rx_ratio
        ry = h * center_ry_ratio

        for y in range(h):
            for x in range(w):
                dx = (x - cx) / rx
                dy = (y - cy) / ry
                if (dx * dx + dy * dy) <= 1.0:
                    r, g, b, _ = pixels[x, y]
                    pixels[x, y] = (r, g, b, 0)

    # 3. Haluskan tepi alpha agar tidak bergerigi
    r_ch, g_ch, b_ch, a_ch = img.split()
    a_smooth = a_ch.filter(ImageFilter.GaussianBlur(radius=0.6))
    exported = Image.merge("RGBA", (r_ch, g_ch, b_ch, a_smooth))

    exported.save(OUT_PATH, "PNG", optimize=True)
    print(f"Export berhasil: {source_path} -> {OUT_PATH}")


if __name__ == "__main__":
    export_oval_frame(
        bg_threshold=238,
        clear_center_oval=True,
        center_rx_ratio=0.35,
        center_ry_ratio=0.37,
    )