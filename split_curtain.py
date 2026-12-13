import os
from PIL import Image

TOP_PATH = os.path.join("public", "images", "javanese-curtain-top.png")
LEFT_PATH = os.path.join("public", "images", "javanese-curtain-left.png")
RIGHT_PATH = os.path.join("public", "images", "javanese-curtain-right.png")

def main():
    if not os.path.exists(TOP_PATH):
        print(f"[ERROR] Tidak ditemukan: {TOP_PATH}")
        return

    top_img = Image.open(TOP_PATH).convert("RGBA")
    w, h = top_img.size

    # 1. Perhalus tepi bawah (22% tinggi paling bawah) dengan fade alpha bertahap
    fade_start = int(h * 0.78)
    alpha = top_img.getchannel("A")
    px_alpha = alpha.load()
    for y in range(fade_start, h):
        ratio = 1.0 - ((y - fade_start) / max(1, h - fade_start))
        smooth_ratio = ratio * ratio  # ease-in fade agar tidak ada garis potong
        for x in range(w):
            cur = px_alpha[x, y]
            if cur > 0:
                px_alpha[x, y] = int(cur * smooth_ratio)

    top_img.putalpha(alpha)
    top_img.save(TOP_PATH, "PNG")
    print(f"[OK] Tepi bawah javanese-curtain-top.png diperhalus: {TOP_PATH}")

    # 2. Pastikan tirai kiri & kanan berada di atas bunga/sambungan atas bila perlu
    for p in (LEFT_PATH, RIGHT_PATH):
        if os.path.exists(p):
            print(f"[INFO] Siap digunakan: {p}")

if __name__ == "__main__":
    main()