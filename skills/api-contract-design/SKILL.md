---
name: api-contract-design
description: Create compact backend-frontend API contracts from DDD docs, product design docs, or bounded-context notes. Use when the user asks for API contracts, endpoint contracts, frontend-backend contracts, HTTP DTOs, REST shape, cross-context application contracts, or lower-token contract generation with DDD quality.
---

# API Contract Design

## Goal

Generate implementation-ready backend-frontend API contracts with low token use and high domain fidelity.

Keep context ownership explicit, expose DTOs/read models instead of private entities, and verify every frontend use case has a contract.

## Minimal Inputs

Read only the smallest useful source set:

1. `README.md` or product overview: scope, actors, capabilities, exclusions.
2. `bounded-contexts.md`: owners, responsibilities, non-owners.
3. `context-map.md`: cross-context flows and integration rules.
4. `aggregates-and-entities.md`: identifiers, value objects, invariants.
5. `use-cases.md`: frontend journeys, preconditions, results, failures.

If exact filenames differ, read equivalent docs. Prefer repo facts over generic API patterns.

## Extraction Pass

Create these compact mental tables before writing:

| Table | Purpose |
| --- | --- |
| `capability -> actor -> owner context -> auth?` | Decides public endpoints. |
| `context -> owns -> must not expose` | Prevents model leaks. |
| `flow -> cross-context calls` | Decides backend internal contracts. |
| `failure -> status -> error code` | Keeps errors complete. |

## Output Shape

Use fixed sections:

1. Purpose
2. Contract Rules
3. Common DTOs
4. Public API by owning context
5. Frontend Flow Contracts
6. Backend Internal Application Contracts
7. V1 Decisions
8. Verification Checklist

Do not add long DDD explanation. The structure carries meaning.

## Public API Rules

- One public endpoint per frontend use case unless the source docs clearly combine use cases.
- Route prefix should reflect owning bounded context.
- Use JSON REST under `/api` unless the repo already uses another protocol.
- Use explicit request/response examples only where they define useful shape.
- Define shared DTOs once, then reference them by name.
- Keep credentials only in Identity/auth endpoints.
- Frontend must not send owner identifiers that auth can resolve, such as `accountId`; backend resolves them from session/token.
- Contexts expose DTOs, IDs, queries, events, or read models, not aggregate internals.
- Keep out-of-scope capabilities out of the contract.

## DDD Guardrails

- One capability has one owning context.
- Catalog-style source-of-truth contexts own base data.
- Promotion/pricing-style contexts decorate or compute their own read models; they do not mutate base catalog DTOs unless docs say so.
- Search/history-style contexts own query recording.
- Personalization/recommendation-style contexts read history through an explicit contract and must not mutate it.
- User-facing discovery results must honor active/visible/status invariants from source docs.

## Error Rules

Use a shared error envelope:

```json
{
  "error": {
    "code": "INVALID_REQUEST",
    "message": "Human-readable failure.",
    "details": {},
    "correlationId": "req_..."
  }
}
```

Include only meaningful statuses:

- `400` invalid request/body/query.
- `401` missing or invalid auth.
- `403` authenticated but forbidden.
- `404` missing resource or hidden inactive resource.
- `409` invariant or uniqueness conflict.

## Backend Internal Contracts

Separate backend module/application contracts from frontend HTTP endpoints.

Use a table:

| Caller | Provider | Contract | Purpose |
| --- | --- | --- | --- |
| `<Context>` | `<Context>` | `<method(input) -> output>` | `<why>` |

Only include calls needed by documented flows.

## Verification

- All v1 frontend use cases have public endpoints.
- Each endpoint maps to one owning context.
- Shared DTOs avoid repeated JSON bloat.
- No private aggregate/entity shape leaks.
- Auth-derived identity is not accepted from frontend.
- Invariants from aggregates/use cases appear in rules or failures.
- Out-of-scope items are not introduced.
- Contract file is linked from the relevant design README when present.
