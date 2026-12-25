---
title: 12. Technology Stack & System Architecture
description: Phase 1 architecture and chosen stack — SvelteKit, ElysiaJS/Bun, SurrealDB, Better Auth, Git-backed graph, Hetzner/Dokploy, and youtube-nocookie embeds.
---

:::tip[Status: Drafted — Phase 1]
Concise Phase 1 draft based on the Round 1 decisions approved by Renoy on 2026-12-25. Later-phase components are listed only as pointers to the [RFCs](/handbook/rfcs/).
:::

## 12.1 High-Level Architecture (Phase 1)

```mermaid
flowchart LR
  Visitor[Visitor or learner] --> Web[SvelteKit app - Svelte 5]
  Web --> API[ElysiaJS API on Bun]
  API --> DB[(SurrealDB)]
  API --> Auth[Better Auth - optional login]
  Git[Git repository - public YAML/JSON/Markdown graph] --> API
  Steward[Founding steward and curators] --> Git
  Web --> YT[youtube-nocookie.com embeds]
  Host[Hetzner + Dokploy] --- Web
  Host --- API
  Host --- DB
```

- The browser loads the SvelteKit app. Logged-out visitors read every published node; progress and notes stay in `localStorage` unless the visitor chooses to log in.
- The ElysiaJS API reads the graph from SurrealDB and serves optional account features (private notes and synced progress).
- The canonical public graph is versioned in Git as YAML/JSON/Markdown and loaded into SurrealDB. Git history plus the public audit log show who changed what.
- YouTube videos play only through `youtube-nocookie.com` embeds.

## 12.2 Chosen Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Frontend | SvelteKit (Svelte 5) | Server-rendered, fast public pages; same framework as this docs site |
| Backend | ElysiaJS on Bun | Type-safe TypeScript API with low overhead |
| Database | SurrealDB | Native graph relations for `requires` edges, plus document storage for notes and progress |
| Auth | Better Auth | Optional login; cloud accounts limited to 18+ in Phase 1 |
| Public graph source | Git-backed YAML/JSON/Markdown | Public audit trail, pull-request contributions, and resilience if the database is lost |
| Video | `youtube-nocookie.com` embeds | Embeds only; no downloads; privacy-enhanced playback |
| Abuse protection | Cloudflare Turnstile + rate limits | Protects sign-up and note writes |
| Hosting | Hetzner + Dokploy | Existing infrastructure; no new hosting spend for Phase 1 |

### AI in Phase 1

There are **zero user-triggered LLM calls**. AI may assist the founding steward with curation, within a **hard spend cap of $20–30/month**. Model choice for admin curation is an operational detail and can change without affecting learners.

### Not in Phase 1

Exams, credentials, blockchain snapshots, coins, and the offline desktop client are not Phase 1 components. Assessment and credential proposals are in the [RFCs](/handbook/rfcs/). Any future offline bundle contains only Klados-owned CC text, notes, and progress.

## 12.3 Schema Location

The Phase 1 node and edge schema, including `requires` direction, cycle detection, BCP-47 labels, lifecycle fields, stages and tiers, and permissions, is in [Section 5](/handbook/knowledge-graph/). A consolidated ready-to-run schema is planned for Appendix 20.1.

## 12.4 Security, Privacy & Compliance (Phase 1)

- Public read access to the graph; writes only by `admin` and `curator` roles.
- Notes and progress are private to their owner (`WHERE user = $auth.id`).
- Notes are capped at ≤50 KB each and ≤500 per user; no file uploads.
- No age or date of birth is stored. Content is tagged by Curriculum Stage and audience rating instead (Section 2.4.4).
- No behavioural profiling.
- Data export and erasure are described in [Section 17](/handbook/legal-ip/); operational risks are in [Section 16](/handbook/risks/).

## Related

- [Knowledge Graph](/handbook/knowledge-graph/)
- [Project Structure](/handbook/project-structure/)
- [Status dashboard](/status/)
- [Decision log](/decisions/)
