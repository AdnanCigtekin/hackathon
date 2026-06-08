---
name: use-fewer-tokens
description: Minimize Codex token usage without losing correctness. Use when the user asks to spend fewer tokens, be concise, reduce chatter, use compact workflow, avoid verbose output, or complete coding/documentation tasks with lean exploration, lean verification, and concise final reporting.
---

# Use Fewer Tokens

## Goal

Spend fewer tokens by reducing search/output volume, not by skipping truth gathering, safety checks, or verification.

## Workflow

1. Bound task first: identify exact files, commands, and success checks needed.
2. Explore narrowly: use `rg --files`, exact `rg -n` patterns, targeted `Get-Content`, and parallel reads.
3. Avoid broad dumps: prefer file lists, counts, booleans, and filtered lines over full logs.
4. Ask only high-impact questions; infer low-risk defaults from repo facts.
5. Edit in one focused patch per coherent change.
6. Verify with smallest meaningful check set: tests/build for code, existence/coverage checks for docs, smoke checks for flows.
7. Final answer: changed paths, verification, blockers only.

## Tool Discipline

- Use `multi_tool_use.parallel` for independent reads/checks.
- Cap noisy commands with exact paths/patterns or `Select-Object -First`.
- Do not run broad recursive searches when one path or manifest narrows scope.
- Do not paste command output unless user asked for it or it is needed to explain failure.
- Skip `update_plan` for tiny one-step tasks; use it for multi-step or risky work.

## Quality Guardrails

- Do not skip required browsing, memory lookup, safety approvals, tests, or citations.
- Do not hide uncertainty. State stale memory, skipped visual QA, or blocked tests plainly.
- Prefer fewer, stronger docs/tests over many shallow artifacts.
- Keep user updates to phase changes unless work runs long.

## Final Shape

Use:

```text
Done: <1 sentence>
Changed: <paths or count>
Verified: <checks>
Blocked: <only if true>
```
