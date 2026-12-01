# 0019 — Build to .output with in-place package.json rewrite

`bun run ../../scripts/build.ts` from a package dir deletes/recreates `.output/` and rewrites `package.json` exports/bin to `.output/` paths in place; `bun run build --dev` rewrites exports back to `./src/*` without emitting. Raw-source `announcement`/`compliance` export `./src/index.ts` directly. Never commit `.output/`.

We chose emitted builds with dev-source switching over checked-in dists for reviewability; the cost is dirty `package.json` state after builds.

## Consequences

- Rebuild build-step deps (esp. `platform`) before typechecking dependents after a clean checkout.
- `bun run clean` deletes `node_modules`, `.nx`, `.output/`, `.local`, **and `bun.lock`** — only use when lockfile loss is intended.
