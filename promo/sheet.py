#!/usr/bin/env python3
"""A contact sheet of one collected clip: n frames across it, for checking by eye.
    sheet.py <clip> [n=9] [crop x,y,w,h]"""
import sys, os, glob
from PIL import Image
clip = sys.argv[1]; n = int(sys.argv[2]) if len(sys.argv) > 2 else 9
d = os.path.join(os.path.dirname(os.path.abspath(__file__)), "edit/public/clips", clip)
fs = sorted(glob.glob(d + "/*.png"))
idx = [int(i * (len(fs) - 1) / (n - 1)) for i in range(n)]
ims = [Image.open(fs[i]).convert("RGB") for i in idx]
if len(sys.argv) > 3:
    c = tuple(map(int, sys.argv[3].split(","))); ims = [im.crop((c[0], c[1], c[0] + c[2], c[1] + c[3])) for im in ims]
w, h = ims[0].size; cols = 3 if w > h else 5; s = min(1, (1890 / cols) / w); W, H = int(w * s), int(h * s)
rows = (n + cols - 1) // cols
sheet = Image.new("RGB", (W * cols, H * rows))
for i, im in enumerate(ims): sheet.paste(im.resize((W, H), Image.LANCZOS), ((i % cols) * W, (i // cols) * H))
out = os.path.expanduser(f"~/Library/Caches/zia-test/sheet-{clip}.png"); sheet.save(out); print(out)
