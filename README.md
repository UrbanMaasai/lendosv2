# Lending OS

White-label lending platform for licensed Digital Credit Providers, designed around Kenya-first lending operations.

## Current baseline

This repository preserves the **Lending OS v2 React/Vite user experience**. The current runtime is a browser-side demonstration, not a production lending backend:

- React 18, TypeScript, Vite and Tailwind CSS.
- Admin, borrower, portfolio, collections, complaints, compliance and platform-management screens.
- Workflow and compliance logic in `src/services/`.
- Demo records persisted in browser `localStorage`.
- M-Pesa flows and other integrations are simulated. No live payment, CRB, KYC, SMS or email integration is established by this baseline.

See [Architecture](docs/ARCHITECTURE.md), [Domain Mapping](docs/DOMAIN_MAPPING.md), and [Milestone 42](docs/MILESTONE_42.md).

## Requirements

- Node.js 22
- npm (use the committed `package-lock.json`)

## Local development

```bash
npm ci
cp .env.example .env
npm run dev
```

Vite prints the local development URL when the server starts.

## Validation

```bash
npm test
npm run typecheck
npm run build
```

The current test suite is a repository-baseline smoke suite. It checks the expected app and service structure. It does **not** yet prove lending calculations, tenant isolation, compliance controls, payment processing or production security. Those require dedicated domain and integration tests.

## Configuration

See `.env.example`. Vite variables prefixed with `VITE_` are bundled into client-side code and must never contain secrets. The current localStorage demo does not yet consume the API URL setting. Do not add provider credentials to this frontend repository.

## Data and security warning

Do not use this demo with real borrower information or production credentials. Browser localStorage is not a secure database, tenant separation is not a server-enforced boundary, and the seeded borrower/tenant records are fictional. The demo hash-chain implementation is not a production-grade audit control.

A production release requires a server-side API, authenticated tenant context, durable database, server-side authorization, verified integrations, operational monitoring, security testing and regulatory sign-off.

## Repository direction

- Preserve the v2 UI and user workflows as the presentation baseline.
- Use `lendos01` as a domain-reference snapshot, not as a production backend.
- Normalize entities and lifecycle states before connecting the UI to a server API.
- Keep demo adapters separate from production adapters.
- Treat the open historical pull requests in the source repositories as archived work until their changes have been reviewed.
