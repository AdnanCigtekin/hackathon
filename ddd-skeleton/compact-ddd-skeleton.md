# <System Name> DDD Skeleton

## 1. Purpose

Goal:

- <What business/user outcome this system creates.>

Primary actors:

- <Actor 1>
- <Actor 2>

In scope:

- <Capability 1>
- <Capability 2>

Out of scope:

- <Excluded capability 1>
- <Excluded capability 2>

## 2. Business Capabilities

| Capability | Actor | Owner Context | Outcome |
| --- | --- | --- | --- |
| <Capability> | <Actor> | <Context> | <Business result> |

## 3. Bounded Contexts

| Context | Owns | Does Not Own | Public Behavior |
| --- | --- | --- | --- |
| <Context> | <Entities/rules/data> | <External concerns> | <Use cases/events/queries> |

Context rules:

- <Context A> owns <model/rule>.
- <Context B> may reference <id/value>, but must not own <private model>.
- No context reads another context's private storage directly.

## 4. Ubiquitous Language

| Term | Meaning | Context |
| --- | --- | --- |
| <Term> | <Precise domain meaning> | <Context> |

Language rules:

- Use <term> only when <condition>.
- Do not use <ambiguous term>; use <preferred term>.

## 5. Context Map

| Source | Target | Contract | Reason |
| --- | --- | --- | --- |
| <Context A> | <Context B> | <API/event/query/read model> | <Why they integrate> |

Flow sketch:

```text
<Actor> -> <Context A> -> <Context B> -> <Result>
```

Integration rules:

- Share identifiers and explicit DTOs, not internal entities.
- Keep credentials, secrets, and private rules inside owner context.
- Prefer read models for cross-context display data.

## 6. Aggregates, Entities, Value Objects

### <Context>

Aggregate:

- <AggregateRoot>: <responsibility>

Entities:

- <Entity>: <identity + lifecycle>

Value objects:

- <ValueObject>: <immutable domain value>

Invariants:

- <Rule that must always hold>
- <Rule that protects ownership>

## 7. Use Cases

### <Use Case Name>

Owner context:

- <Context>

Actor:

- <Actor>

Preconditions:

- <Required state>

Flow:

1. <Actor/system action>
2. <Domain decision>
3. <Result>

Failure cases:

- <Invalid state/input> -> <domain response>

Result:

- <Observable outcome>

## 8. Assumptions and Open Decisions

Assumptions:

- <Assumption chosen for v1>

Open decisions:

- <Decision still needed before implementation>

## 9. Verification Checklist

- All requested capabilities appear in business capabilities and use cases.
- Each capability has one owner context.
- Each key term has one meaning.
- Cross-context data flow uses explicit contracts.
- Out-of-scope items are named.
- No implementation-only detail is introduced before needed.
