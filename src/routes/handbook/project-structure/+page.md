---
title: 13. Project Structure & Development Standards
description: Lean Phase 1 repository layout, graph content format, contribution flow, and checks.
---

:::tip[Status: Drafted — Phase 1]
Concise Phase 1 draft based on the Round 1 decisions approved by Renoy on 2026-12-25. Tooling details not yet decided are listed as open questions.
:::

## 13.1 Repository Layout (Phase 1)

Phase 1 needs three things: the public web app, the API, and the Git-backed public graph. A lean layout keeps them together:

```
klados/
├── apps/
│   ├── web/              # SvelteKit (Svelte 5) public site and graph browser
│   └── api/              # ElysiaJS on Bun: graph reads, optional auth, private notes/progress
├── graph/                # Public Git-backed knowledge graph (source of truth)
│   ├── concepts/         # One YAML or JSON file per concept node
│   ├── edges/            # requires / part_of / extends / alternative_to edges
│   ├── resources/        # Linked resources (YouTube metadata, open resources)
│   └── content/          # Original Klados Markdown explanations and notes
├── db/
│   ├── schema/           # SurrealDB schema (see Section 5)
│   └── seed/             # Load graph/ into SurrealDB
├── docs/                 # This Klados Handbook (limitlesslearning/docs)
└── scripts/              # Graph validation, YouTube metadata refresh (25-day cycle)
```

This layout is a proposal for the Phase 1 wedge. Repository names and whether `docs/` stays a separate repository are not changed by this draft.

## 13.2 Graph Content Format

- Each concept file carries the Section 5 fields: BCP-47 `labels` and `descriptions` (including Malayalam `ml`, with `en` fallback), `stage`, `tier` (1..30), `audience_rating`, lifecycle `status`, and `superseded_by`.
- Each `requires` edge is written from the dependent concept to its prerequisite: `(A)-[requires]->(B)` means “A depends on B”.
- Klados explanations are original writing, not transcripts or video-script summaries.

## 13.3 Contribution Flow & Audit

- Changes to `graph/` arrive as pull requests and are reviewed by the founding steward or a trusted curator.
- The transparent curator rubric applies (for example, 3 merged content pull requests → trusted curator).
- Merged changes are published to the site and recorded in the public audit log. Git history is the durable record.
- Commits follow the organisation’s DCO sign-off rule (`git commit -s`), as in this docs repository.

## 13.4 Checks

Graph validation should run in CI before merge and reject:

- `requires` cycles or self-edges (the DAG rule in Section 5.3)
- `requires` edges that point at missing concepts
- tiers outside `1..30` or unknown `stage` / `audience_rating` values
- concepts without `labels.en`
- stored YouTube transcripts, or fields derived from YouTube likes or views

## Open questions

:::caution[Open questions — not settled decisions]
1. Which lint and format tools are mandatory at pull-request time?
2. Should the application and the Handbook live in one repository or stay separate?
:::

## Related

- [Technology Stack](/handbook/technology-stack/)
- [Knowledge Graph](/handbook/knowledge-graph/)
- [Status dashboard](/status/)
