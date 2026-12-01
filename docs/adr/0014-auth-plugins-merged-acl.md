# 0014 — better-auth plugins with merged module ACLs

Auth stays on a single better-auth realm (admin/org/apiKey/passkey/emailOTP plugins); each module declares `defineAcl` and `AuthUnit.applyModuleAcl` merges them at `$prepareInfra`. `auth.gen.ts` is regenerated, never hand-edited.

We chose code-declared ACLs over DB permission rows for reviewability; the risk is drift if generated output is edited by hand.
