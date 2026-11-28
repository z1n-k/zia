#!/usr/bin/env python3
"""Collects the newest filmed frames of every clip from ~/Library/Caches/zia-test/ci/*/captures
into edit/public/clips/<clip>/0000.png …, and writes edit/src/clips.json (frames, size,
pointer track). Run after filming; the edit reads only what's here.

    promo/.venv/bin/python promo/pull.py [part of a clip name …]
"""
import glob, json, os, re, shutil, sys, time
from PIL import Image

CI = os.path.expanduser("~/Library/Caches/zia-test/ci")
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "edit", "public", "clips")
os.makedirs(OUT, exist_ok=True)
manifest_path = os.path.join(HERE, "edit", "src", "clips.json")
manifest = json.load(open(manifest_path)) if os.path.exists(manifest_path) else {}

newest = {}
for run in sorted(glob.glob(os.path.join(CI, "*", "captures"))):
    clips = {re.sub(r"-\d{4}\.png$", "", f) for f in os.listdir(run) if re.search(r"-\d{4}\.png$", f)}
    for clip in clips:
        newest[clip] = run  # runs sort by time, so the last one wins
only = sys.argv[1:]
for clip, run in sorted(newest.items()):
    if only and not any(o in clip for o in only):
        continue
    frames = sorted(f for f in os.listdir(run) if re.fullmatch(re.escape(clip) + r"-\d{4}\.png", f))
    dest = os.path.join(OUT, clip)
    if os.path.isdir(dest):
        # (the older take goes to the Bin, never deleted)
        bin_dir = os.path.expanduser(f"~/.Trash/zia promo clips {time.strftime('%Y-%m-%d')}")
        os.makedirs(bin_dir, exist_ok=True)
        shutil.move(dest, os.path.join(bin_dir, f"{clip}-{time.strftime('%H%M%S')}"))
    os.makedirs(dest)
    for i, f in enumerate(frames):
        shutil.copy(os.path.join(run, f), os.path.join(dest, f"{i:04d}.png"))
    w, h = Image.open(os.path.join(dest, "0000.png")).size
    pointer = os.path.join(run, f"{clip}-pointer.json")
    track = json.load(open(pointer)) if os.path.exists(pointer) else None
    manifest[clip] = {"frames": len(frames), "width": w, "height": h, "pointer": track, "from": os.path.basename(os.path.dirname(run))}
    print(f"{clip}: {len(frames)} frames {w}x{h} from {manifest[clip]['from']}")
os.makedirs(os.path.dirname(manifest_path), exist_ok=True)
json.dump(manifest, open(manifest_path, "w"), indent=1)
