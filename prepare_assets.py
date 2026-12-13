import os
from PIL import Image

RAW_DIR = "raw_assets"
OUT_DIR = "public/images"
os.makedirs(OUT_DIR, exist_ok=True)

JAVANESE_ASSETS = [
    "javanese-couple-cartoon.png",
    "javanese-umbrella-tier.png",
    "javanese-flower-table.png",
    "javanese-red-curtain.png",
    "javanese-title-crest.png",
]

def clean_white_bg_and_watermark(filename):
    src_path = os.path.join(RAW_DIR, filename)
    if not os.path.exists(src_path):
        print(f"[SKIP] Tidak ditemukan: {src_path}")
        return

    img = Image.open(src_path).convert("RGBA")
    w, h = img.size
    pixels = img.load()

    # 1. Hapus watermark pojok kanan bawah (area 14% kanan & 8% bawah)
    wm_x = int(w * 0.86)
    wm_y = int(h * 0.92)
    for y in range(wm_y, h):
        for x in range(wm_x, w):
            pixels[x, y] = (255, 255, 255, 0)

    # 2. Flood-fill transparansi dari tepi luar gambar (aman untuk bagian putih di dalam baju/hijab!)
    visited = set()
    stack = []
    for x in range(w):
        stack.append((x, 0))
        stack.append((x, h - 1))
    for y in range(h):
        stack.append((0, y))
        stack.append((w - 1, y))

    def is_near_white(r, g, b, a):
        return a == 0 or (r > 238 and g > 238 and b > 238)

    while stack:
        cx, cy = stack.pop()
        if (cx, cy) in visited:
            continue
        visited.add((cx, cy))
        r, g, b, a = pixels[cx, cy]
        if is_near_white(r, g, b, a):
            pixels[cx, cy] = (255, 255, 255, 0)
            if cx > 0: stack.append((cx - 1, cy))
            if cx < w - 1: stack.append((cx + 1, cy))
            if cy > 0: stack.append((cx, cy - 1))
            if cy < h - 1: stack.append((cx, cy + 1))

    # 3. Auto-crop ruang kosong di sekeliling objek agar rapi saat di-layout di web
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)

    out_path = os.path.join(OUT_DIR, filename)
    img.save(out_path, "PNG")
    print(f"[OK] Tersimpan transparan: {out_path} ({img.size[0]}x{img.size[1]})")

if __name__ == "__main__":
    for asset in JAVANESE_ASSETS:
        clean_white_bg_and_watermark(asset)