---
name: skydive-safe-downloads
description: Safely audit and organize messy ~/Downloads or ~/Desktop folders using a reversible dry-run rename/move plan, collision suffixes, and zero permanent deletions. Works with OpenAI Skydive, Freefall, OpenSky, DeskDive, and coding agents.
---

# Safe Downloads & Desktop Organizer

Organize cluttered local folders without risking overwritten files, broken collisions, or accidental deletions.

## When to use

- Cleaning up `~/Downloads`, `~/Desktop`, or a project drop folder containing mixed PDFs, screenshots, archives, and installers.
- Handing folder cleanup to a voice/screen desktop agent (OpenAI Skydive, Freefall, OpenSky, DeskDive) or a terminal agent.

## Procedure

1. **Inspect read-only first**
   - List all files in the target folder (default `~/Downloads`) with size and modified date.
   - Leave files modified within the last 3 days untouched unless the user explicitly includes them.
2. **Generate a reversible dry-run mapping**
   - Group files by `YYYY-MM` or file type (`Docs`, `Images`, `Archives`, `Installers`).
   - Normalize filenames only if requested (lowercase, spaces to underscores) while keeping original extensions.
   - **Collision rule:** If two files normalize to the same target name (e.g. `Report FINAL.pdf` and `report_final.pdf`), keep the first and append `_2` before the extension of the second. Never overwrite.
   - **Ambiguity rule:** Move files with invalid dates (e.g. `2026-13_...`) or unclear project ownership to `Needs-Review/` instead of guessing.
   - **Zero-byte rule:** Preserve valid `0 B` marker files (`.gitkeep`, `blank.txt`) — never assume 0 bytes means junk.
3. **Hard stop before mutating**
   - Present the dry-run summary (file count before/after, collisions resolved, items routed to `Needs-Review`, installers parked separately).
   - Wait for explicit human approval before moving or renaming anything on disk.
4. **Verify after approval**
   - Re-count files before and after to confirm 100% preservation and zero deletions.

## Safety guardrails

- Never permanently delete (`rm -rf`, Empty Trash, Delete Permanently) any file during organization.
- Never upload or sync local files to external cloud folders automatically.
