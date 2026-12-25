---
title: 14. Phased Development Roadmap
description: Phase 1 MVP specification in Founding Steward Mode, graduation triggers, and later phases.
---

:::tip[Status: Drafted — Phase 1 specification]
Phase 1 scope and graduation triggers were locked by the Round 1 decisions approved by Renoy on 2026-12-25 (see the [decision log](/decisions/)). Later-phase details remain proposals.
:::

## 14.1 Phase 0 – Documentation & Foundation (current)

This public documentation site is Phase 0. The Klados Handbook is the single source of truth. No platform application code is written until the Handbook’s open issues are resolved.

## 14.2 Phase 1 – MVP: Founding Steward Mode

Phase 1 is an ultra-lean MVP in **Computer Science** and **Mathematics**. It publishes a public, curated knowledge graph that anyone can read, and keeps operating costs inside existing infrastructure.

### Founding Steward Mode

- An admin, the **founding steward**, creates nodes, adds content, and connects nodes. Connections can be made with AI assistance or manually.
- Every graph change is recorded in a **public audit log**.
- A **transparent curator rubric** describes how contributors earn trust. Example: **3 merged content pull requests → trusted curator**. The rubric is published so contributors can see exactly what is expected.
- The public graph is kept as Git-backed YAML/JSON/Markdown (see [Section 13](/handbook/project-structure/)), so contributions can arrive as pull requests.

### Zero content locking and optional login

- **All nodes and content are publicly readable while logged out.** No content is locked behind prerequisites, accounts, payment, or progress.
- Logged-out visitors keep progress and notes in the browser (`localStorage`) and can export them as JSON.
- **Login is optional.** Cloud login syncs **strictly private** Markdown notes and progress. Limits:
  - ≤50 KB per note
  - ≤500 notes per user
  - zero file uploads
  - Cloudflare Turnstile plus rate limits on account and write endpoints
- Cloud accounts are limited to people aged **18+** in Phase 1 (see [Section 17](/handbook/legal-ip/)).

### AI, hosting, and cost

- **Zero user-triggered LLM calls in Phase 1.** Learners never trigger an AI model.
- Admin AI curation is allowed within a **hard spend cap of $20–30/month**.
- Hosting uses the existing Hetzner/Dokploy infrastructure (see [Section 12](/handbook/technology-stack/)).

### Not in Phase 1

- **No serious exams or tests.**
- **No platform coins.**
- No credentials, incentive economy, or community governance. These are proposals in the [RFCs — Phase 2+ / Not in Phase 1](/handbook/rfcs/).

## 14.3 Graduation triggers

| Transition | Triggers (all required) |
| --- | --- |
| Phase 1 → Phase 2 (Community Curation) | ≥100 published nodes, ≥200 active logged-in learners, ≥10 vetted contributors |
| Phase 2 → Phase 3 (Verified Mastery & Credentials) | ≥1,000 MAU, ≥30% weekly return, ≥3–5 pilot employers requesting verified proof |

## 14.4 Phase 2 – Community Curation

After the Phase 1 → Phase 2 triggers are met, vetted contributors and trusted curators share curation work under the public rubric and audit log. Domain expansion and offline support (Klados-owned CC text, notes, and progress only; never downloaded YouTube videos) can be considered here.

## 14.5 Phase 3 – Verified Mastery & Credentials

After the Phase 2 → Phase 3 triggers are met, verified mastery and credentials can be designed from the [Assessment](/handbook/rfcs/assessment/), [Credentials](/handbook/rfcs/credentials/), and [Verification](/handbook/rfcs/verification/) RFCs. Phase 3+ operations are funded only by non-learner B2B, partner, and grant revenue (Section 2.4.1).

## 14.6 Phase 4 – Global Scale & Recognition

Later scale, partnerships, and recognition. Scope is revisited after Phase 3.

## Related

- [Development roadmap](/roadmap/)
- [RFCs — Phase 2+ / Not in Phase 1](/handbook/rfcs/)
- [Status dashboard](/status/)
- [Decision log](/decisions/)
