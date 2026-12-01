# Masters

Tenant master-data and shared constants. Package `foundation`, `$name="masters"`.

## Language

**Master Entity**:
Canonical business party or thing (customer, supplier, contact holder) referenced by ERP docs.
_Avoid_: Account, client

**Contact**:
Person-level reachability record attached to a master entity.
_Avoid_: User, member

**Address**:
Postal location attached to a master entity or branch.
_Avoid_: Location (shift sense)

**Org Branch**:
Operating branch of the tenant org; anchor for stock, access, and documents.
_Avoid_: Department, facility

**Unit of Measure**:
Convertible quantity unit with base-unit invariant; only one base per dimension.
_Avoid_: Unit (platform sense), UOM variant spellings

**Label**:
Tenant-scoped tag applied to entities for grouping and filtering.
_Avoid_: Tag, category

**Payment Method**:
Reusable tender definition used by billing and receipts.
_Avoid_: Payment entry, transaction type
