# Architecture baseline

## Scope

This document records the architecture that exists on the Milestone 42 starting branch. It is not a target-state claim.

## Runtime layers

1. **Presentation** — React pages and components under `src/pages/` and `src/components/`.
2. **Application workflows** — UI orchestration and reusable business flows under `src/services/`.
3. **Browser data layer** — `src/services/dataLayer.ts` reads and writes records to browser `localStorage`.
4. **Seed/demo data** — `src/services/seedData.ts` supplies fictional tenants, products and borrowers.

The app is built as a Vite single-page application. It is not currently a deployed multi-tenant API service. The Supabase client package is declared as a dependency, but this baseline does not establish a verified Supabase-backed persistence path.

## Current service responsibilities

- `dataLayer.ts`: tenant, borrower, product, loan, M-Pesa transaction and audit-log storage.
- `loanLifecycle.ts`: application, KYC, decision, cooling-off, disbursement and repayment workflow simulation.
- `complianceEngine.ts`: client-side checks for consent, affordability, contact limits, KFS, cooling-off and in-duplum.
- `seedData.ts`: fictional demo records.
- `ComplaintsManagement.tsx`: complaints UI and localStorage-backed demo records.
- `ComplianceIncidentManager.tsx`: compliance incident UI and localStorage-backed demo records.

## Trust boundaries and known limitations

- Browser storage can be edited or cleared by the user and is not an authoritative ledger.
- Tenant IDs and filtering in client code do not provide tenant isolation or authorization.
- The M-Pesa flow is simulated. It is not a Daraja callback or reconciliation implementation.
- The affordability calculation uses estimated income derived from a credit score in the current demo logic. It is not a verified affordability assessment.
- The v2 audit hash helper is a simple non-cryptographic hash. It must not be described as tamper-proof.
- The v2 UI and service layer use different status and field conventions from the v1 domain reference.
- No production credentials should be stored in this repository or exposed through Vite environment variables.

## Target production boundary

A production architecture should separate:
- browser UI and borrower experience;
- authenticated API and tenant-resolution middleware;
- domain services and explicit lifecycle state machines;
- database repositories and tenant isolation;
- payment, KYC, CRB, SMS and email adapters;
- audit, monitoring, reporting and operational jobs.

The server must own authorization, state transitions, financial calculations, idempotency, audit integrity and tenant isolation. The UI should consume versioned API contracts rather than own the system of record.

## Validation

Milestone 42 adds baseline repository smoke tests, TypeScript checking and a Vite production build in GitHub Actions. These checks are not a substitute for domain, security, integration or end-to-end testing.
