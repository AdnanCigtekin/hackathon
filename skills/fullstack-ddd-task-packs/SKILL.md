---
name: fullstack-ddd-task-packs
description: Create medium-grain, mini-agent-friendly task backlogs for fullstack Domain-Driven Design apps. Use when Codex is asked to rearrange too-small task lists, create NEW_TASKS-style plans, reduce token or cost for subagents, plan DDD feature work for raw-http/React/MongoDB or similar fullstack setups, or turn DDD design into feasible backend/frontend/API/test task packs.
---

# Fullstack DDD Task Packs

## Goal

Create compact task packs for fullstack DDD apps. Preserve DDD quality, tests, and local quality gates, but avoid micro-tasks such as one checkbox per input, button, DTO field, or single assertion.

Target output: a markdown backlog a small subagent can execute cheaply, usually 50-90 tasks for a small app instead of hundreds.

## Workflow

1. Read orientation first.
   - Prefer `.codesight/wiki/index.md` when present.
   - Then read `.codesight/CODESIGHT.md` if present.
   - Then inspect the smallest needed set of actual source, docs, routes, package scripts, and tests.
   - Treat Codesight/wiki as navigation, not truth; verify with source when generating implementation tasks.

2. Extract core facts.
   - App name and bounded contexts.
   - Backend style, frontend style, DB, package layout.
   - Public routes and DTO surfaces.
   - Test tools and local quality gates.
   - Existing CI/CD or local-only verification.
   - Decisions still missing.

3. Use medium task granularity.
   - One task should be one meaningful deliverable a mini subagent can own.
   - Good size: "Implement identity HTTP routes and integration tests."
   - Too small: "Add signup email input."
   - Too large: "Implement whole identity context end to end."

4. Keep each bounded context in DDD order.
   - Domain rules and unit tests.
   - Application use cases and unit tests.
   - Persistence adapters for mock and real DB.
   - HTTP/API route and integration tests.
   - Frontend UI and mocked API/integration tests.
   - E2E happy path.

5. Add shared and final lanes.
   - Shared primitives, fixtures, DB connection, API client, contract tests.
   - Final lane for e2e, coverage, Sonar/local quality, docs, and Codesight refresh.

6. Add mini-agent pack map.
   - Group by ownership boundary.
   - Keep shared contracts, root scripts, app shell, env, lockfiles, and final verification in coordination lanes.
   - One backend feature agent per context and one frontend feature agent per context works well for `gpt-5.4-mini`.

## Recommended Backlog Shape

Use this structure unless the user names another file:

```markdown
# New DDD Task Backlog

## P0 - Decisions
- [ ] DEC-001 Choose app name, bounded contexts, and ubiquitous language.

## P0 - Foundation
- [ ] ROOT-001 Create root workspace, scripts, `.gitignore`, env example, and README.
- [ ] ROOT-002 Create backend package with app factory, router, config, and health route.
- [ ] ROOT-003 Create frontend package with app shell, route map, CSS, and API base config.
- [ ] TEST-001 Create unit, integration, and e2e runners.

## P0 - Quality
- [ ] QUAL-001 Add coverage output and local quality scan.

## P1 - Shared DDD Infrastructure
- [ ] SHARED-001 Add shared primitives, fixtures, persistence, and contract helpers.

## P1 - API Contracts
- [ ] API-001 Define backend-frontend DTO contract for all bounded contexts.

## P1 - <Context> Context
- [ ] CTX-001 Implement domain rules and unit tests.
- [ ] CTX-002 Implement application use cases and unit tests.
- [ ] CTX-003 Implement mock and DB persistence adapters.
- [ ] CTX-004 Implement HTTP/API route and integration tests.
- [ ] CTX-005 Implement UI, states, and mocked API tests.
- [ ] CTX-006 Add e2e happy path.

## P2 - Final Verification
- [ ] FINAL-001 Run build, unit, integration, e2e, coverage, and local quality scan.
- [ ] FINAL-002 Update docs and Codesight.

## Mini-Agent Pack Map
- [ ] AGENT-001 Foundation agent owns root, test scaffold, quality scaffold.
- [ ] AGENT-002 Shared agent owns primitives, persistence, API client, contracts.
- [ ] AGENT-003 One backend feature agent owns each context backend pack.
- [ ] AGENT-004 One frontend feature agent owns each context UI pack.
- [ ] AGENT-005 Final integration agent owns e2e, quality, docs, Codesight.
```

## Sizing Rules

- Aim for 5-7 tasks per bounded context.
- Aim for 3-6 setup tasks per scaffold area.
- Keep total backlog near 50-90 tasks for a normal hackathon-size fullstack app.
- Split a task only when it touches unrelated ownership boundaries or creates merge risk.
- Merge tiny tasks when they are naturally implemented and tested together.
- Avoid checkbox ranges as tasks; ranges are for summaries only.

## Fullstack Defaults

Use these defaults when the user asks for "same DDD setup" and gives no extra stack details:

- Backend: raw HTTP app factory, router, config, `ApiError` envelope.
- Frontend: React app shell, route map, shared API client, session storage.
- Database: MongoDB with one database named after the app and multiple collections by aggregate/read-model need.
- Tests: unit, integration, e2e smoke first; expand e2e after core flows stabilize.
- Quality: coverage plus local SonarQube; no CI/CD unless repo already has it or user asks.
- Docs: README summaries plus Codesight refresh after significant source changes.

## Output Rules

- Put the full backlog in the requested markdown file.
- Keep chat response short: path, task count, assumptions, verification.
- Do not write app code when user asks only for task rearrangement.
- Do not spawn subagents for the rearrangement itself unless user explicitly asks and the scope is large enough to justify it.
- Prefer ASCII.

## Verification

After writing the backlog:

- Count unchecked task lines.
- Check task count is not micro-granular for the app size.
- Check each bounded context has domain, app, persistence/API, UI, e2e coverage.
- Check quality and final verification lanes exist.
- Check mini-agent pack map exists.
- Check generated file is ASCII unless existing repo uses non-ASCII.
