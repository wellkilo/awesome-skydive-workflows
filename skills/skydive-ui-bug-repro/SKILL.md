---
name: skydive-ui-bug-repro
description: Reproduce a web or desktop UI bug step-by-step, capture exact observed vs expected behavior and console errors, and draft a clean GitHub issue locally without pushing code or posting externally.
---

# Live UI Bug Reproduction & Triage

Drive a localhost or staging application like a real user to verify a bug report and produce an evidence-backed reproduction document.

## When to use

- Verifying a vague user bug report in Chrome/Safari or a native desktop app.
- Triage of suspected duplicate issues across platforms (e.g. macOS vs Windows).

## Procedure

1. **Reproduce methodically**
   - Follow the reported steps in exact order (pay special attention to state *after* clearing filters, refreshing, or toggling themes).
   - Repeat 3 times to measure frequency (e.g. `2/3 trials`) and check whether a hard refresh or workaround recovers state.
2. **Capture evidence verbatim**
   - Record environment (`OS`, `Browser + exact version`, `App build`, `Viewport size`). If a version is not visible on screen, mark it `Unknown` instead of guessing.
   - Copy console errors or failed network statuses verbatim.
3. **Draft a structured local report**
   - Write into a new unsaved local Markdown tab: `Environment`, `Steps to Reproduce`, `Expected vs Observed`, `Frequency & Workaround`, `Verbatim Logs`, and `Hypotheses (clearly labeled unverified)`.
   - When triaging multiple issues, prioritize data loss first and never auto-close suspected duplicates until matching reproduction on the same platform is confirmed.

## Safety guardrails

- Never post directly to GitHub Issues, modify production data, or run `git push` without explicit approval.
- Never fabricate stack traces, log lines, or untested reproduction counts.
