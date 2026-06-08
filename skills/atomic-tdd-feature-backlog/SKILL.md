---
name: atomic-tdd-feature-backlog
description: Create compact, implementation-ready atomic feature backlogs for software projects while preserving TDD quality, local quality gates such as SonarQube, and safe parallel work for agent spawning. Use when Codex is asked to analyze project files, create a feature list, split tasks as small as possible, make a development backlog, produce tickets, plan implementation, define parallel agent work, or include SonarQube/local Docker quality control for any project that should follow test-driven development with unit, integration, and e2e tests, especially when token savings or concise output matter.
---

# Atomic TDD Feature Backlog

## Goal

Produce a tiny-output, high-quality backlog for any software project. Keep the detailed task list in a file when possible; keep chat output to the path, counts, assumptions, and verification.

## Workflow

1. Bound the source set.
   - Prefer `rg --files` and targeted reads.
   - Ignore generated, dependency, build, coverage, and VCS folders unless the user asks for them.
   - Read the smallest source set that proves product scope, architecture, tests, and constraints.

2. Extract compact facts.
   - Product goal.
   - Existing implementation areas.
   - Architecture boundaries.
   - User-facing flows.
   - Test surfaces.
   - Local quality gates.
   - CI/CD presence or absence.
   - Open decisions.

3. Create task packs, not prose.
   - Use short IDs: `DEC`, `ROOT`, `API`, `DOM`, `APP`, `UI`, `UNIT`, `INT`, `E2E`, `DOC`, `QA`.
   - Keep one task to one observable edit, test, or command.
   - Use terse checkbox lines.
   - Put details in the task text only when they prevent ambiguity.

4. Preserve TDD.
   - For each feature, order work as failing unit test, domain/application code, integration test, adapter/API code, UI test, UI code, e2e flow, verification command.
   - If the repo already has tests, match its tools and naming.
   - If no tests exist, add test infrastructure tasks before feature tasks.

5. Preserve local quality control.
   - If SonarQube is used, add `SONAR-*` setup tasks and `QG-*` quality-gate tasks.
   - If SonarQube runs in Docker, document local start/stop, URL, token, scanner command, and troubleshooting.
   - If no CI/CD exists, do not invent CI tasks. Use local scripts such as `test:coverage`, `quality:sonar`, and `quality`.
   - Make Sonar scan depend on coverage reports and merged code.

6. Write the artifact.
   - Prefer `DEVELOPMENT_TASKS.md`, `FEATURE_BACKLOG.md`, or a user-named file.
   - Include a short source summary, task granularity rule, task packs, parallel agent plan, acceptance matrix, and open decisions.
   - Do not paste the full backlog in chat unless the user explicitly asks.

7. Mark parallel work.
   - Group tasks into spawnable packs by ownership boundary, not by file type alone.
   - Add dependencies for each pack.
   - Mark shared contracts and generated files as coordination points.
   - Keep one serial integration lane for final wiring and verification.

8. Verify cheaply.
   - Count tasks.
   - Check key source files are referenced.
   - Check unit, integration, and e2e tasks exist.
   - Check quality-gate tasks exist when project uses SonarQube or similar tools.
   - Check parallel packs have dependencies and non-overlap notes.
   - Check ASCII unless the repo intentionally uses another charset.

## Atomic Task Rules

- One task = one file, endpoint, component state, value object, test case, fixture, migration, or command.
- Split mixed tasks that contain "and" between unrelated layers.
- Keep task labels under 12 words when possible.
- Prefer `Add login success unit test` over long acceptance prose.
- Use ranges only in summaries, not as replacement for task lines.
- Do not explode trivial UI controls into separate tasks unless the user asks for maximum granularity.

## Local Quality Gate Pattern

Use when project has local-only quality control, especially SonarQube in Docker:

```text
- [ ] SONAR-001 Create scanner config.
- [ ] SONAR-002 Add source/test/coverage paths.
- [ ] SONAR-003 Add local scan script.
- [ ] SONAR-004 Document Docker SonarQube start/stop.
- [ ] QG-001 Define coverage threshold.
- [ ] QG-002 Define duplication threshold.
- [ ] CMD-001 Run coverage.
- [ ] CMD-002 Run local Sonar scan.
- [ ] CMD-003 Fix quality gate failures.
```

Rules:

- Do not add CI/CD tasks unless repo already has CI/CD or user asks.
- Keep Sonar tasks serial after coverage when scan uses final lcov paths.
- Let feature agents run unit/integration/e2e locally; final quality agent runs coverage + Sonar.
- Treat false positives as review tasks with written reason, not silent suppression.

## TDD Pack Pattern

Use this order for each feature pack:

```text
- [ ] <ID>-001 Add failing domain rule unit test.
- [ ] <ID>-002 Implement domain rule.
- [ ] <ID>-003 Add application success unit test.
- [ ] <ID>-004 Implement application use case.
- [ ] <ID>-005 Add adapter/API integration test.
- [ ] <ID>-006 Implement adapter/API path.
- [ ] <ID>-007 Add UI behavior test.
- [ ] <ID>-008 Implement UI behavior.
- [ ] <ID>-009 Add e2e happy path.
- [ ] <ID>-010 Run focused verification.
```

Adjust names to the project. Skip layers that do not exist, but keep at least one unit, integration, and e2e path when the project requires them.

## Parallel Agent Plan

Add a compact spawn map when backlog has enough independent work.

```markdown
## Parallel Agent Plan

| Agent | Task range | Can start after | Owns | Must not touch |
| --- | --- | --- | --- | --- |
| A1 | `AUTH-*` | `ROOT-*`, test scaffold | Auth tests + auth impl | Shared API contracts without note |
```

Rules:

- Parallelize by bounded context, feature folder, package, adapter, doc area, or test suite.
- Do not parallelize tasks that edit the same file unless changes are line-isolated and easy to merge.
- Put shared DTOs, route registration, env config, root scripts, lockfiles, and app shell wiring in one coordination lane.
- Let feature agents use mocked dependencies until the integration lane wires real modules.
- Give each agent one verification command or expected artifact.
- Name blockers explicitly: "wait for `API-003`", "depends on route contract", "same file as shell".
- Keep final e2e, contract drift, and root verify serial unless the suite is already sharded.

## Output Shape

In the file:

```markdown
# Development Tasks

## Source Summary
| Area | Finding |
| --- | --- |

## Task Granularity Rule
One task should be independently implementable and verifiable.

## Atomic Backlog
### P0 - Decisions
- [ ] DEC-001 ...

### P1 - Feature Name
- [ ] FEAT-001 ...

## Parallel Agent Plan
| Agent | Task range | Can start after | Owns | Verify |
| --- | --- | --- | --- | --- |

## Local Quality Gate
| Tool | Runs where | Task IDs | Blocks release |
| --- | --- | --- | --- |

## Acceptance Matrix
| Flow | Unit | Integration | E2E |
| --- | --- | --- | --- |

## Verification
- Task count:
- Source coverage:
- Test coverage:
- Quality gate coverage:
```

In chat:

```text
Done: created/updated <file>.
Tasks: <count>.
Verified: <checks>.
Notes: <assumptions or blockers only>.
```

## Token Discipline

- Do not quote large file contents.
- Do not describe every task twice.
- Put the long checklist in a file, not the final response.
- Use tables only when they compress meaning.
- Prefer task IDs over repeated category prose.
- Stop exploring when scope, architecture, flows, and test surfaces are known.
