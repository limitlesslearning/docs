---
title: 5. Core Architecture – The Global Knowledge Graph
description: Graph design philosophy, SurrealDB as the sole canonical store, node schema, edges, stages and tiers, safeguards, and versioning.
---

:::tip[Status: Drafted — revised for Round 2]
Revised by the Round 2 decisions approved on 2026-12-25 (see the [decision log](/decisions/)). SurrealDB is the sole canonical store for the graph.
:::

## 5.1 Graph Design Philosophy

The entire Klados platform is built around one central data structure: a single, living, global knowledge graph.

This is not a collection of separate courses or playlists. It is the digital representation of all human knowledge as a network of interconnected concepts. Every node is a precise unit of mastery; every edge is an explicit prerequisite relationship.

This architecture directly solves the eight structural failures in Section 3:

- No more silos or fixed curricula (3.1.2) — everything is explicitly linked.
- No more knowledge gaps (3.1.3) — the graph shows prerequisites explicitly and recommends them, without locking any content.
- No more age or background barriers (3.1.1) — any learner can enter at any node.
- Practical and niche skills become discoverable and mappable (3.1.8) — even if content is initially theoretical, the graph shows exactly where future lab partnerships fit.

The graph is native to SurrealDB 3.1 (chosen for its built-in graph, vector, and real-time capabilities) so queries such as “show me the shortest path from Algebra tier 1 to Machine Learning tier 3” are single-line operations.

### 5.1.1 SurrealDB is the sole canonical writer

- **SurrealDB is the only canonical store and writer of the live graph.** Nodes, edges, Klados-authored content, and learner data are created and edited directly in SurrealDB.
- There is **no Git-backed graph repository** and no separate graph dataset repository. Earlier drafts proposed keeping the public graph as Git-backed YAML/JSON/Markdown; that plan is dropped.
- In Phase 1, the founding steward and Steward-vetted curators edit the graph through the role-gated **`/admin` Steward UI**, manually or with AI assistance (Section 14).
- The live graph, its nodes, its content, and dynamic data are **Klados-stewarded**. They are free to read for learners, but they are not published as an open-source Git dataset (Section 17.1).
- For open-source contributors and CI, `limitlesslearning/platform` ships a **10-node synthetic fixture** under `platform/db/fixtures/`, so the engine can boot locally without the live data (Section 13).

## 5.2 Node Types & Attributes (Detailed Schema)

Every piece of knowledge is stored as a concept node. There are no separate tables for “subjects” or “courses” — everything is a concept at a specific stage and tier.

### Core Node Table (`concept`) — SCHEMAFULL

| Field | Type | Notes |
| --- | --- | --- |
| `id` | record ID | Auto-generated, e.g. `concept:math_calc_1` |
| `labels` | object (FLEXIBLE) | Localized names keyed by BCP-47 language tag, e.g. `{ en: "Calculus Fundamentals", ml: "കാൽക്കുലസ് അടിസ്ഥാനങ്ങൾ" }`. `en` is required and is the fallback (see 5.2.1) |
| `domain` | string | e.g. “Mathematics”, “Physics”, “Programming” |
| `stage` | string | Curriculum Stage: `Primary` \| `Secondary` \| `Undergrad` \| `Advanced` (see 5.4) |
| `tier` | number | Bounded tier `1..30` within the graph (see 5.4) |
| `audience_rating` | string | `universal` \| `mature_topic` — tags the content, never the learner |
| `descriptions` | object (FLEXIBLE) | Localized short explanations keyed by BCP-47 language tag, with `en` fallback |
| `difficulty_score` | float | 0.0–1.0, set by the steward or curators |
| `last_updated` | datetime | Freshness tracking |
| `publication` | string | Editorial state: `draft` \| `reviewed` \| `published` |
| `status` | string | Lifecycle: `active` \| `deprecated` \| `merged` \| `split` |
| `superseded_by` | array<record<concept>> | Replacement concept(s) when `status` is `deprecated`, `merged`, or `split` (empty while `active`) |
| `deleted_at` | option<datetime> | Soft-delete marker (see 5.6.2) |
| `tags` | array\<string\> | Search/filtering, e.g. `["vector", "machine-learning"]` |

### Resources: one model

