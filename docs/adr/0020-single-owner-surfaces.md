# 0020 — Single-owner surfaces and domain ownership

Each business capability has exactly one owning module: `@aspen-os/dms` owns files, platform `comms` owns notifications/inbox, `@aspen-os/notes` owns notes, `@aspen-os/announcement` (`$name="announcement"`, deps `["hrCore"]`, emits `announcement.published`) owns broadcasts with comms delivering, `@aspen-os/calendar` owns reminders/events including the task bridge. `crm`, `fleet`, `reports` remain name-only stubs with no API to infer.

We chose explicit no-duplication over local convenience: second reminder, notification, note, or file surfaces are rejected even when a domain wants its own.
