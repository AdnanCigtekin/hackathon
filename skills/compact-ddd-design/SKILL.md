---
name: compact-ddd-design
description: Create concise domain-driven design docs or a reusable DDD skeleton for a product before implementation. Use when the user asks for DDD concepts, bounded contexts, ubiquitous language, context maps, aggregates, entities, use cases, or design documents for a system.
---

# Compact DDD Design

## Goal

Create implementation-ready DDD docs with minimum useful structure. Keep product language clear, context ownership explicit, and implementation detail out until needed.

## Workflow

1. Extract user-provided capabilities, actors, and exclusions.
2. Inspect existing repo/docs when available; reuse actual names over generic DDD labels.
3. Choose bounded contexts by ownership, not UI screens.
4. Write compact docs or a single skeleton, depending on request.
5. Verify every requested capability appears in context, language, and use-case coverage.

## Default Doc Set

- `README.md`: map, scope, out-of-scope.
- `domain-overview.md`: product goal, subdomains, capabilities.
- `bounded-contexts.md`: context responsibilities and ownership.
- `ubiquitous-language.md`: terms, meanings, context-specific language rules.
- `context-map.md`: context relationships and data flow.
- `aggregates-and-entities.md`: aggregate roots, entities, value objects, invariants.
- `use-cases.md`: actor, owner context, preconditions, flow, result, failures.

If user asks for one reusable artifact, use `skeleton-and-skills/ddd-skeleton/compact-ddd-skeleton.md` when present. If absent, create the same sections inline.

## Modeling Rules

- One capability has one owning context.
- Shared terms must have one precise meaning.
- Contexts share IDs, events, queries, DTOs, or read models, not private entities.
- Aggregates protect invariants; do not list tables as aggregates.
- Out-of-scope areas must be named to prevent accidental design creep.
- Prefer short v1 policies over speculative enterprise detail.

## Verification

- Expected files exist.
- All requested capabilities are named.
- All bounded contexts have ownership and exclusions.
- No code is generated unless explicitly requested.
