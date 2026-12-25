---
title: 19. Glossary & Definitions
description: Definitions of terms used in the Klados Handbook.
---

:::tip[Status: Drafted — Phase 1]
Concise Phase 1 draft, written with the Round 2 decisions approved on 2026-12-25.
:::

| Term | Definition |
| --- | --- |
| **Concept** | A node in the knowledge graph representing one unit of knowledge ([Section 5](/handbook/knowledge-graph/)). |
| **`requires` edge** | A dependency edge. `(A)-[requires]->(B)` means “A depends on B”. |
| **Curriculum Stage** | A tag on content: `Primary`, `Secondary`, `Undergrad`, or `Advanced`. It tags content, never the learner. |
| **Tier** | An integer from 1 to 30 ordering concepts within the graph. |
| **Resource / `content_link`** | The single model for material linked to a concept, such as a YouTube `video_id` with a Klados-authored title and notes ([Section 6](/handbook/content-system/)). |
| **Founding Steward Mode** | Phase 1 operating mode in which an admin curates the graph through the `/admin` Steward UI ([Section 14](/handbook/roadmap-phases/)). |
| **Steward-vetted curator grant** | Curator rights granted by the steward after vetting, recorded in `audit_log`. |
| **Sole canonical store** | SurrealDB, the only authoritative store of the live graph. |
| **Klados-stewarded data** | Live graph data that is free to read for learners but not published as an open-source Git dataset ([Section 17](/handbook/legal-ip/)). |
| **`progress.status`** | A logged-in 18+ learner’s saved state for a concept: `not_started`, `in_progress`, or `completed`. |
| **Active logged-in learner** | A logged-in learner with at least one progress or note write in the last 30 days ([Section 18](/handbook/impact-kpis/)). |
| **`node_revision` / `audit_log`** | Append-only tables recording snapshots, actors, timestamps, and actions, supporting rollback. |
| **Soft delete** | Marking a record with `deleted_at` instead of removing it. |
| **Evidence-First Standard** | The rule that content is screened for evidence and neutrality (Section 2.4.2). |
| **RFC** | A later-phase proposal badged “RFC — Phase 2+ / Not in Phase 1” ([RFC index](/handbook/rfcs/)). |
| **Course Profile** | A later-phase unofficial curriculum mapping, with no statutory equivalence claim ([Credentials RFC](/handbook/rfcs/credentials/)). |
| **Job Profile** | A later-phase company-defined set of competency requirements ([Credentials RFC](/handbook/rfcs/credentials/)). |

## Related

- [Status dashboard](/status/)
- [Decision log](/decisions/)
