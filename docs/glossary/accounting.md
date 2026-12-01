# Accounting

ERP finance: GL, AR/AP, procurement, assets, tax. Depends on `masters`.

## Language

**Chart of Accounts**:
Tenant account tree; every posting resolves through it.
_Avoid_: Account (single row), ledger (postings)

**Journal**:
Balanced debit/credit document posting `gl_entry` rows; supports hold/cancel/reverse.
_Avoid_: GL entry, payment entry

**Sales/Purchase Document**:
Staged trade paper (order, receipt/delivery note, invoice) with submit/close lifecycle.
_Avoid_: Journal, stock entry

**Fiscal Year**:
Posting boundary gating open/close and reports (trial balance, P&L, balance sheet).
_Avoid_: Leave period, financial year variant
