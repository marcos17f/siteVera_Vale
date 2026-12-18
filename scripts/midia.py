"""Otimiza a mídia escolhida da pasta baixada do Instagram (Downloads/veravalesemijoias) para public/media.
Uso: python scripts/midia.py   (precisa de Pillow e ffmpeg; a pasta bruta não vai para o repositório)."""
import json, os, subprocess
from PIL import Image

SRC = os.path.expanduser("~/Downloads/veravalesemijoias")
OUT = "public/media"
sel = json.load(open("scripts/midia.json", encoding="utf-8"))

def foto(nome, destino):
    os.makedirs(os.path.dirname(destino), exist_ok=True)
    im = Image.open(f"{SRC}/{nome}").convert("RGB"); im.thumbnail((1200, 1500))
    im.save(destino, quality=80, optimize=True)

def video(nome, destino, t=12, ss=0.5):
    os.makedirs(os.path.dirname(destino), exist_ok=True)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", str(ss), "-t", str(t), "-i", f"{SRC}/{nome}", "-an",
                    "-vf", "scale=720:-2", "-c:v", "libx264", "-crf", "28", "-preset", "slow", "-pix_fmt", "yuv420p",
                    "-movflags", "+faststart", destino], check=True)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", str(ss), "-i", f"{SRC}/{nome}", "-frames:v", "1",
                    "-vf", "scale=720:-2", destino[:-4] + ".jpg"], check=True)

video(sel["hero"], f"{OUT}/hero/h1.mp4")
for slug, nome in sel["pecas"].items(): foto(nome, f"{OUT}/pecas/{slug}.jpg")
for i, n in enumerate(sel["looks"], 1): foto(n, f"{OUT}/looks/{i:02d}.jpg")
for i, n in enumerate(sel["campanha"], 1): foto(n, f"{OUT}/posts/{i:03d}.jpg")
for i, n in enumerate(sel["elas"], 1): foto(n, f"{OUT}/elas-usam/{i:03d}.jpg")
