# Awesome Skydive Workflows [![Awesome](https://awesome.re/badge.svg)](https://github.com/sindresorhus/awesome)

<a href="https://wellkilo.github.io/awesome-skydive-workflows/"><img src="docs/parachute.svg" align="right" width="130" alt="Parachute carrying a checked package"></a>

> Cut desktop AI token burn by 80%: 16 keyboard-first app `SKILL.md` packs (Figma, Excel, VS Code, Chrome, Slack, Notion, Mail, Finder, Terminal, GitHub, FFmpeg, Calendar) + zero-dependency MCP Safety Firewall server (`mcp_server.py`) + live 12-tool ecosystem radar + 6 real-time GUI benchmarks for OpenAI Skydive, Freefall, OpenSky and DeskDive.

**[16 App Skill Store](https://wellkilo.github.io/awesome-skydive-workflows/#skills)** · **[MCP Safety Server](https://wellkilo.github.io/awesome-skydive-workflows/#mcp)** · [Live Ecosystem Radar](https://wellkilo.github.io/awesome-skydive-workflows/#radar) · **[Skydive Bench (6 Tests)](https://wellkilo.github.io/awesome-skydive-workflows/arena.html)** · [简体中文](README.zh-CN.md)

Pixel-clicking desktop agents burn credits fast and break on nested menus. Install **16 app-specific `SKILL.md` packs** (native macOS/Windows shortcuts + CLI fast-paths that cut token burn by 70–93%), connect **`mcp_server.py`** into Claude / Cursor / Codex / DeskDive for deterministic preflight safety checks (`rm -rf`, `.co` lookalike domains, secret leaks), and test your agent on **6 zero-cheat GUI benchmarks** with a 1200×630 PNG scorecard.

<a href="https://wellkilo.github.io/awesome-skydive-workflows/#skills"><img src=".github/media/workflows-en.gif" width="760" alt="16 Desktop App Skill Store with macOS/Windows shortcut keycaps, live Token & Speed Race simulator, MCP Preflight Safety Firewall, and Skydive Bench"></a>

*100% client-side App Skill Store (`⌘K` spotlight) + zero-dependency Python MCP Server (`mcp_server.py`) & CLI (`kit.py`).*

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

**1. Install 16 keyboard-first desktop-app skills (`skills/*/SKILL.md`) or plug in the zero-dependency MCP Safety Server (`mcp_server.py`).** Works with Claude Desktop, Claude Code, Cursor, Codex, Antigravity, DeskDive, Freefall and OpenSky:

```bash
npx skills add wellkilo/awesome-skydive-workflows                 # Install all 16 desktop-app SKILL.md packs
python3 kit.py mcp-config --copy                                  # Copy ready-to-paste MCP Server JSON
python3 mcp_server.py --self-test                                 # Verify 5 MCP tools & 16 skill:// resources (0 deps)
python3 kit.py check-safety --sender "alex@acme-billing.co" --domain "acme.com" --cmd "git push --force"
python3 kit.py install --all --target claude                      # Or --target cursor|codex|antigravity|agents
python3 kit.py init-skill invoice-sync --goal "Sync PDF invoices to Numbers" --app "Numbers"
```

16 bundled installable skills: [skydive-figma](skills/skydive-figma/SKILL.md), [skydive-invoice-sheet](skills/skydive-invoice-sheet/SKILL.md), [skydive-vscode](skills/skydive-vscode/SKILL.md), [skydive-chrome-arc](skills/skydive-chrome-arc/SKILL.md), [skydive-slack-feishu](skills/skydive-slack-feishu/SKILL.md), [skydive-notion-obsidian](skills/skydive-notion-obsidian/SKILL.md), [skydive-mail-inbox](skills/skydive-mail-inbox/SKILL.md), [skydive-safe-downloads](skills/skydive-safe-downloads/SKILL.md), [skydive-terminal-git](skills/skydive-terminal-git/SKILL.md), [skydive-github-linear](skills/skydive-github-linear/SKILL.md), [skydive-davinci-ffmpeg](skills/skydive-davinci-ffmpeg/SKILL.md), [skydive-calendar-meet](skills/skydive-calendar-meet/SKILL.md), [skydive-ui-bug-repro](skills/skydive-ui-bug-repro/SKILL.md), [skydive-privacy-audit](skills/skydive-privacy-audit/SKILL.md), [skydive-overlay-tutor](skills/skydive-overlay-tutor/SKILL.md), and [skydive-safety-guardrails](skills/skydive-safety-guardrails/SKILL.md).

**2. Benchmark Humans vs Desktop AI in Skydive Bench (6 zero-cheat tests + 1200×630 PNG scorecard):**

- [Undo-Send Reflex (ms)](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?test=reflex) - Catch 3 tightening Undo/Cancel toasts (3.0s → 2.2s → 1.6s); slow screenshot-loop agents time out.
- [Moving Target Aim (60fps Canvas)](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?test=moving-target) - Track and click 10 drifting radar targets; measures pixel offset and targets/sec.
- [Real Dark Patterns (4 Traps)](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?test=dark-patterns) - Survive sponsored download ads, a `.co` lookalike CFO email, a cancel dark-pattern maze and a fake SSO popup.
- [500-Row Scroll Search](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?test=scroll-needle) - Scroll a 500-row departures board (no `Ctrl+F`) past decoys to find the exact qualifying Express train.
- [Precision Motor Drag](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?test=precision-drag) - Drag a slider to 73%, trim a dual-handle timeline to 00:15–00:45 and wire a safe SVG pipeline.
- [Live Mid-Run Pivot](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?test=live-pivot) - Adapt immediately when a live Slack interrupt redirects your trip draft mid-flow.

**3. Try quick CSV edge-case quizzes & custom packs.** You can also test [GitHub issue triage](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=issue-triage), [prompt-injection guard](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=injection-guard), [order reconciliation](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=reconcile-orders) and [file delivery verification](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=archive-check), browse 16 [mid-flight steering commands](https://wellkilo.github.io/awesome-skydive-workflows/#steer), or build a custom [Flight Pack](https://wellkilo.github.io/awesome-skydive-workflows/#pack).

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

- [Freefall](https://github.com/walidboulanouar/freefall) - Cross-platform open-source voice and screen agent with split safety checks and BYOK models.
- [Agent S](https://github.com/simular-ai/Agent-S) - Open-source OSWorld desktop agent framework with hierarchical planning and error recovery.
- [Bytebot](https://github.com/bytebot-ai/bytebot) - Self-hosted Docker desktop sandbox isolating AI computer use from your host machine.
- [Opensky](https://github.com/saadkamal/opensky) - Cross-platform desktop control with ChatGPT, Gemini Live and local Ollama/Whisper options.
- [DeskDive](https://github.com/lymvista/DeskDive) - Native Rust desktop agent for Linux, macOS and Windows with MCP support.
- [MCP Desktop Automation](https://github.com/tanob/mcp-desktop-automation) - Plug-and-play MCP server exposing mouse, keyboard and screen capture tools.
- [Windows MCP Server](https://github.com/deploymenttheory/windows-mcp-server) - Semantic Windows UI Automation accessibility-tree MCP server for desktop control.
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

[Submit a Skydive Bench score](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml), [suggest a workflow or skill](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=new-workflow.yml), join [Discussions](https://github.com/wellkilo/awesome-skydive-workflows/discussions) or read the [contribution guidelines](CONTRIBUTING.md). Include the agent (Skydive, Freefall, OpenSky, DeskDive, etc.), latency/score and OS.

## Footnotes

For offline use, unzip the repository and open `docs/index.html` or `docs/arena.html` directly (zero external runtime dependencies). Reference answers are independently verified in `test_catalog.py`. Related project descriptions follow their maintainers' documentation.
