# Inventory

Perpetual stock movement ledger. Depends on `masters`, `products`.

## Language

**Stock Entry**:
Submitted inbound/outbound/movement document posting to the ledger.
_Avoid_: Stock ledger (postings), item

**Reservation**:
Soft hold of quantity against a future issue; released by pick or cancellation.
_Avoid_: Pick list, reorder rule

**Batch**:
Lot-tracked quantity with expiry; sibling to serial-tracked identity.
_Avoid_: Serial, warehouse

**Reconciliation**:
Count-vs-book adjustment document with submit lifecycle.
_Avoid_: Stock entry, audit log
