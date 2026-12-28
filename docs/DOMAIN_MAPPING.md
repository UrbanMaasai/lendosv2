# Domain mapping: v2 UI to v1 reference model

## Source snapshots

- **Presentation baseline:** `UrbanMaasai/lendosv2`, branch `white-label-lending-platform-f0085`, commit `13a5f7f91a94233865bdae537b0faf2c05578c01`.
- **Domain reference:** `UrbanMaasai/lendos01`, branch `lendingos-platform-build-af7cf`, commit `992178526cc8bbbf40ff4648e16c7d7a00112d00`.

The v1 snapshot contains a richer set of domain interfaces. It is a reference for mapping and review, not a production-ready domain service. Both snapshots currently contain browser-side simulation logic.

## Core entity mapping

| Domain concept | v2 presentation model | v1 reference model | Consolidation decision |
|---|---|---|---|
| Tenant | `Tenant` with branding, M-Pesa config and user IDs | `Tenant` with tier, capacity, status and branding | Retain tenant identity; split branding, configuration, subscription and lifecycle fields explicitly. |
| User / staff | User IDs are embedded in tenant seed data and UI assumptions | `User` with tenant, role, MFA and status | Adopt a first-class user entity and server-enforced RBAC. |
| Borrower | `Borrower` with full name, KYC boolean and nested consent | `Borrower` with names, KYC status, income and vulnerability flag | Normalize identity, verified income, KYC evidence and consent into separate records. |
| Consent | Nested booleans on borrower | `BorrowerConsent` records with type, version, grant and withdrawal timestamps | Use immutable, versioned consent events with purpose and evidence. |
| Loan product | Nested `config` and `eligibility` objects | Flat product fields for rates, fees, tenure, DTI and approval limits | Define a versioned product schema and effective dates. |
| Loan | `Loan` with principal, interest, paid, remaining and UI status | `Loan` with fees, penalties, balance, in-duplum cap and lifecycle timestamps | Adopt one canonical financial ledger model and explicit state machine. |
| Repayment schedule | Not a first-class v2 data-layer entity | `RepaymentSchedule` | Add schedule/installment records before production amortization. |
| M-Pesa transaction | `MPesaTransaction` with C2B/B2C/STK | `MpesaTransaction` with STK_PUSH, receipt, retry and failure fields | Normalize provider references, idempotency, callbacks and transaction status. |
| Collections case | UI/service concepts, not a canonical v2 entity | `CollectionCase` | Use a case entity with bucket, PTP, assignment, contact counters and complaint linkage. |
| Collection contact | Audit-log convention | `CollectionContact` with channel, template and content hash | Store each contact as an auditable event; enforce approved templates server-side. |
| Audit | `AuditLog` with a simple hash helper | `AuditEntry` with before/after, user agent, retention and SHA-256 field | Replace demo hashing with server-generated append-only audit records and verified chain/signature controls. |
| Compliance alert | UI-specific incident data | `ComplianceAlert` | Normalize alert taxonomy, severity, ownership, status and resolution evidence. |
| Complaint | Separate UI-local complaint object | `Complaint` in the v1 schema | Promote complaint to a tenant-scoped domain entity with configurable SLA policy and event history. |
| Webhook | UI feature only | `Webhook` | Treat webhook configuration and delivery attempts as separate persisted entities. |

## Status and field normalization

The snapshots use incompatible casing and lifecycle terms. Examples include v2 `Application`, `KYC Review`, `Cooling-Off`, `Disbursed` and v1 `applied`, `kyc_pending`, `cooling_off`, `disbursed`. Do not map by string replacement alone. Define canonical states, allowed transitions, terminal states and migration rules.

Financial fields also differ: v2 `paid` / `remaining` versus v1 `amountPaid` / `balance`, and v1 adds `fees`, `penalties`, `inDuplumCap` and installment schedule data. Preserve monetary precision and currency explicitly. Reconcile historic values before any data migration.

## Domain invariants to preserve

- Tenant ownership is mandatory for tenant-scoped records.
- Borrower consent is purpose-specific, versioned, and withdrawable.
- KFS acceptance and cooling-off rules must be enforced by the server before disbursement.
- In-duplum and affordability checks must use authoritative financial and verified borrower data.
- Repayments and provider callbacks must be idempotent and reconcilable.
- Collections conduct rules must be checked at the point of contact, with a durable contact record.
- Complaints must carry tenant-specific SLA policy, due time, status history and overdue escalation.
- Audit records must be append-only and attributable to authenticated actors.

## Known reference-model risks

The v1 reference code includes a hard-coded current tenant, synthetic IP values, browser storage and a fallback hash that is not cryptographically secure. These are design evidence only and must not be copied into production services. The v2 implementation also contains client-side simulations and a non-cryptographic audit hash. Security controls require server-side redesign and independent tests.
