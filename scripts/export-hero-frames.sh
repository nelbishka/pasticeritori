#!/usr/bin/env bash
# Exports the hero scroll frames from the upscaled 4K video (needs ffmpeg).
# Usage: bash scripts/export-hero-frames.sh
# Keeps every second frame plus the last one: 284 video frames -> 143 files per set.
set -euo pipefail
cd "$(dirname "$0")/.."
src=tori-hero/tabosh_full_4k.mp4
out=public/tori-hero
mkdir -p "$out/desktop-hd" "$out/mobile-hd"

frames() { # folder, width
  ffmpeg -v error -y -threads 3 -i "$src" -vf "select='not(mod(n,2))+eq(n,283)',scale=$2:-2:flags=lanczos" \
    -fps_mode passthrough -c:v libwebp -quality 76 -compression_level 4 "$out/$1/frame_%04d.webp"
}
frames desktop-hd 1920 &
frames mobile-hd 1440 &
wait

# The page rests on the first and last frame, so those are larger on desktop.
still() { # video frame (0-based), file
  ffmpeg -v error -y -i "$src" -vf "select=eq(n\,$1),scale=2880:-2:flags=lanczos" -frames:v 1 \
    -c:v libwebp -quality 78 "$out/desktop-hd/$2.webp"
}
still 0 frame_0001 &
still 283 frame_0143 &
wait
