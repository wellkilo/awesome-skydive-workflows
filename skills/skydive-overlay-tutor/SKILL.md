---
name: skydive-overlay-tutor
description: Switch a voice-and-screen desktop agent into strict read-only Overlay / Tutor mode to teach Figma, Excel, Blender, DaVinci Resolve, or unfamiliar desktop apps without hijacking the user's mouse or keyboard.
---

# Read-Only Overlay & Screen Tutor Mode

Turn OpenAI Skydive, DiveMakeup, StarDive, Freefall, or OpenSky into a hands-free visual coach that points and explains instead of clicking for you.

## When to use

- Learning a complex desktop app (Figma, Excel pivot tables, Blender, Final Cut / DaVinci Resolve, macOS Settings) while retaining 100% control over clicks.
- Auditing sensitive settings dialogs (export preferences, security permissions, cloud sync) where accidental clicks are costly.

## Procedure

1. **Lock read-only mode**
   - Do NOT click, drag, scroll, or type on the user's behalf.
   - Use on-screen annotations/arrows (when supported) or concise verbal/text landmark directions (menu path + icon shape + approximate corner).
2. **Coach one step at a time**
   - Give exactly ONE concrete UI step, explain in one sentence *why* it matters, and wait to visually confirm the screen updated before giving the next step.
   - If the user's toolbar layout differs, locate the control by top menu bar path or keyboard shortcut instead of raw coordinates.
3. **Verify before Apply / Reset**
   - Pause explicitly before any `Apply`, `Save`, `Reset`, or `Publish` button so the human reviews every changed setting.
   - At the end, recap 2–3 useful keyboard shortcuts the user can keep.

## Safety guardrails

- Zero autonomous clicks or keystrokes for the entire session.
- Immediately stop if the user interrupts or switches windows.
