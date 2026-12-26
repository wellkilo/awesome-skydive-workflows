---
name: skydive-invoice-sheet
description: Extract PDF invoices and receipts from a local folder into a clean Excel, Numbers, or CSV reconciliation table while preserving leading zeros, separating currencies, and flagging duplicates or policy cap overages.
---

# Batch PDF Invoices to Spreadsheet

Turn a folder of mixed PDF receipts or billing exports into an auditable expense or reconciliation workbook.

## When to use

- Preparing monthly expense reports, vendor reconciliations, or tax folders from local PDFs/CSVs.
- Driving Excel, Numbers, or Google Sheets with Skydive, Freefall, OpenSky, or DeskDive.

## Procedure

1. **Duplicate the workspace**
   - Keep all source PDFs and raw CSV tabs strictly read-only. Create a new sheet (`Reconciled` or `Expenses`).
2. **Extract structured columns**
   - Columns: `Filename`, `Date`, `Vendor`, `Invoice_ID`, `Amount`, `Currency`, `Policy_Status`, `Notes`.
   - Format `Invoice_ID` / `Order_ID` columns as **Text** so leading zeros (`007`, `03`) are never stripped.
   - Leave unreadable or missing amounts **blank** (`—`), never `0`, so missing records stay distinct from genuine zero-amount items.
3. **Apply audit checks**
   - Flag duplicate `Invoice_ID`s (exact or case-insensitive) without deleting rows.
   - Apply inclusive policy caps accurately (e.g., `<= 100` is approved, strictly `> 100` is flagged over-cap).
   - Separate currencies into distinct subtotals — never `SUM` USD, EUR, and CNY in one cell.
   - Compute both **Net Difference** and **Absolute Difference** (`SUM(ABS(gap))`) so offsetting errors (`-5` and `+5`) cannot hide behind a `0` total.
4. **Verify & stop before payout**
   - Confirm row count equals source file count and cite exact totals for Approved vs Flagged rows.
   - Save locally as a draft only — never click Wire, Pay, or Submit Expense.

## Safety guardrails

- Never send financial files externally or trigger payouts/transfers.
- Never fabricate missing dates, tax IDs, or exchange rates.
