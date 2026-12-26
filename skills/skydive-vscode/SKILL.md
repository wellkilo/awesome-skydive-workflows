---
name: skydive-vscode
description: Drive VS Code and Cursor with Command Palette, symbol jumps, diagnostics cycling, and terminal CLI fast-paths instead of slow mouse clicks. Includes hard stop gates before git push or destructive terminal commands.
---

# VS Code & Cursor Keyboard-First Ops

Eliminate pixel-clicking in VS Code / Cursor by routing navigation, diffs, and tests through Command Palette and CLI commands.

## Native Shortcuts (Use Before Clicking Menus)

| Action | macOS | Windows / Linux |
| --- | --- | --- |
| Command Palette | `⇧⌘P` | `Ctrl+Shift+P` |
| Quick Open file | `⌘P` | `Ctrl+P` |
| Go to Symbol in Workspace | `⌘T` | `Ctrl+T` |
| Next Problem / Error | `F8` | `F8` |
| Toggle Integrated Terminal | `` ⌃` `` | `` Ctrl+` `` |
| Global Search | `⇧⌘F` | `Ctrl+Shift+F` |

## Hybrid Fast-Path

- Use `code --diff fileA fileB` or `git diff --stat` in the terminal instead of scrolling through diff panels visually.
- Run test suites and linters directly in the integrated terminal rather than clicking UI test icons one by one.

## Procedure

1. Check `git status` before touching any file so changes remain cleanly reversible.
2. Jump directly with `⌘P` / `F8` instead of expanding folder trees with the mouse.
3. Run project tests in the terminal and quote verbatim failure lines.
4. **Hard stop** before `git push`, `git reset --hard`, modifying `.env`, or deleting files.

## Safety Guardrails

- Never print raw `.env` secrets or API keys into chat output.
- Never run `git push --force` or overwrite uncommitted work without confirmation.