Concepts do **not** embed learning materials. Linked resources live only in the `resource` table described in [Section 6](/handbook/content-system/). The `content_link` table is only the relation that links a `concept` to a `resource`; it is not a second resource model. The earlier embedded `learning_materials` array on `concept` is dropped, so there is a single place to add, edit, or remove a resource.

Practice exercises, projects, and assessments are later-phase ideas and are not Phase 1 tables.

### 5.2.1 Localized labels and descriptions (BCP-47, from Day 1)

Concept names and descriptions are stored as maps keyed by [BCP-47](https://www.rfc-editor.org/info/bcp47) language tags, so translations can be added without schema changes. Supported tags include English (`en`), Malayalam (`ml`), Hindi (`hi`), Tamil (`ta`), and others as translations arrive. `labels.en` is required. When a requested language is missing, the UI falls back to `en`.

In SurrealDB 3.0 and later, a plain `TYPE object` rejects undeclared nested keys. `labels` and `descriptions` are therefore declared **`TYPE object FLEXIBLE`**, so keys such as `labels.ml` can be stored without declaring every language in advance.

### 5.2.2 Access control

Graph content is public to read. Writes are limited to admins and curators. Learner data is private to its owner.

Better Auth users are **not** SurrealDB record users, so `$auth` is not available for these checks. Session validation, role checks, and owner scoping are enforced centrally in the SvelteKit server hooks (`hooks.server.ts`), never route by route (Section 12.4). Every learner query is scoped with `WHERE user = $userId`, where `$userId` comes from the validated session.

The server uses **two SurrealDB clients**:

- A **read-only public client** for published server-rendered (SSR) reads of the graph. Its database credentials cannot read `notes` or `progress` and cannot write, so a route bug cannot leak private learner notes.
- An **authenticated read/write client**, used only after the session and role checks in `hooks.server.ts`, for learner notes and progress and for `/admin` edits.

Accounts with the `admin` or `curator` role must use **Better Auth multi-factor authentication (MFA)**, with a TOTP app or a passkey (Section 12.3).

| Table | Read | Write |
| --- | --- | --- |
| `concept`, `resource`, `content_link` (relation) | Public, including logged-out visitors (published records only) | `admin` and `curator` roles only, through `/admin` |
| `progress`, `notes` | Owner only (`WHERE user = $userId`) | Owner only (`WHERE user = $userId`) |
| `node_revision`, `audit_log` | Steward and curators; audit summaries may be published | Append-only, written by the server |

Notes are strictly private Markdown, capped at 50 KB per note and 500 notes per user, with no file uploads (Section 14).

### Sample SurrealQL

```surrealql
DEFINE TABLE concept SCHEMAFULL;

DEFINE FIELD labels ON concept TYPE object FLEXIBLE;
DEFINE FIELD labels.en ON concept TYPE string ASSERT $value != '';
DEFINE FIELD descriptions ON concept TYPE object FLEXIBLE;
DEFINE FIELD domain ON concept TYPE string;
DEFINE FIELD stage ON concept TYPE string
    ASSERT $value IN ['Primary', 'Secondary', 'Undergrad', 'Advanced'];
DEFINE FIELD tier ON concept TYPE int ASSERT $value >= 1 AND $value <= 30;
DEFINE FIELD audience_rating ON concept TYPE string
    ASSERT $value IN ['universal', 'mature_topic'] DEFAULT 'universal';
DEFINE FIELD publication ON concept TYPE string
    ASSERT $value IN ['draft', 'reviewed', 'published'] DEFAULT 'draft';
DEFINE FIELD status ON concept TYPE string
    ASSERT $value IN ['active', 'deprecated', 'merged', 'split'] DEFAULT 'active';
DEFINE FIELD superseded_by ON concept TYPE array<record<concept>> DEFAULT [];
DEFINE FIELD tags ON concept TYPE array<string> DEFAULT [];
DEFINE FIELD deleted_at ON concept TYPE option<datetime>;
DEFINE FIELD difficulty_score ON concept TYPE float DEFAULT 0.5;
DEFINE FIELD last_updated ON concept TYPE datetime DEFAULT time::now();
```

## 5.3 Edge Types & Dependency Rules

Relationships are first-class citizens and stored as relation tables.

### Main edge types

| Edge | Purpose | Fields |
| --- | --- | --- |
| `requires` | Core dependency. `(A)-[requires]->(B)` means **“A depends on B”**: B is a prerequisite of A | `strength` (float 0.0–1.0), `reason` (text), `updated_at` |
| `part_of` | Hierarchical grouping | e.g. “Integration by Parts” is part of “Calculus” |
| `extends` | Optional advanced relationship | Future topics |
| `alternative_to` | Multiple paths to the same competency | — |

### Direction and traversal

The direction is fixed everywhere: `(A)-[requires]->(B)` = “A depends on B”.

- `A->requires->concept` returns the **prerequisites** of A.
- `A<-requires<-concept` returns the concepts that **depend on A** (what A helps prepare for).
- Public traversals are limited to a maximum depth of **10** hops, as a denial-of-service defence (Section 16).

### Guidance rules (no content locking)

- Prerequisites are **recommendations**. Every published node and all of its content stay readable by everyone, including logged-out visitors. Nothing is locked behind prerequisite completion.
- The node page lists recommended prerequisites and links to them; the learner decides whether to follow them.
- Strength-weighted paths let curators order suggested routes.
- Edge changes are recorded in the append-only revision and audit tables (5.6).

### Write-time DAG cycle detection

The `requires` graph must stay a directed acyclic graph (DAG). Every `requires` edge write runs **inside a SurrealDB transaction**, and the application layer rejects the edge if `A = B` (a self-edge), or if B already requires A directly or transitively (that is, if A is reachable from B by following `->requires->`). Inside the same transaction, every `requires` mutation first runs `UPDATE graph_guard:requires SET n += 1` on a shared guard record. Two concurrent transactions that both touch the guard conflict, and one is retried, so it re-runs the cycle check against the committed graph. This prevents write skew, where two concurrent writes would each pass the check alone but together persist a cycle. A rejected write returns an error and is not recorded as a graph change. This applies to manual edits and to AI-assisted proposals accepted by the steward or a curator.

### Example edge

```surrealql
-- (A)-[requires]->(B) means "A depends on B".
-- Linear algebra depends on algebra fundamentals:
BEGIN TRANSACTION;
-- serialize requires mutations so concurrent writes conflict and retry
UPDATE graph_guard:requires SET n += 1;
-- application layer: reject if this is a self-edge or would create a cycle
RELATE concept:math_linear_algebra_7 -> requires -> concept:math_algebra_3
    CONTENT {
        strength: 0.95,
        reason: "Linear algebra builds on algebraic manipulation of equations",
        updated_at: time::now()
    };
-- application layer: append node_revision and audit_log entries
COMMIT TRANSACTION;

-- Prerequisites of linear algebra: follow outgoing requires edges.
SELECT ->requires->concept FROM concept:math_linear_algebra_7;

-- Concepts that depend on algebra (what algebra prepares for): follow incoming requires edges.
SELECT <-requires<-concept FROM concept:math_algebra_3;
```

## 5.4 Curriculum Stage & Tier

Every concept carries two complementary fields:

- **`stage`** — Curriculum Stage, one of `Primary`, `Secondary`, `Undergrad`, `Advanced`. Stages tag the content so visitors can filter by stage. They do not describe or classify the learner.
- **`tier`** — an integer from `1` to `30` (inclusive) that orders concepts within the graph. No tier outside `1..30` is allowed.

| Tier | Band |
| --- | --- |
| 1–5 | Foundational / basic literacy |
| 6–10 | Intermediate / functional application |
| 11–15 | Advanced / professional competency |
| 16–20 | Expert / research or specialized application |
| 21–30 | Cutting-edge / innovation and modeling |

Tiers are domain-specific but cross-linked via edges.

### Progression logic

- Phase 1 has no exams or tests.
- Logged-out visitors and visitors under 18 browse read-only, with no saved progress. Logged-in learners aged 18+ can save `progress.status` (`not_started | in_progress | completed`) and private notes in SurrealDB (Section 7).
- No time limits. No age gates on reading.
- Published concepts are not edited in place when their meaning changes. A replacement node is created, and the old node is marked `deprecated`, `merged`, or `split` with `superseded_by` pointing at its replacement(s).
- Mastery assessment and credentialing are Phase 2+ proposals; see [Assessment (RFC)](/handbook/rfcs/assessment/).

## 5.5 Cross-Disciplinary Mapping Rules

Any concept can depend on concepts in any other domain, written as an outgoing `requires` edge from the dependent concept to its prerequisite.

Examples:

- Physics tier 8 requires Mathematics tier 12 + Statistics tier 6 — `(physics_8)-[requires]->(mathematics_12)`, `(physics_8)-[requires]->(statistics_6)`
- Machine Learning tier 3 requires Mathematics tier 15 + Programming tier 10 + Statistics tier 8 — `(machine_learning_3)-[requires]->(mathematics_15)`, and likewise for the others

In Phase 1, the founding steward adds these edges in the `/admin` Steward UI, manually or by accepting AI-assisted proposals; every change is recorded in `audit_log`. Later, Steward-vetted curators can strengthen, weaken, or add edges with the same audit trail.

This creates true interdisciplinary navigation — the graph visually shows “what you need next” regardless of traditional subject boundaries.

## 5.6 Safeguards, Versioning & Recovery

Because SurrealDB is the sole canonical store, the safeguards that a Git history would have provided are built into the database and operations instead.

### 5.6.1 Append-only revisions and audit log

- **`node_revision`** (append-only) stores a snapshot of each node or edge before and after a change, with the actor and timestamp. A steward can roll a record back to an earlier revision.
- **`audit_log`** (append-only) records who did what and when, including curator grants. Database rules reject updates and deletes on both tables.
- **Pseudonymous actors from Day 1:** both tables store the actor only as a pseudonymous surrogate `actor_id`, which contains no personal data and no email. The mapping from `actor_id` to a person exists only on the `user` record. When an account is deleted, only that `user` record (and the person’s notes and progress) is erased, so the append-only tables never need to be changed and the remaining `actor_id` can no longer be linked to a person (Section 17.6).

### 5.6.2 Soft delete

- Deleting a node sets `deleted_at` instead of removing the record.
- Hard deletes are blocked for any node that is still referenced by edges, resources, revisions, or learner progress.

### 5.6.3 Backups and recovery

- **Daily encrypted off-box backups** of SurrealDB go to Cloudflare R2 or a Hetzner Storage Box.
- A **restore drill** is run regularly to prove backups can be restored.
- A **break-glass admin recovery** procedure covers loss of normal admin access.
- Backups use **rolling retention of 30 days or less**, so deleted personal data leaves all backups within 30 days (Section 17.6).

### 5.6.4 Evolution

- When knowledge evolves (new research, better explanations, deprecated methods), a new node or edge is created and the old one is marked `deprecated`, `merged`, or `split`, with `superseded_by` as the migration path.
- In Phase 1, admin-run AI curation (never triggered by learners, within the $20–30/month cap, with human review) can propose changes for the steward to review.
- Community governance of major structural changes is a Phase 2+ topic; see [Governance (RFC)](/handbook/rfcs/governance/).

:::important[Technical implementation note]
Graph reads and writes go through server code in `src/lib/server/graph/` inside the SvelteKit application (Section 12). Keeping graph logic there leaves a clean escape hatch if a separate service, such as Rust/Axum, is considered in Phase 3+.
:::

:::note[From notebook discussion — node metadata & AI hooks]
Beyond the schema above, notebook discussion emphasized additional node affordances for a multimodal, personalized graph:

1. **Core metadata & taxonomy** — node ID/domain, difficulty + cognitive-load estimates, tags/keywords, freshness/`last_updated`.
2. **Practical application** — project templates & rubrics; interactive simulations/sandboxes (PhET, GeoGebra, Wasm code sandboxes).
3. **Alternative formats** — alternative content carousels (for example animation, lecture, or code-along presentations of the same concept). These are presentation formats, not “learning styles”: the learning-styles hypothesis is not supported by evidence and is not used. Phase 1 makes no user-triggered LLM calls, so AI summaries are not generated on learner request.
4. **Community hooks** — community notes under content links and peer help (“Request Review”) are later-phase ideas. Phase 1 has no 1:1 mentorship.
5. **Credentialing & analytics** — historical success rates per resource; explicit mastery thresholds; credential status references (W3C VC 2.0) on completion, in later phases.

These items align with Sections 6–9 and should stay synchronized as those sections evolve.
:::
