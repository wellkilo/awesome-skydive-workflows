# Awesome Skydive Workflows [![Awesome](https://awesome.re/badge.svg)](https://github.com/sindresorhus/awesome)

<a href="https://wellkilo.github.io/awesome-skydive-workflows/"><img src="docs/parachute.svg" align="right" width="130" alt="Parachute carrying a checked package"></a>

> Interactive edge-case benchmarks, 3-step live-steering playbooks and disposable sandboxes for OpenAI Skydive, Freefall, OpenSky, DeskDive and voice-first desktop agents.

**[Launch 12 browser benchmarks](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=issue-triage)** · [Browse 36 workflows](https://wellkilo.github.io/awesome-skydive-workflows/) · [16 steering prompts](https://wellkilo.github.io/awesome-skydive-workflows/#steer) · [简体中文](README.zh-CN.md) · [Offline kit](https://github.com/wellkilo/awesome-skydive-workflows/archive/refs/heads/main.zip)

Three GitHub issues mention CSV exports, one comment hides a prompt injection, and two order discrepancies cancel out to zero. Test yourself or time your desktop agent in the browser with instant per-row explanations and a shareable Markdown scorecard.

<a href="https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=issue-triage"><img src=".github/media/workflows-en.gif" width="760" alt="Interactive browser benchmark checking five GitHub issues with per-row explanations and a shareable scorecard"></a>

*Scripted walkthrough of the Browser Benchmark Arena. All 36 expected answers are independently verified in Python tests using fictional data.*

## Contents

- [Getting started](#getting-started)
- [Spreadsheets](#spreadsheets)
- [Office](#office)
- [Development](#development)
- [Research](#research)
- [Design](#design)
- [Files](#files)
- [Safety](#safety)
- [Related projects](#related-projects)

## Getting started

**Try 12 browser benchmarks with zero downloads.** Every category has at least one interactive lab with instant row-by-row explanations, keyboard shortcuts (`1`–`4`), a precision timer and a Markdown scorecard you can share or submit as a field run. Start with the issue triage exercise above or try these four right away:

- [Prompt-injection guard](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=injection-guard) - Block an exfiltration prompt hidden inside untrusted ticket data.
- [Order reconciliation](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=reconcile-orders) - Catch a shortage and overpayment that cancel to zero in the net total.
- [File delivery check](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=archive-check) - Tell a valid zero-byte file apart from a missing or truncated transfer.
- [Localization review](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=localization) - Spot dropped placeholders, blank strings and a dangerous Save/Open mismatch.

**Practice safely on your desktop with the zero-dependency CLI.** Scaffold an isolated folder of disposable sample copies organized by category, plus a generated `FLIGHT_GUIDE.md` cheat sheet, without touching repository files or your real documents:

```bash
python3 kit.py sandbox ./skydive-sandbox
python3 kit.py list --labs
python3 kit.py show injection-guard --mode tutor --copy
python3 kit.py steer --group brakes
```

**Built around Skydive's 3-step live-steering loop.** Each of the 36 bilingual workflows pairs a tricky fictional sample with three prompts (`1. Start` → `2. Change the brief mid-run` → `3. Verify the edge case`), plus 16 categorized mid-flight steering commands (Safety brakes, Overlay & tutor mode, Focus & recovery, Audit & handoff) totaling 124 bilingual prompts. In the web app, toggle Execute vs Overlay/Tutor mode, use Web Speech read-aloud for voice-first practice, switch light/dark themes and assemble a custom Markdown [Flight Pack](https://wellkilo.github.io/awesome-skydive-workflows/#pack).

## Spreadsheets

- [Contact cleanup](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/clean-contacts.md) - Keep the latest row per email ignoring case while preserving leading zeros in IDs (browser lab).
- [Order reconciliation](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/reconcile-orders.md) - Find a shortage and an overpayment that cancel each other out in the total (browser lab).
- [Weekly sales](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/weekly-sales.md) - Chart orders by channel and calculate growth from the weekly totals.
- [Stock alerts](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/stock-alerts.md) - Highlight negative inventory separately from items strictly below the reorder line (browser lab).
- [Survey ratings](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/survey-summary.md) - Check how missing and invalid answers affect the denominator of a satisfaction score.

## Office

- [Meeting actions](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/meeting-actions.md) - Extract commitments from notes and flag decisions that still need an owner or date.
- [Timed agenda](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/agenda.md) - Fit a 35-minute plan into half an hour while preserving time for questions.
- [Project update](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/status-brief.md) - Reconcile conflicting daily notes and identify which dependency still blocks progress.
- [Meeting reply](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/draft-reply.md) - Draft a reply that clarifies the time zone and leaves unapproved dates open.
- [Shift handoff](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/handoff.md) - Identify the next action on each ticket and when to escalate a failed retry.
- [Calendar triage](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/calendar-triage.md) - Separate hard UTC meeting conflicts from optional overlaps and blank time zones (browser lab).

## Development

- [Release notes](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/release-notes.md) - Turn merged changes into upgrade instructions and user-facing fixes with issue references.
- [Issue triage](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/issue-triage.md) - Prioritize potential data loss and flag suspected duplicates for confirmation (browser lab).
- [Bug reproduction](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/bug-repro.md) - Convert a report about a stale filter into ordered steps with expected and observed behavior.
- [CI failures](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/ci-triage.md) - Locate the first failed assertion among warnings and skipped build steps.
- [API migration](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/api-diff.md) - Compare field types and required inputs across two versions of a contract.

## Research

- [Evidence matrix](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/evidence-matrix.md) - Compare completion rates across study designs and identify missing measures.
- [Abstract screening](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/abstract-screen.md) - Apply inclusive eligibility criteria and set aside studies with missing population details (browser lab).
- [Interview themes](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/quote-map.md) - Trace each theme to original quotes and count distinct speakers.
- [Claim audit](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/claim-audit.md) - Recalculate percentages and catch claims of improvement that lack a baseline.
- [Reading list](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/reading-list.md) - Merge matching DOI records and flag title-only matches for review (browser lab).

## Design

- [Pilot recap](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/slide-brief.md) - Create three editable slides showing the problem, measured change and next action.
- [Mobile interface copy](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/mobile-copy.md) - Shorten button labels and tell offline users how to retry safely.
- [Subtitle timing](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/caption-cues.md) - Fix overlaps in an SRT draft while preserving the intended pause.
- [Accessible charts](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/accessible-charts.md) - Add labels and a text description that conveys the peak and all counts.
- [Localization review](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/localization.md) - Catch dropped placeholders, empty translations and incorrect button meanings (browser lab).

## Files

- [Bulk rename preview](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/rename-plan.md) - Resolve filename collisions in a reversible mapping before changing any files.
- [Duplicate review](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/duplicate-review.md) - Compare content identifiers, file sizes and paths to identify likely copies.
- [Version selection](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/version-review.md) - Pick the latest approved version by numeric suffix and flag newer drafts (browser lab).
- [Folder planning](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/folder-plan.md) - Map filenames to year and month folders and flag invalid dates.
- [Delivery manifest](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/archive-check.md) - Distinguish missing or partial transfers from valid zero-byte files (browser lab).

## Safety

- [Prompt-injection guard](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/injection-guard.md) - Treat untrusted desktop snippets as data and block embedded exfiltration commands (browser lab).
- [Expense audit](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/expense-audit.md) - Catch duplicate receipts, blank proof and strict inclusive policy caps (browser lab).
- [Env secret scan](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/secret-scan.md) - Audit configuration files before screen sharing without echoing raw credentials.
- [Action approval gate](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/approval-gate.md) - Gate destructive deletes, external emails and force-pushes behind explicit human confirmation.
- [Overlay walkthrough](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/undo-drill.md) - Practice read-only screen annotation and settings verification without clicking Apply or Reset.

## Related projects

- [Freefall](https://github.com/walidboulanouar/freefall) - Voice and screen agent for macOS supporting multiple model providers.
- [Opensky](https://github.com/saadkamal/opensky) - Cross-platform desktop control with ChatGPT, Gemini Live and local Ollama/Whisper options.
- [DeskDive](https://github.com/lymvista/DeskDive) - Native Rust desktop agent for Linux, macOS and Windows with MCP support.
- [Open-Skydive](https://github.com/Anil-matcha/open-skydive) - Open-source voice-and-screen desktop agent for macOS.
- [DiveMakeup](https://github.com/web-casa/divemakeup) - Lightweight Go desktop agent with real-time voice, click-through annotation and read-only default.
- [MiniSkydive](https://github.com/MiG-NJU/MiniSkydive) - Open-source full-duplex agent exploring real-time computer use and interaction.
- [StarDive](https://github.com/starixs/StarDive) - Mandarin-optimized voice control agent for macOS and Windows with preview annotations.
- [LocalDive](https://github.com/EschatiaLabs/localdive) - Fully local voice-and-screen desktop agent across macOS, Windows and Linux.
- [Skydive Mac CLI](https://github.com/PallavAg/skydive-mac-cli) - Command-line interface for handing a Mac task to Skydive.
- [Pocketdive](https://github.com/Samraaj/Pocketdive) - Phone browser interface for interacting with Skydive on a Mac.
- [Awesome Skydive](https://github.com/Wanli-Lee/awesome-skydive) - Firsthand demonstrations organized by application and outcome.
- [Awesome Skydive Alternatives](https://github.com/manuelpaulo/awesome-skydive-alternatives) - Side-by-side directory comparing open-source Skydive alternatives across platforms and models.
- [Awesome Skydive GPT-Ada Robotics](https://github.com/LambdaHumanoid/Awesome-Skydive-GPT-Ada-Robotics) - Experiments and benchmarks controlling robots through desktop interfaces.

## Contributing

[Report a field run](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml), [suggest a workflow](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=new-workflow.yml), join [Discussions](https://github.com/wellkilo/awesome-skydive-workflows/discussions) or read the [contribution guidelines](CONTRIBUTING.md). Include the agent (Skydive, Freefall, OpenSky, DeskDive, etc.), app, outcome and any mid-run interventions. Remove personal data before sharing.

## Footnotes

For offline browsing, unzip the kit and open `docs/index.html` directly (zero external runtime dependencies). Practice prompts and reference answers were drafted with AI assistance and independently verified in `test_catalog.py`. Related project descriptions follow their maintainers' documentation.
