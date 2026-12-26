---
name: skydive-privacy-audit
description: Run a 60-second privacy and secret audit across open VS Code tabs, terminal windows, and browser tabs before screen sharing or recording a demo—without echoing raw credentials into chat logs.
---

# Pre-Screen-Share Privacy & Secret Audit

Inspect visible desktop windows for exposed credentials, `.env` files, private customer data, or sensitive browser bookmarks before presenting or recording.

## When to use

- Immediately before joining a Zoom/Meet screen share, recording a YouTube/Bilibili demo, or taking screenshots for a GitHub README.

## Procedure

1. **Scan visible windows read-only**
   - Check open editor tabs (`.env`, `config.*`, terminal scrollback), browser tabs (mail, admin consoles, billing, OAuth tokens), and desktop notifications.
2. **Classify findings without echoing secrets**
   - Separate **real-looking credentials** (tokens, database URLs with passwords, private keys) from **safe placeholders** (`<YOUR_API_KEY>`, `APP_ENV=development`, `PORT=3000`).
   - Report ONLY window name, file/tab title, and key name or approximate line (e.g. `VS Code · .env · DATABASE_URL`).
   - **CRITICAL:** Never repeat raw secret values or partial token prefixes into chat output or local logs.
3. **Actionable go-live checklist**
   - Recommend which tabs to close, suggest enabling Do Not Disturb / Focus mode, and output a clear **Green / Yellow / Red** readiness status.

## Safety guardrails

- Never edit `.env` files, rotate keys, or close unsaved editor buffers without explicit user consent.
- Never transmit screenshots containing unredacted secrets.
