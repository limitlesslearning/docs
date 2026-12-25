---
title: Development Roadmap
description: Phase 0 documentation, the lean Phase 1 MVP in Founding Steward Mode, and later phases for Klados.
---

Klados is built in deliberate phases. The immediate focus is Phase 0 (this documentation site) and a lean Phase 1 MVP in Computer Science and Mathematics. The detailed Phase 1 specification is in [Section 14](/handbook/roadmap-phases/).

## Phase 0 — Documentation & Foundation (current)

Before application code, establish the structural rules and technical foundation:

- Publish and maintain the Klados Handbook as the single source of truth.
- Resolve the Handbook’s open issues, including the Round 2 review.
- Keep the Phase 1 stack and schema documented in [Section 12](/handbook/technology-stack/) and [Section 5](/handbook/knowledge-graph/).

**You are here:** this public docs site is Phase 0.

## Phase 1 — MVP: Founding Steward Mode

MVP domains are **Computer Science** and **Mathematics**.

- **Founding Steward Mode:** an admin creates nodes, adds content, and connects nodes (AI-assisted or manual), with a public audit log and a transparent curator rubric (for example, 3 merged content pull requests → trusted curator).
- **Zero content locking, optional login:** all nodes and content are publicly readable logged out, with browser-local progress and notes (`localStorage` + JSON export). Optional cloud login syncs strictly private Markdown notes and progress (≤50 KB/note, ≤500 notes/user, zero file uploads, Turnstile + rate limits). Cloud accounts are 18+ in Phase 1.
- **Zero user-triggered LLM calls.** Hosted on existing Hetzner/Dokploy infrastructure with a $20–30/month hard cap on admin AI curation.
- **No serious exams or tests and no coins in Phase 1.** Assessment, credentials, verification, incentives, and governance are [RFCs — Phase 2+ / Not in Phase 1](/handbook/rfcs/).
- **Founder-funded** in Phase 1–2.

**Graduate to Phase 2** at ≥100 published nodes, ≥200 active logged-in learners, and ≥10 vetted contributors.

## Phase 2 — Community Curation

- Vetted contributors and trusted curators share curation under the public rubric and audit log.
- Domain expansion and offline support for Klados-owned CC text, notes, and progress can be considered.
- Multilingual labels (BCP-47, including Malayalam `ml`) are part of the schema from Day 1.

**Graduate to Phase 3** at ≥1,000 MAU, ≥30% weekly return, and ≥3–5 pilot employers requesting verified proof.

## Phase 3 — Verified Mastery & Credentials

- Verified mastery and credentials, designed from the Phase 2+ RFCs.
- Strictly non-learner B2B, partner, and grant revenue.
- Contributor compensation and any incentive design remain RFC proposals ([Incentive & Economy](/handbook/rfcs/incentive-economy/)).

## Phase 4 — Global Scale & Recognition

- Sponsored practical-lab partnerships (wet labs, robotics, manufacturing).
- Curriculum mappings offered as unofficial references, not statutory equivalences.
- Klados as a universal education layer bridging digital and physical learning.

## Related

- [Section 14 — Phased Development Roadmap](/handbook/roadmap-phases/) — Phase 1 specification and graduation triggers
- [Status dashboard](/status/)
