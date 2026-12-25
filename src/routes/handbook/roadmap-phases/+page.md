---
title: 14. Phased Development Roadmap
description: Phase 1 MVP specification in Founding Steward Mode, graduation triggers, and later phases.
---

:::tip[Status: Drafted — Phase 1 specification, revised for Round 2]
Phase 1 scope and graduation triggers were locked by the Round 1 decisions and revised by the Round 2 decisions, both approved on 2026-12-25 (see the [decision log](/decisions/)). Later-phase details remain proposals.
:::

## 14.1 Phase 0 – Documentation & Foundation (current)

This public documentation site is Phase 0. The Klados Handbook is the single source of truth. No platform application code is written until the Handbook’s open issues are resolved.

## 14.2 Phase 1 – MVP: Founding Steward Mode

Phase 1 is an ultra-lean MVP in **Computer Science** and **Mathematics**, starting from an initial seed target of **30–50 nodes**. It publishes a curated knowledge graph that anyone can read, and keeps operating costs inside existing infrastructure.

### Founding Steward Mode

- An admin, the **founding steward**, creates nodes, adds content, and connects nodes. Connections can be made with AI assistance or manually.
- Editing happens in the role-gated **`/admin` Steward UI**, which creates and edits `concept`, `resource`, and `requires` edges directly in SurrealDB.
- **SurrealDB is the sole canonical store** of the live graph. There is no Git-backed graph repository.
- Every graph change is recorded in append-only `node_revision` and `audit_log` tables (Section 5.6).
- **Curator grants are Steward-vetted.** The steward grants curator rights after vetting a contributor, and each grant is recorded in `audit_log`.

### Zero content locking and optional login

- **All nodes and content are publicly readable while logged out.** No content is locked behind prerequisites, accounts, payment, or progress.
- **Logged-out and under-18 browsing is strictly read-only in Phase 1.** No progress or notes are saved.
- **Login is optional and limited to 18+.** Logged-in learners aged 18+ save `progress.status` (`not_started | in_progress | completed`) and **strictly private** Markdown notes in SurrealDB. Limits:
  - ≤50 KB per note
  - ≤500 notes per user
  - zero file uploads
  - Cloudflare Turnstile plus rate limits at the Cloudflare/proxy edge
- Anonymous browser progress (`localStorage`) and merging it at login are deferred to Phase 2+.
- Cloud accounts are limited to people aged **18+** in Phase 1 (see [Section 17](/handbook/legal-ip/)).

### AI, hosting, and cost

- **Zero user-triggered LLM calls in Phase 1.** Learners never trigger an AI model.
- Admin AI curation is allowed within a **hard spend cap of $20–30/month**, enforced by a provider-level billing cap, and every AI-assisted change is reviewed by a human.
- Hosting uses one Dokploy container on the existing Hetzner infrastructure: SvelteKit (Svelte 5) on Bun, Better Auth, and SurrealDB 3.1 (see [Section 12](/handbook/technology-stack/)).

### Not in Phase 1

- **No serious exams or tests.**
- **No platform coins.**
- No credentials, incentive economy, or community governance. These are proposals in the [RFCs — Phase 2+ / Not in Phase 1](/handbook/rfcs/).

## 14.3 Graduation triggers

| Transition | Triggers (all required) |
| --- | --- |
| Phase 1 → Phase 2 (Community Curation) | ≥100 published nodes, ≥200 active logged-in learners, ≥10 vetted contributors |
| Phase 2 → Phase 3 (Verified Mastery & Credentials) | ≥1,000 MAU, ≥30% weekly return, ≥3–5 pilot employers requesting verified proof |

An **active logged-in learner** is a logged-in learner with at least one progress or note write in the last 30 days. This uses only saved progress and notes, with zero behavioural tracking ([Section 18](/handbook/impact-kpis/)).

## 14.4 Phase 2 – Community Curation

After the Phase 1 → Phase 2 triggers are met, vetted contributors and Steward-vetted curators share curation work under the audit log. Domain expansion, anonymous browser-local progress, and offline support (Klados-authored text, notes, and progress only; never downloaded YouTube videos) can be considered here.

## 14.5 Phase 3 – Verified Mastery & Credentials

After the Phase 2 → Phase 3 triggers are met, verified mastery and credentials can be designed from the [Assessment](/handbook/rfcs/assessment/), [Credentials](/handbook/rfcs/credentials/), and [Verification](/handbook/rfcs/verification/) RFCs. A separate Rust/Axum service may be considered from Phase 3. Phase 3+ operations are funded only by non-learner B2B, partner, and grant revenue (Section 2.4.1).

## 14.6 Phase 4 – Global Scale & Recognition

Later scale and partnerships. Scope is revisited after Phase 3.

## Related

- [Development roadmap](/roadmap/)
- [RFCs — Phase 2+ / Not in Phase 1](/handbook/rfcs/)
- [Status dashboard](/status/)
- [Decision log](/decisions/)
