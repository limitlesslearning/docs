---
title: 20. Appendices
description: Schema summary, fixtures, AI prompt library, and change log pointers for the Klados Handbook.
---

:::tip[Status: Drafted — Phase 1]
Concise Phase 1 draft, written with the Round 2 decisions approved on 2026-12-25.
:::

## 20.1 SurrealDB Schema Summary

The Phase 1 schema is defined in [Section 5](/handbook/knowledge-graph/) and [Section 6](/handbook/content-system/). Summary:

- `concept`: `labels` and `descriptions` (`TYPE object FLEXIBLE`, BCP-47 keys including `ml`), `domain`, `stage`, `tier` (1..30), `audience_rating`, `publication`, lifecycle `status`, `superseded_by`, `deleted_at`.
- `resource`: the single resource table. `content_link` is only the relation that links a `concept` to a `resource`. YouTube resources store only `video_id`, Klados-authored title and notes, and `link_status`.
- `requires` and other relation tables: `(A)-[requires]->(B)` means “A depends on B”; writes are checked for cycles and self-edges inside a transaction.
- `progress` and `notes`: private to the owner, scoped by `WHERE user = $userId` in `hooks.server.ts`.
- `node_revision` and `audit_log`: append-only.

A ready-to-run schema file belongs in `limitlesslearning/platform` under `db/schema/`.

## 20.2 AI Prompt Library

Admin AI curation prompts are version-controlled with the platform engine. Phase 1 makes zero user-triggered LLM calls, and every AI-assisted proposal is reviewed by a human.

## 20.3 Synthetic Fixture

`platform/db/fixtures/` contains a 10-node synthetic fixture in JSON, with invented concepts, resources, and edges, so contributors and CI can boot the engine locally without live data.

## 20.4 Partner One-Pager

Not drafted. Whether a partner one-pager is public remains open.

## 20.5 Comparison Tables

See the comparison in [Section 4.2](/handbook/solution/).

## 20.6 Change Log

Handbook decisions are recorded in the [decision log](/decisions/), and draft status is tracked on the [status dashboard](/status/).

## Related

- [Knowledge Graph](/handbook/knowledge-graph/)
- [Project Structure](/handbook/project-structure/)
- [Status dashboard](/status/)
