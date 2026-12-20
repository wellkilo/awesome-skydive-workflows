# Awesome Skydive Workflows [![Awesome](https://awesome.re/badge.svg)](https://github.com/sindresorhus/awesome)

<a href="https://wellkilo.github.io/awesome-skydive-workflows/"><img src="docs/parachute.svg" align="right" width="130" alt="Parachute carrying a checked package"></a>

> OpenAI Skydive lets you guide a desktop task by voice or text and change instructions while the task is in progress.

**[Triage five GitHub issues](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=issue-triage)** · [Browse 30 workflows](https://wellkilo.github.io/awesome-skydive-workflows/) · [简体中文](README.zh-CN.md) · [Offline kit](https://github.com/wellkilo/awesome-skydive-workflows/archive/refs/heads/main.zip)

Three issues mention CSV exports. Which two might be duplicates? Try it yourself or copy the prompt for Skydive. Your browser checks each choice using fictional reports.

<a href="https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=issue-triage"><img src=".github/media/workflows-en.gif" width="700" alt="A browser exercise flags a Windows encoding bug incorrectly grouped with two Mac export reports"></a>

*Scripted walkthrough of the exercise. The desktop workflows await Skydive field tests.*

## Contents

- [Getting started](#getting-started)
- [Spreadsheets](#spreadsheets)
- [Office](#office)
- [Development](#development)
- [Research](#research)
- [Design](#design)
- [Files](#files)
- [Related projects](#related-projects)

## Getting started

Try two more tasks in your browser. [Reconcile five orders](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=reconcile-orders) to find payment errors that cancel out, or [check a file delivery](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=archive-check) to distinguish an empty file from a missing one. Neither exercise requires a download.

For a desktop task, start Skydive and open a blank editor. In the [release notes guide](https://wellkilo.github.io/awesome-skydive-workflows/#release-notes), choose **Copy first prompt + sample**. Paste it into Skydive. Midway through the draft, ask it to put the breaking change first. Check that the migration goes from `--out` to `--output` and that the draft stays local.

The 100 prompts come in English and Simplified Chinese. Each workflow has three steps to start, revise and verify the task. Ten additional [steering prompts](https://wellkilo.github.io/awesome-skydive-workflows/#steer) help when the wrong window opens or the task goes off course.

## Spreadsheets

- [Contact cleanup](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/clean-contacts.md) - Keep the latest row for each address while preserving leading zeros in contact IDs.
- [Order reconciliation](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/reconcile-orders.md) - Find a shortage and an overpayment that cancel each other out in the total.
- [Weekly sales](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/weekly-sales.md) - Chart orders by channel and calculate growth from the weekly totals.
- [Stock alerts](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/stock-alerts.md) - Highlight negative inventory separately from items below the reorder threshold.
- [Survey ratings](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/survey-summary.md) - Check how missing and invalid answers affect the denominator of a satisfaction score.

## Office

- [Meeting actions](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/meeting-actions.md) - Extract commitments from notes and flag decisions that still need an owner or date.
- [Timed agenda](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/agenda.md) - Fit a 35-minute plan into half an hour while preserving time for questions.
- [Project update](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/status-brief.md) - Reconcile conflicting daily notes and identify which dependency still blocks progress.
- [Meeting reply](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/draft-reply.md) - Draft a reply that clarifies the time zone and leaves unapproved dates open.
- [Shift handoff](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/handoff.md) - Identify the next action on each ticket and when to escalate a failed retry.

## Development

- [Release notes](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/release-notes.md) - Turn merged changes into upgrade instructions and user-facing fixes with issue references.
- [Issue triage](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/issue-triage.md) - Prioritize potential data loss and flag suspected duplicates for confirmation.
- [Bug reproduction](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/bug-repro.md) - Convert a report about a stale filter into ordered steps with expected and observed behavior.
- [CI failures](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/ci-triage.md) - Locate the first failed assertion among warnings and skipped build steps.
- [API migration](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/api-diff.md) - Compare field types and required inputs across two versions of a contract.

## Research

- [Evidence matrix](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/evidence-matrix.md) - Compare completion rates across study designs and identify missing measures.
- [Abstract screening](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/abstract-screen.md) - Apply eligibility criteria and set aside studies with missing population details.
- [Interview themes](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/quote-map.md) - Trace each theme to original quotes and count distinct speakers.
- [Claim audit](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/claim-audit.md) - Recalculate percentages and catch claims of improvement that lack a baseline.
- [Reading list](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/reading-list.md) - Merge matching DOI records and flag title-only matches for review.

## Design

- [Pilot recap](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/slide-brief.md) - Create three editable slides showing the problem, measured change and next action.
- [Mobile interface copy](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/mobile-copy.md) - Shorten button labels and tell offline users how to retry safely.
- [Subtitle timing](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/caption-cues.md) - Fix overlaps in an SRT draft while preserving the intended pause.
- [Accessible charts](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/accessible-charts.md) - Add labels and a text description that conveys the peak and all counts.
- [Localization review](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/localization.md) - Catch dropped placeholders, empty translations and incorrect button meanings.

## Files

- [Bulk rename preview](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/rename-plan.md) - Resolve filename collisions in a reversible mapping before changing any files.
- [Duplicate review](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/duplicate-review.md) - Compare content identifiers, file sizes and paths to identify likely copies.
- [Version selection](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/version-review.md) - Pick the latest approved version by numeric suffix and flag newer drafts.
- [Folder planning](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/folder-plan.md) - Map filenames to year and month folders and flag invalid dates.
- [Delivery manifest](https://github.com/wellkilo/awesome-skydive-workflows/blob/main/workflows/archive-check.md) - Distinguish missing or partial transfers from valid zero-byte files.

## Related projects

- [Freefall](https://github.com/walidboulanouar/freefall) - Voice and screen agent with multiple model providers.
- [Opensky](https://github.com/saadkamal/opensky) - Cross-platform desktop control with local model options.
- [DeskDive](https://github.com/lymvista/DeskDive) - Native Rust desktop agent for Linux, macOS and Windows.
- [Skydive Mac CLI](https://github.com/PallavAg/skydive-mac-cli) - Command-line interface for handing a Mac task to Skydive.
- [Pocketdive](https://github.com/Samraaj/Pocketdive) - Phone browser interface for interacting with Skydive on a Mac.
- [Awesome Skydive](https://github.com/Wanli-Lee/awesome-skydive) - Firsthand demonstrations organized by application and outcome.
- [Awesome Skydive Robotics](https://github.com/LambdaHumanoid/Awesome-skydive-robotics) - Experiments in controlling robots through desktop interfaces.

## Contributing

[Report a run](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml), [suggest a task](https://github.com/wellkilo/awesome-skydive-workflows/discussions) or read the [contribution guidelines](CONTRIBUTING.md). Include the app, outcome and any manual corrections. Remove personal data before sharing.

## Footnotes

For offline browsing, unzip the kit and open `docs/index.html`. The practice prompts and reference answers were drafted with AI assistance. The related project descriptions follow their maintainers’ documentation.
