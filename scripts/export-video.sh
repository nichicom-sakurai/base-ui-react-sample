#!/usr/bin/env bash
set -euo pipefail

usage() {
  cat <<'USAGE'
Usage:
  scripts/export-video.sh INPUT_VIDEO

Creates:
  dist/video/lp-hero-loop.webm
  dist/video/lp-hero-loop.mp4

Notes:
  - Use After Effects or Media Encoder for alpha-preserving MOV when needed.
  - This script requires ffmpeg and ffprobe.
USAGE
}

if [[ "${1:-}" == "-h" || "${1:-}" == "--help" ]]; then
  usage
  exit 0
fi

input="${1:-}"
if [[ -z "$input" ]]; then
  usage
  exit 2
fi

if [[ ! -f "$input" ]]; then
  printf '[NG] input not found: %s\n' "$input" >&2
  exit 1
fi

for command_name in ffmpeg ffprobe; do
  if ! command -v "$command_name" >/dev/null 2>&1; then
    printf '[NG] %s not found\n' "$command_name" >&2
    exit 1
  fi
done

output_dir="dist/video"
mkdir -p "$output_dir"

webm_output="$output_dir/lp-hero-loop.webm"
mp4_output="$output_dir/lp-hero-loop.mp4"

ffmpeg -y -i "$input" \
  -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 0 -crf 34 \
  -an "$webm_output"

ffmpeg -y -i "$input" \
  -c:v libx264 -pix_fmt yuv420p -crf 22 -preset medium \
  -movflags +faststart -an "$mp4_output"

ffprobe -hide_banner -v error \
  -show_entries format=format_name,duration,size,bit_rate:stream=codec_name,codec_type,width,height,pix_fmt,avg_frame_rate:stream_tags=alpha_mode \
  -of json "$webm_output"

ffprobe -hide_banner -v error \
  -show_entries format=format_name,duration,size,bit_rate:stream=codec_name,codec_type,width,height,pix_fmt,avg_frame_rate \
  -of json "$mp4_output"
