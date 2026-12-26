---
name: skydive-notion-obsidian
description: Structure meeting notes, research tables, and knowledge bases in Notion or Obsidian using direct Markdown/CLI fast-paths and quick-jump shortcuts without fabricating missing facts.
---

# Notion & Obsidian Knowledge Ops

Build clean structured docs and vaults while avoiding slow click-by-click block editing.

## Native Shortcuts

| Action | macOS | Windows / Linux |
| --- | --- | --- |
| Quick Find / Switcher | `⌘K` / `⌘P` | `Ctrl+K` / `Ctrl+P` |
| Command Palette (Obsidian) | `⌘P` | `Ctrl+P` |
| Toggle Sidebar | `⌘\` | `Ctrl+\` |
| Create Markdown Block | `/` | `/` |

## Hybrid Fast-Path

- For **Obsidian**, write or patch local `.md` files directly on disk (with YAML frontmatter) instead of typing character-by-character into the GUI editor — 15× faster and zero typos!
- For **Notion**, compose the full Markdown document locally, copy to clipboard (`pbcopy`), and paste once (`⌘V`) so Notion converts headings, tables, and callouts automatically.

## Procedure

1. Draft structured Markdown locally first (Headings, Action Table with Owner/Due, Open Questions).
2. Mark unverified or missing facts as `Not stated` instead of inventing details.
3. Paste into a new Notion draft page or write a new Obsidian `.md` file without overwriting existing notes.
4. **Hard stop** before publishing public Notion web pages or deleting existing database rows.

## Safety Guardrails

- Never overwrite existing notes in place without creating a dated backup or new draft page.
- Never toggle "Share to web" without explicit user approval.
