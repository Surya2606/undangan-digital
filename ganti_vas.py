import os
from collections import deque
from PIL import Image

INPUT_FILE = "raw_assets/vas_baru.png"
OUTPUT_FILE = os.path.join("public", "images", "javanese-flower-table.png")

def main():
    if not os.path.exists(INPUT_FILE):
        print(f"[ERROR] File {INPUT_FILE} tidak ditemukan di folder ini.")
        return

    img = Image.open(INPUT_FILE).convert("RGBA")
    w, h = img.size
    px = img.load()

    # Hapus latar belakang putih dari tepi luar gambar (flood-fill)
    visited = [[False] * w for _ in range(h)]
    q = deque()

    for x in range(w):
        q.append((x, 0))
        q.append((x, h - 1))
    for y in range(h):
        q.append((0, y))
        q.append((w - 1, y))

    while q:
        cx, cy = q.popleft()
        if not (0 <= cx < w and 0 <= cy < h) or visited[cy][cx]:
            continue
        visited[cy][cx] = True

        r, g, b, a = px[cx, cy]
        # Anggap background jika transparan atau putih terang di luar objek
        if a < 20 or (r > 240 and g > 240 and b > 240):
            px[cx, cy] = (0, 0, 0, 0)
            for dx, dy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
                nx, ny = cx + dx, cy + dy
                if 0 <= nx < w and 0 <= ny < h and not visited[ny][nx]:
                    q.append((nx, ny))

    # Pangkas margin transparan berlebih agar posisi di panggung pas
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)

    os.makedirs(os.path.dirname(OUTPUT_FILE), exist_ok=True)
    img.save(OUTPUT_FILE, "PNG")
    print(f"[OK] Vas baru berhasil diproses & menggantikan {OUTPUT_FILE} ({img.size[0]}x{img.size[1]})")

if __name__ == "__main__":
    main()