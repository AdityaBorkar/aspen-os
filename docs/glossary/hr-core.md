# HR Core

People, org structure, and HR access. `$name="hrCore"` (camelCase legacy exception).

## Language

**Employee**:
Tenant employment record; source for onboarding, promotion, transfer, separation transitions.
_Avoid_: User, member, platform user

**Department**:
Tree node in the org chart with head assignment and move operations.
_Avoid_: Org branch, facility

**HR Role**:
HR-scoped permission bundle (`hrRole`); distinct from project, tenant, and platform roles.
_Avoid_: Tenant role, project role

**HR User**:
Access row binding a person to HR permissions and branch access.
_Avoid_: Platform user, tenant member
