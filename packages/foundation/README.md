# @aspen-os/foundation

Shared constants plus the Masters domain module for the Aspen OS framework: polymorphic tenant master data (contacts, addresses, integration connections, entities, payment methods, units of measure, labels, org branches, settings) and the `as const` enums every domain module shares.

Merged from the former `@aspen-os/constants` and `@aspen-os/masters` packages — import everything from `@aspen-os/foundation`.

## Overview

Every masters entity is scoped to an owner via a `(entityType, entityId)` pair (`master_entity_type`: `organization` | `branch` | `connection` | `contact` | `entity`). This surface was extracted from `@aspen-os/organization`.

`connection` is an **integration connection** to an external API/entity (not a business relationship). Credentials are stored in the platform `kvStore` and referenced by `credentialRef`; workflows support endpoint `check` and credential `rotateCredential`. Business relationships are `contact` records with a `CONTACT_TYPE`.

**Package**: `@aspen-os/foundation`  
**Module name**: `"masters"` (`p.masters`)  
**Tables**: 12 tenant tables (`master_` prefix + `org_branch`)  
**Validation**: Valibot for all input schemas

## Workflow groups

```ts
platform.masters.addresses; // create, delete, get, list, update
platform.masters.connections; // check, create, delete, get, rotateCredential, update
platform.masters.contacts; // create, delete, get, list, remove, update
platform.masters.entities; // create, delete, get, list, update
platform.masters.paymentMethods; // activate, create, deactivate, delete, get, list, setPrimary, update
platform.masters.unitsOfMeasure; // create, delete, get, list, update
```

All create/list operations take `entityType` + `entityId` for the polymorphic scope, except `contacts` where the scope is optional (omit both for global address-book entries absorbed from DMS). The `connections` group is bound to the platform `kvStore` unit (management-hybrid getter).

## Quick Start

```ts
import { Masters } from "@aspen-os/foundation";
import { TenantPlatform } from "@aspen-os/platform/server";

const masters = Masters.create();

const platform = TenantPlatform.create(config, [masters]);

await platform.prepare();

// Org-scoped insurer contact
await platform.masters.contacts.create({
	input: {
		entityType: "organization",
		entityId: orgId,
		name: "ICICI Lombard",
		type: "insurer",
		email: "claims@icicilombard.com",
	},
});

// Integration connection (credential stored in kvStore)
await platform.masters.connections.create({
	input: {
		entityType: "organization",
		entityId: orgId,
		name: "SeaweedFS Admin API",
		type: "api_key",
		baseUrl: "https://storage.example.com",
		credential: { apiKey: "..." },
	},
});

await platform.masters.connections.check({ id: connectionId });
await platform.masters.connections.rotateCredential({
	id: connectionId,
	credential: { apiKey: "..." },
});
```

## Constants

Shared `as const` enums (branch types, contact types, UOM categories, channel types, note types, …) plus ISO 3166-1 country-code utilities — import from the package root:

```ts
import { ORG_BRANCH_TYPE, type OrgBranchType } from "@aspen-os/foundation";
```

See the Fumadocs pages (`packages/foundation/docs/`) for the full reference.
