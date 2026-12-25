---
title: 5. Core Architecture – The Global Knowledge Graph
description: Graph design philosophy, node schema, edges, levels, cross-disciplinary mapping, and versioning.
---

:::tip[Status: Drafted]
Final Draft v1.0 — Ready for Review (from the Klados Handbook source, originally titled Platform Bible).
:::

## 5.1 Graph Design Philosophy

The entire Klados platform is built around one central data structure: a single, living, global knowledge graph.

This is not a collection of separate courses or playlists. It is the digital representation of all human knowledge as a network of interconnected concepts. Every node is a precise unit of mastery; every edge is an explicit prerequisite relationship.

This architecture directly solves the eight structural failures in Section 3:

- No more silos or fixed curricula (3.1.2) — everything is explicitly linked.
- No more knowledge gaps (3.1.3) — the graph shows prerequisites explicitly and recommends them, without locking any content.
- No more age or background barriers (3.1.1) — any learner can enter at any node they have mastered.
- Practical and niche skills become discoverable and mappable (3.1.8) — even if content is initially theoretical, the graph shows exactly where future lab partnerships fit.

The graph is native to SurrealDB (chosen for its built-in graph, vector, and real-time capabilities) so queries such as “show me the shortest mastery path from Algebra Level 1 to Machine Learning Level 3” are single-line operations. It is designed to scale to millions of nodes while remaining fast and auditable.

## 5.2 Node Types & Attributes (Detailed Schema)

Every piece of knowledge is stored as a concept node. There are no separate tables for “subjects” or “courses” — everything is a concept at a specific mastery level.

### Core Node Table (`concept`) — SCHEMAFULL

| Field | Type | Notes |
| --- | --- | --- |
| `id` | record ID | Auto-generated, e.g. `concept:math_calc_1` |
| `labels` | object | Localized names keyed by BCP-47 language tag, e.g. `{ en: "Calculus Fundamentals", ml: "കാൽക്കുലസ് അടിസ്ഥാനങ്ങൾ" }`. `en` is required and is the fallback (see 5.2.1) |
| `domain` | string | e.g. “Mathematics”, “Physics”, “Programming” |
| `stage` | string | Curriculum Stage: `Primary` \| `Secondary` \| `Undergrad` \| `Advanced` (see 5.4) |
| `tier` | number | Bounded tier `1..30` within the graph (see 5.4) |
| `audience_rating` | string | `universal` \| `mature_topic` — tags the content, never the learner |
| `descriptions` | object | Localized short explanations keyed by BCP-47 language tag, with `en` fallback |
| `difficulty_score` | float | 0.0–1.0, auto-calculated by AI + reviewer consensus |
| `last_updated` | datetime | Freshness tracking |
| `publication` | string | Editorial state: `draft` \| `reviewed` \| `published` |
| `status` | string | Lifecycle: `active` \| `deprecated` \| `merged` \| `split` |
| `superseded_by` | array<record(concept)> | Replacement concept(s) when `status` is `deprecated`, `merged`, or `split` (empty while `active`) |
| `tags` | array\<string\> | Search/filtering, e.g. `["vector", "machine-learning"]` |

### Additional related / embedded metadata

- `learning_materials`: array of objects → `{type: "youtube", video_id, title, duration, klados_notes, yt_synced_at}`. YouTube items are played only as `youtube-nocookie.com` embeds; `klados_notes` are original Klados notes, never scraped transcripts (Section 6).
- `practice_exercises`: array of AI-generated templates (JSON with seed parameters)
- `assessments`: reference to assessment templates (generated on-demand)
- `projects`: array of project templates with submission guidelines
- `references`: array of external links or related concepts

All content starts as YouTube/open-web metadata only (Section 6). Internal uploads are enabled only after Phase 3.

### 5.2.1 Localized labels and descriptions (BCP-47, from Day 1)

