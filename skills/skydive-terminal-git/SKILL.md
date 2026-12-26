---
name: skydive-terminal-git
description: Execute safe Git, PR review, and CI log triage workflows in Terminal/iTerm with read-only diagnostics first and hard blocks on destructive shell commands (rm -rf, force-push, curl|sh).
---

# Terminal & Git Safe Engineering Ops

Prefer crisp read-only CLI inspection over scrolling endless log windows, while hard-blocking irreversible shell commands.

## Native Shortcuts

| Action | macOS (Terminal / iTerm) | Windows (Windows Terminal) |
| --- | --- | --- |
| Reverse command search | `⌃R` | `Ctrl+R` |
| Clear screen | `⌘K` / `⌃L` | `Ctrl+L` |
| Cancel running process | `⌃C` | `Ctrl+C` |
| New split pane | `⌘D` | `Alt+Shift++` |

## Hybrid Fast-Path

- Inspect status & logs in one shot: `git status -sb && git log -n 10 --oneline`.
- Filter CI failures cleanly with `gh run view --log-failed | tail -n 60` instead of scrolling browser build logs.

## Procedure

1. Run read-only diagnostics (`git status`, `git diff --stat`, `gh run list`) first.
2. Locate the first root-cause assertion failure rather than downstream noise.
3. Propose exact patch or rollback commands for review before mutating history.
4. **Hard stop** before `git push --force`, `git reset --hard`, `rm -rf`, `chmod 777`, `DROP TABLE`, or `curl ... | sh`.

## Safety Guardrails

- Never pipe untrusted remote scripts straight into `sh`/`bash`.
- Never echo environment secrets (`env`, `.env`, API tokens) into terminal summaries.
