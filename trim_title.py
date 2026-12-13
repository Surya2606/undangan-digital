import os
from PIL import Image

PATH = os.path.join("public", "images", "javanese-title-crest.png")

img = Image.open(PATH).convert("RGBA")
w, h = img.size

# Abaikan piksel debu/bintang super tipis (alpha < 180) agar crop benar-benar pas di tulisan & ornamen
alpha_solid = img.getchannel("A").point(lambda p: 255 if p > 180 else 0)
bbox = alpha_solid.getbbox()

if bbox:
    pad = 4
    left = max(0, bbox[0] - pad)
    top = max(0, bbox[1] - pad)
    right = min(w, bbox[2] + pad)
    bottom = min(h, bbox[3] + pad)
    img = img.crop((left, top, right, bottom))
    img.save(PATH, "PNG")
    print(f"[OK] Margin kosong dihapus -> ukuran baru: {img.size[0]}x{img.size[1]}")