Concept names and descriptions are stored as maps keyed by [BCP-47](https://www.rfc-editor.org/info/bcp47) language tags, so translations can be added without schema changes. Supported tags include English (`en`), Malayalam (`ml`), Hindi (`hi`), Tamil (`ta`), and others as translations arrive. `labels.en` is required. When a requested language is missing, the UI falls back to `en`.

### 5.2.2 Access permissions

Graph content is public to read. Writes are limited to admins and curators. Learner data is private to its owner.

| Table | Select | Create / update / delete |
| --- | --- | --- |
| `concept`, `resource` | `FOR select FULL` (public read, including logged-out visitors) | `FOR create, update, delete WHERE $auth.role IN ['admin', 'curator']` |
| `progress`, `notes` | `FOR select WHERE user = $auth.id` | `FOR create, update, delete WHERE user = $auth.id` |

Notes are strictly private Markdown, capped at 50 KB per note and 500 notes per user, with no file uploads (Section 14).

### Sample SurrealQL

```surrealql
DEFINE TABLE concept SCHEMAFULL
    PERMISSIONS
        FOR select FULL
        FOR create, update, delete WHERE $auth.role IN ['admin', 'curator'];

DEFINE FIELD labels ON concept TYPE object;
DEFINE FIELD labels.en ON concept TYPE string ASSERT $value != '';
DEFINE FIELD descriptions ON concept TYPE object;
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
DEFINE FIELD superseded_by ON concept TYPE array<record(concept)> DEFAULT [];
DEFINE FIELD difficulty_score ON concept TYPE float DEFAULT 0.5;
DEFINE FIELD last_updated ON concept TYPE datetime DEFAULT time::now();
```

## 5.3 Edge Types & Dependency Rules

Relationships are first-class citizens and stored as relation tables.

### Main edge types

| Edge | Purpose | Fields |
| --- | --- | --- |
| `requires` | Core dependency. `(A)-[requires]->(B)` means **“A depends on B”**: B is a prerequisite of A | `strength` (float 0.0–1.0), `reason` (text), `updated_at` |
| `part_of` | Hierarchical grouping | e.g. “Integration by Parts” is part of “Calculus Level 10” |
| `extends` | Optional advanced relationship | Future topics |
| `alternative_to` | Multiple paths to the same competency | — |

### Direction and traversal

The direction is fixed everywhere: `(A)-[requires]->(B)` = “A depends on B”.

- `A->requires->concept` returns the **prerequisites** of A.
- `A<-requires<-concept` returns the concepts that **depend on A** (what A helps prepare for).

### Guidance rules (no content locking)

- Prerequisites are **recommendations**. Every published node and all of its content stay readable by everyone, including logged-out visitors. Nothing is locked behind prerequisite completion.
- The node page lists recommended prerequisites and links to them; the learner decides whether to follow them.
- Strength-weighted paths let curators order suggested routes.
- Edges are versioned and can be deprecated (old edges remain in the public audit history).

### Write-time DAG cycle detection

The `requires` graph must stay a directed acyclic graph (DAG). Before any `RELATE A->requires->B` is written, the server rejects the edge if `A = B`, or if B already requires A directly or transitively (that is, if A is reachable from B by following `->requires->`). A rejected write returns an error and is not recorded as a graph change. Cycle checks run on every create and update of a `requires` edge, including AI-assisted proposals accepted by a curator.

### Example edge

```surrealql
-- (A)-[requires]->(B) means "A depends on B".
-- Linear algebra depends on algebra fundamentals:
RELATE concept:math_linear_algebra_7 -> requires -> concept:math_algebra_3
    CONTENT {
        strength: 0.95,
        reason: "Linear algebra builds on algebraic manipulation of equations",
        updated_at: time::now()
    };

-- Prerequisites of linear algebra: follow outgoing requires edges.
SELECT ->requires->concept FROM concept:math_linear_algebra_7;

-- Concepts that depend on algebra (what algebra prepares for): follow incoming requires edges.
SELECT <-requires<-concept FROM concept:math_algebra_3;
```

## 5.4 Curriculum Stage ## 5.4 Level System Tier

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

Tiers are domain-specific but cross-linked via edges. In later phases, a learner’s profile could show, for example:

- Mathematics Level 14
- Physics Level 9
- Programming Level 12
- Biology Level 4

### Progression logic

- Phase 1 has no exams or tests. Progress is self-tracked by the learner (browser-local when logged out, synced and private when logged in).
- No time limits. No age gates on reading.
- Published concepts are not edited in place when their meaning changes. A replacement node is created, and the old node is marked `deprecated`, `merged`, or `split` with `superseded_by` pointing at its replacement(s).
- Mastery assessment and credentialing are Phase 2+ proposals; see [Assessment (RFC)](/handbook/rfcs/assessment/).

## 5.5 Cross-Disciplinary Mapping Rules

Any concept can depend on concepts in any other domain, written as an outgoing `requires` edge from the dependent concept to its prerequisite.

Examples:

- Physics tier 8 requires Mathematics tier 12 + Statistics tier 6 — `(physics_8)-[requires]->(mathematics_12)`, `(physics_8)-[requires]->(statistics_6)`
- Machine Learning tier 3 requires Mathematics tier 15 + Programming tier 10 + Statistics tier 8 — `(machine_learning_3)-[requires]->(mathematics_15)`, and likewise for the others

In Phase 1, the founding steward adds these edges manually or accepts AI-assisted proposals; every change appears in the public audit log. Later, trusted curators can strengthen, weaken, or add edges with a transparent history.

This creates true interdisciplinary navigation — the graph visually shows “what you need next” regardless of traditional subject boundaries.

## 5.6 Versioning & Evolution of the Graph

The graph is living, not static.

- Every node and edge has a full history (SurrealDB’s built-in change tracking + manual snapshots).
- When knowledge evolves (new research, better explanations, deprecated methods), a new node/edge is created and the old one is marked `deprecated`, `merged`, or `split`, with `superseded_by` as the migration path.
- In Phase 1, admin-run AI curation (never triggered by learners, within the $20–30/month cap) can propose fresher YouTube links for the steward to review.
- Community governance of major structural changes is a Phase 2+ topic; see [Governance (RFC)](/handbook/rfcs/governance/).

This built-in evolution mechanism ensures the platform never becomes outdated — directly countering the stagnation problem in Section 3.

:::important[Technical implementation note]
All graph operations are exposed via ElysiaJS endpoints with full audit logging, and the audit log is public. Vector embeddings (via SurrealDB vector search) enable semantic search and AI path recommendations on top of the explicit graph.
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
