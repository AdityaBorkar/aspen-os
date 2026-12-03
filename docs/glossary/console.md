# Console

Control-plane administration: organizations, tenants, contractors, membership.

## Language

**Managed Organization**:
Control-plane companion row (`managed_organization`, PK shared with better-auth `organizations.id`) holding branding and tenant linkage.
_Avoid_: Organization (auth table), tenant, client

**Tenant Record**:
Provisioning row (`tenant` table) with connection params and `tenant_status`; points at an isolated database.
_Avoid_: Managed organization, workspace, database

**Contractor**:
External operating party represented directly by a platform `user`; tenants link to it via `managed_organization.contractor_id`.
_Avoid_: Supplier, vendor, tenant

**Tenant Member**:
`member` row (userId × organizationId × role) granting access to a tenant; active tenant is `session.activeOrganizationId`.
_Avoid_: Project member, group member, HR user

**Platform Admin**:
Global `user.role="platform_admin"` with zero `member` rows; inspects tenants only via impersonation.
_Avoid_: Tenant admin, superuser
