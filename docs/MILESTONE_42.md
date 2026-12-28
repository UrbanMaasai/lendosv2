# Milestone 42 — Consolidation baseline

## Branch protection constraint

- Repository: `UrbanMaasai/lendosv2`
- Working branch: `milestone-42/consolidation-baseline`
- Base: `white-label-lending-platform-f0085`
- Base commit: `13a5f7f91a94233865bdae537b0faf2c05578c01`
- `main` is not the implementation target. Do not merge, overwrite, delete or deploy as part of this milestone.

## Deliverables

### 42.1 Repository baseline
- Replace the one-line README with setup, validation, configuration and current-runtime limitations.
- Add a safe `.env.example` that contains no credentials.
- Add a baseline Node test command and repository-structure smoke tests.

### 42.2 CI
- Run `npm ci`, `npm test`, `npm run typecheck` and `npm run build` on pushes to the working branch and pull requests.
- Keep test scope transparent. The initial tests are repository smoke tests, not lending-domain tests.

### 42.3 Architecture
- Record the actual React/Vite/localStorage architecture.
- Separate current demo behavior from the production target.
- Document security and integration trust boundaries.

### 42.4 Domain mapping
- Preserve the v2 user experience.
- Use the v1 snapshot as a domain reference.
- Document entity mapping, incompatible statuses/fields and migration risks.
- Do not bulk-copy v1 services or merge the two codebases without review.

## Exit criteria

- README and configuration contract are present.
- Architecture and domain mapping documents are present.
- Baseline smoke tests, TypeScript check and production build run in CI.
- No secrets are committed.
- No changes are made to `main`.
- No production deployment or merge occurs in this milestone.

## Deferred work

This milestone does not turn the browser demo into a production lending system. Server-side tenancy, authentication/authorization, database persistence, financial ledger correctness, live integrations, domain-level tests, security testing and deployment remain separate engineering work.
