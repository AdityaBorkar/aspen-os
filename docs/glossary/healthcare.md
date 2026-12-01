# Healthcare

Hospital core plus specialty overlays. `healthcare` depends on `masters`; `emr`, `diagnostics`, `pharmacy`, `inpatient` depend on `healthcare` and reuse `healthcare_*` tables.

## Language

**Patient**:
Person receiving care; anchor for appointments, encounters, orders, billing.
_Avoid_: Customer, member, user

**Encounter**:
Single care interaction aggregating diagnoses, prescriptions, notes, and charges.
_Avoid_: Appointment, visit log (inpatient sense)

**Appointment**:
Scheduled slot binding patient, practitioner, and facility.
_Avoid_: Calendar event, encounter

**Care Overlay**:
Specialty extension (emr case sheets, diagnostics order-to-report, pharmacy dispense, inpatient stay/nursing) writing to shared `healthcare_*` tables.
_Avoid_: Module (platform sense), package
