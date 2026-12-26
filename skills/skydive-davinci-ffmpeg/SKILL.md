---
name: skydive-davinci-ffmpeg
description: Automate repetitive video trims, GIF exports, dead-air cuts, and SRT subtitle overlap repairs using lossless ffmpeg CLI fast-paths and DaVinci Resolve / CapCut hotkeys.
---

# DaVinci Resolve, CapCut & FFmpeg Media Ops

Stop fighting tiny timeline scrubbers with GUI mouse drags — offload exact timestamp trims, GIF palettes, and subtitle checks to lossless CLI fast-paths.

## Native Shortcuts (DaVinci Resolve / CapCut)

| Action | macOS | Windows / Linux |
| --- | --- | --- |
| Razor / Split clip | `⌘B` / `B` | `Ctrl+B` / `B` |
| Set In / Out points | `I` / `O` | `I` / `O` |
| Play / Stop | `Space` | `Space` |
| Zoom timeline to fit | `⇧Z` | `Shift+Z` |

## Hybrid Fast-Path

- Exact lossless clip trim without dragging timeline handles: `ffmpeg -ss 00:00:15 -to 00:00:45 -i input.mp4 -c copy clip_trimmed.mp4`.
- Repair overlapping `.srt` subtitle cues via Python script on a copy (`captions_fixed.srt`) instead of dragging cue bars manually.

## Procedure

1. Keep original media files untouched; always write outputs to a new filename (`*_trimmed`, `*_fixed`).
2. Use `ffmpeg` / `ffprobe` for deterministic timestamp trims, frame extraction, or two-pass GIF compression.
3. Use GUI shortcuts (`I`, `O`, `⌘B`, `⇧Z`) only for subjective visual cuts inside DaVinci Resolve or CapCut.
4. **Hard stop** before deleting source footage or uploading/publishing to YouTube/social platforms.

## Safety Guardrails

- Never overwrite source `.mp4`/`.mov`/`.srt` files in place.
- Verify output duration and audio sync with `ffprobe` before finishing.
