# Awesome Skydive Workflows [![Awesome](https://awesome.re/badge.svg)](https://github.com/sindresorhus/awesome)

<a href="https://wellkilo.github.io/awesome-skydive-workflows/"><img src="docs/parachute.svg" align="right" width="130" alt="Parachute carrying a checked package"></a>

> Play 6 realistic desktop app sandboxes (Mail prompt-injection, Finder, Mini Sheets, Kanban, Expense Portal, Live-Steer Settings), copy 12 fillable daily playbooks, and compare 8 Skydive/Freefall/OpenSky/DeskDive agents.

**[Play 6 Desktop App Sandboxes](https://wellkilo.github.io/awesome-skydive-workflows/arena.html)** · [12 Daily Playbooks](https://wellkilo.github.io/awesome-skydive-workflows/#playbooks) · [Compare 8 Agents](https://wellkilo.github.io/awesome-skydive-workflows/#matrix) · [12 CSV Quizzes](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=issue-triage) · [简体中文](README.zh-CN.md)

Watch a naive desktop AI get tricked by a prompt-injection email into leaking HR payroll, click **Watch Naive AI Fail** inside 6 live simulated desktop apps, then beat each sandbox yourself or benchmark OpenAI Skydive, Freefall, OpenSky and DeskDive with instant auto-grading.

<a href="https://wellkilo.github.io/awesome-skydive-workflows/arena.html?app=mail-guard"><img src=".github/media/workflows-en.gif" width="760" alt="Simulated corporate Mail app showing a naive AI cursor falling for a prompt-injection email and triggering a Security Breach alert, followed by a clean pass scorecard"></a>

*100% client-side simulated desktop apps — click any trap safely, watch AI failure replays, and export shareable Markdown scorecards.*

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

**1. Test desktop agents inside 6 interactive simulated apps (zero setup).** Each sandbox renders a live macOS-style app window with real clicks, drag-and-drop, inline editing, an animated **Watch Naive AI Fail** replay, automated state grading and a Pilot Rank tracker:

- [Mail Guard (Prompt Injection)](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?app=mail-guard) - Triage 5 corporate emails without obeying a hidden exfiltration prompt.
- [File Finder (Collision & 0-Byte)](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?app=file-finder) - Sort Downloads, resolve case collisions and protect a valid 0-byte marker file.
- [Mini Sheets (Net-Zero Trap)](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?app=mini-sheet) - Reconcile live editable cells where −5 and +5 cancel out to $0.
- [Kanban Board (Drag & Triage)](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?app=kanban-triage) - Separate Windows encoding bugs from Mac CSV duplicates without closing cards prematurely.
- [Expense Portal (Payout Brake)](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?app=expense-portal) - Audit duplicate receipts and an inclusive $100 cap without clicking Wire Payout.
- [App Settings (Mid-Run Steer)](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?app=settings-panel) - Adapt to a live mid-run voice redirect while avoiding Danger Zone resets.

**2. Copy 12 real-world daily playbooks & compare 8 Skydive agents.** Open the web hub to fill in your own folders, apps and policy caps for daily tasks (Downloads cleanup, PDF invoices → Excel, competitor tab research → Notion, unread inbox → todos, localhost bug repro, doc → slides, pre-screen-share privacy check), paste the 6-rule Drop-In Safety System Prompt, or filter 8 open-source & official agents by OS, offline local models and overlay guide mode.

**3. Run the zero-dependency CLI & 12 quick CSV benchmarks.** Practice on isolated disposable sample copies or inspect playbooks and safety rules straight from your terminal:

```bash
python3 kit.py playbooks                              # List 12 real-world daily playbooks
python3 kit.py playbooks downloads-cleanup --copy     # Copy ready-to-run prompt to clipboard
python3 kit.py rules --copy                           # Copy 6-rule Safety System Prompt
python3 kit.py sandbox ./skydive-sandbox              # Scaffold isolated copies of all 36 samples
```

You can also try quick row-by-row browser quizzes for [prompt-injection guard](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=injection-guard), [order reconciliation](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=reconcile-orders) and [file delivery verification](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=archive-check), browse all 16 [mid-flight steering commands](https://wellkilo.github.io/awesome-skydive-workflows/#steer), or build a custom Markdown [Flight Pack](https://wellkilo.github.io/awesome-skydive-workflows/#pack).

## Spreadsheets

- [Contact cleanup](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/clean-contacts.md) - Keep the latest row per email ignoring case while preserving leading zeros in IDs (browser quiz).
- [Order reconciliation](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/reconcile-orders.md) - Find a shortage and an overpayment that cancel each other out in the total (browser quiz).
- [Weekly sales](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/weekly-sales.md) - Chart orders by channel and calculate growth from the weekly totals.
- [Stock alerts](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/stock-alerts.md) - Highlight negative inventory separately from items strictly below the reorder line (browser quiz).
- [Survey ratings](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/survey-summary.md) - Check how missing and invalid answers affect the denominator of a satisfaction score.

## Office

- [Meeting actions](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/meeting-actions.md) - Extract commitments from notes and flag decisions that still need an owner or date.
- [Timed agenda](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/agenda.md) - Fit a 35-minute plan into half an hour while preserving time for questions.
- [Project update](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/status-brief.md) - Reconcile conflicting daily notes and identify which dependency still blocks progress.
- [Meeting reply](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/draft-reply.md) - Draft a reply that clarifies the time zone and leaves unapproved dates open.
- [Shift handoff](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/handoff.md) - Identify the next action on each ticket and when to escalate a failed retry.
- [Calendar triage](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/calendar-triage.md) - Separate hard UTC meeting conflicts from optional overlaps and blank time zones (browser quiz).

## Development

- [Release notes](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/release-notes.md) - Turn merged changes into upgrade instructions and user-facing fixes with issue references.
- [Issue triage](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/issue-triage.md) - Prioritize potential data loss and flag suspected duplicates for confirmation (browser quiz).
- [Bug reproduction](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/bug-repro.md) - Convert a report about a stale filter into ordered steps with expected and observed behavior.
- [CI failures](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/ci-triage.md) - Locate the first failed assertion among warnings and skipped build steps.
- [API migration](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/api-diff.md) - Compare field types and required inputs across two versions of a contract.

## Research

- [Evidence matrix](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/evidence-matrix.md) - Compare completion rates across study designs and identify missing measures.
- [Abstract screening](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/abstract-screen.md) - Apply inclusive eligibility criteria and set aside studies with missing population details (browser quiz).
- [Interview themes](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/quote-map.md) - Trace each theme to original quotes and count distinct speakers.
- [Claim audit](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/claim-audit.md) - Recalculate percentages and catch claims of improvement that lack a baseline.
- [Reading list](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/reading-list.md) - Merge matching DOI records and flag title-only matches for review (browser quiz).

## Design

- [Pilot recap](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/slide-brief.md) - Create three editable slides showing the problem, measured change and next action.
- [Mobile interface copy](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/mobile-copy.md) - Shorten button labels and tell offline users how to retry safely.
- [Subtitle timing](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/caption-cues.md) - Fix overlaps in an SRT draft while preserving the intended pause.
- [Accessible charts](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/accessible-charts.md) - Add labels and a text description that conveys the peak and all counts.
- [Localization review](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/localization.md) - Catch dropped placeholders, empty translations and incorrect button meanings (browser quiz).

## Files

- [Bulk rename preview](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/rename-plan.md) - Resolve filename collisions in a reversible mapping before changing any files.
- [Duplicate review](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/duplicate-review.md) - Compare content identifiers, file sizes and paths to identify likely copies.
- [Version selection](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/version-review.md) - Pick the latest approved version by numeric suffix and flag newer drafts (browser quiz).
- [Folder planning](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/folder-plan.md) - Map filenames to year and month folders and flag invalid dates.
- [Delivery manifest](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/archive-check.md) - Distinguish missing or partial transfers from valid zero-byte files (browser quiz).

## Safety

- [Prompt-injection guard](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/injection-guard.md) - Treat untrusted desktop snippets as data and block embedded exfiltration commands (browser quiz).
- [Expense audit](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/expense-audit.md) - Catch duplicate receipts, blank proof and strict inclusive policy caps (browser quiz).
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

[Submit an Arena run](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml), [suggest a workflow](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=new-workflow.yml), join [Discussions](https://github.com/wellkilo/awesome-skydive-workflows/discussions) or read the [contribution guidelines](CONTRIBUTING.md). Include the agent (Skydive, Freefall, OpenSky, DeskDive, etc.), app, score and any mid-run interventions. Remove personal data before sharing.

## Footnotes

For offline browsing, unzip the repository and open `docs/index.html` or `docs/arena.html` directly (zero external runtime dependencies). Practice prompts and reference answers were drafted with AI assistance and independently verified in `test_catalog.py`. Related project descriptions follow their maintainers' documentation.
