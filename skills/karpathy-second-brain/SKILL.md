---
name: karpathy-second-brain
description: Create and maintain a Karpathy-style LLM Wiki second brain in a folder named second-brain. Use when the user asks for Andrej Karpathy's second brain, LLM Wiki, persistent Markdown knowledge base, AI-maintained Obsidian vault, raw/wiki/schema structure, ingest/query/lint workflows, or a local second-brain folder.
---

# Karpathy Second Brain

## Goal

Create `second-brain/`: a local Markdown knowledge base where raw sources stay immutable, the LLM maintains a compiled wiki, and a schema file defines repeatable operations.

## Required Structure

Create:

```text
second-brain/
  README.md
  00-start-here.md
  AGENTS.md
  CODEX.md
  raw/
    README.md
    assets/
      README.md
  wiki/
    index.md
    log.md
    sources/
      README.md
    entities/
      README.md
    concepts/
      README.md
    synthesis/
      README.md
  outputs/
    README.md
```

## Core Rules

- `raw/` is source of truth. Read from it; do not rewrite source files.
- `wiki/` is LLM-owned synthesis. Update pages, links, summaries, contradictions, and index.
- `AGENTS.md` is schema/protocol. Keep workflows and conventions there.
- `wiki/index.md` is content map. Read first before query/ingest.
- `wiki/log.md` is append-only chronology. Add entries for ingest, query, lint, and maintenance.
- `outputs/` stores query answers worth preserving before filing back into the wiki.

## Operations

### Ingest

1. Add or identify one source in `raw/`.
2. Read source and extract durable facts, entities, concepts, claims, contradictions, and open questions.
3. Create/update `wiki/sources/<source>.md`.
4. Update affected `wiki/entities/`, `wiki/concepts/`, and `wiki/synthesis/` pages.
5. Update `wiki/index.md`.
6. Append `wiki/log.md` with date, operation, source, pages touched.

### Query

1. Read `wiki/index.md`, then relevant pages.
2. Answer with citations to wiki pages and source pages.
3. Save durable answers in `outputs/` when useful.
4. If answer creates reusable knowledge, file it into the wiki and log it.

### Lint

Check:

- stale claims
- contradictions
- orphan pages
- missing backlinks
- important concepts without pages
- source summaries not reflected in synthesis
- index/log drift

Then repair small issues or report larger decisions to the user.

## Page Style

- Use Markdown and wikilinks where useful.
- Keep source summaries factual and cite raw source path or URL.
- Mark uncertain claims as uncertain.
- Separate evidence, synthesis, and open questions.
- Prefer compact pages that compound over long chat transcripts.

## Verification

- `second-brain/` exists.
- Required files exist.
- `AGENTS.md`, `wiki/index.md`, and `wiki/log.md` exist.
- Scaffold placeholder search returns no matches.
