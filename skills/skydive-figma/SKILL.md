---
name: skydive-figma
description: Operate Figma with native keyboard shortcuts (Quick Actions, Auto Layout, Batch Rename, Export) instead of slow pixel-hunting. Cuts desktop agent token usage by ~80% while preventing destructive edits on main design frames.
---

# Figma Fast-Path & Safe Design Ops

Guide OpenAI Skydive, Freefall, OpenSky, DeskDive, or Claude Computer Use to operate Figma through keyboard-first Quick Actions rather than repeated menu clicks.

## Native Shortcuts (Use Before Clicking Menus)

| Action | macOS | Windows / Linux |
| --- | --- | --- |
| Quick Actions search | `⌘K` / `⌘/` | `Ctrl+K` / `Ctrl+/` |
| Add Auto Layout | `⇧A` | `Shift+A` |
| Batch Rename layers | `⌘R` | `Ctrl+R` |
| Copy / Paste properties | `⌥⌘C` / `⌥⌘V` | `Alt+Ctrl+C` / `Alt+Ctrl+V` |
| Export selection | `⇧⌘E` | `Shift+Ctrl+E` |
| Zoom to selection | `⇧2` | `Shift+2` |

## Hybrid Fast-Path

- Prefer `⌘K` (`Ctrl+K`) Quick Actions + typing the command name over hunting nested menus.
- Duplicate the target frame (`⌘D`) onto a scratch page (`Agent_Draft`) before modifying spacing, typography, or tokens.
- For bulk SVG/PNG optimization after export, run local CLI (`svgo` or `sips`) instead of re-exporting repeatedly inside Figma.

## Procedure

1. Duplicate the source frame (`⌘D`) or confirm you are on a scratch page.
2. Execute layout, rename (`⌘R`), or export (`⇧⌘E`) via keyboard shortcuts rather than pixel-hunting sidebars.
3. Press `⇧2` to inspect the updated frame for clipped text or overlapping layers.
4. **Hard stop** before publishing library updates, sharing external links, or deleting master components.

## Safety Guardrails

- Never edit a shared Design System master component directly without explicit confirmation.
- Never click Share → Publish / Copy public link unless requested.
