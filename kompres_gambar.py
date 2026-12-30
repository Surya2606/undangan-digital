import os
from pathlib import Path
from PIL import Image

FOLDER_SUMBER = Path("public/images")
FOLDER_TUJUAN = Path("public/backup")
LEBAR_MAKS = 1200  # pixel
KUALITAS = 80      # 75-85 biasanya masih tajam & ukuran jauh lebih kecil

FOLDER_TUJUAN.mkdir(parents=True, exist_ok=True)
ekstensi_didukung = {".png", ".jpg", ".jpeg", ".webp"}

for file in FOLDER_SUMBER.rglob("*"):
    if file.suffix.lower() not in ekstensi_didukung:
        continue

    rel_path = file.relative_to(FOLDER_SUMBER)
    output_path = (FOLDER_TUJUAN / rel_path).with_suffix(".webp")
    output_path.parent.mkdir(parents=True, exist_ok=True)

    with Image.open(file) as img:
        # Pertahankan transparansi jika PNG/RGBA
        if img.mode in ("RGBA", "LA", "P"):
            img = img.convert("RGBA")
        else:
            img = img.convert("RGB")

        # Perkecil resolusi jika lebar lebih dari LEBAR_MAKS
        if img.width > LEBAR_MAKS:
            tinggi_baru = int(img.height * (LEBAR_MAKS / img.width))
            img = img.resize((LEBAR_MAKS, tinggi_baru), Image.Resampling.LANCZOS)

        img.save(output_path, "WEBP", quality=KUALITAS, method=6)

    asal_kb = file.stat().st_size / 1024
    hasil_kb = output_path.stat().st_size / 1024
    print(f"{rel_path} -> {output_path.name} | {asal_kb:.0f} KB -> {hasil_kb:.0f} KB")