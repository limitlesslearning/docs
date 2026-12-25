---
title: 13. Project Structure & Development Standards
description: Lean Phase 1 layout of the SvelteKit application, SurrealDB schema and fixtures, contribution flow, and checks.
---

:::tip[Status: Drafted — Phase 1, revised for Round 2]
Revised by the Round 2 decisions approved on 2026-12-25. The Git-backed `graph/` directory is removed; SurrealDB is the sole canonical store.
:::

## 13.1 Repository Layout (Phase 1)

Phase 1 is one SvelteKit application plus the SurrealDB schema. The live graph data is **not** stored in Git.

```
limitlesslearning/platform/        # Platform engine (AGPL-3.0)
├── src/
│   ├── routes/
│   │   ├── (public)/          # Public graph pages, readable logged out
│   │   ├── (account)/         # 18+ login, private notes and progress
│   │   └── admin/             # Role-gated Steward UI: concept, resource, requires
│   ├── hooks.server.ts        # Session, RBAC, CSRF origin checks, owner scoping
│   └── lib/
│       └── server/
│           ├── graph/         # Graph reads/writes, DAG checks, revisions (future escape hatch)
│           ├── db/            # Singleton/pooled SurrealDB WebSocket client
│           └── auth/          # Better Auth + @surrealdb/better-auth
├── db/
│   ├── schema/                # SurrealDB 3.1 schema (see Section 5)
│   └── fixtures/              # 10-node synthetic fixture JSON for local development and CI
├── scripts/                   # Backups, restore drill, YouTube dead-link status probe
├── biome.json                 # Biome lint and format configuration
└── Dockerfile                 # Single container for Dokploy on Hetzner (adapter-bun)

limitlesslearning/docs/            # This Klados Handbook (CC BY-SA 4.0 content)
```

This layout describes the Phase 1 wedge. It does not create or change any repository.

## 13.2 Data and Fixtures

- The live graph lives only in SurrealDB and is edited through `/admin`. It is Klados-stewarded and is not published as a Git dataset.
- `db/fixtures/` holds a **10-node synthetic fixture** in JSON. It contains invented sample concepts, resources, and edges, not live data, so open-source contributors and CI can boot the engine locally.
- The initial live seed target is **30–50 nodes** in Computer Science and Mathematics.
- Schema rules follow Section 5: BCP-47 `labels` and `descriptions` as `TYPE object FLEXIBLE`, `stage`, `tier` (1..30), `audience_rating`, lifecycle `status`, `superseded_by`, and `deleted_at`.
- Resources use the single `resource` table, linked to concepts by the `content_link` relation. For YouTube, only `video_id` and Klados-authored title and notes are stored.

## 13.3 Contribution Flow & Audit

- Engine code contributions arrive as pull requests to `limitlesslearning/platform` and follow the organisation’s DCO sign-off rule (`git commit -s`).
- Graph content is edited in SurrealDB through the `/admin` Steward UI. Contributors can suggest content to the steward; they do not edit the live graph through Git.
- **Curator grants are Steward-vetted** and recorded in `audit_log`.
- Every graph change writes append-only `node_revision` and `audit_log` entries.

## 13.4 Checks

CI and server-side validation reject:

- `requires` cycles or self-edges (checked inside a transaction, Section 5.3)
- `requires` edges that point at missing or soft-deleted concepts
- hard deletes of referenced nodes
- tiers outside `1..30` or unknown `stage` / `audience_rating` values
- concepts without `labels.en`
- stored YouTube transcripts, YouTube titles or thumbnails from the Data API or oEmbed, or fields derived from YouTube likes or views
- unsanitized HTML in rendered Markdown

Biome runs lint and format checks on pull requests.

## Open questions

:::caution[Open questions — not settled decisions]
1. Should the application and the Handbook stay in separate repositories permanently?
:::

## Related

- [Technology Stack](/handbook/technology-stack/)
- [Knowledge Graph](/handbook/knowledge-graph/)
- [Status dashboard](/status/)
