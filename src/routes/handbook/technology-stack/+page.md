---
title: 12. Technology Stack & System Architecture
description: Phase 1 architecture — SvelteKit (Svelte 5) on Bun, Better Auth, SurrealDB 3.1, Biome, a single Dokploy container on Hetzner, and plain youtube-nocookie embeds.
---

:::tip[Status: Drafted — Phase 1, revised for Round 2]
Revised by the Round 2 decisions approved on 2026-12-25. The backend is SvelteKit only; ElysiaJS and the Git-backed graph are dropped.
:::

## 12.1 High-Level Architecture (Phase 1)

```mermaid
flowchart LR
  Visitor[Visitor or learner 18+] --> CF[Cloudflare proxy - rate limits]
  CF --> App[SvelteKit (Svelte 5) on Bun - adapter-bun]
  App --> Hooks[hooks.server.ts - session, RBAC, CSRF, owner scoping]
  Hooks --> Graph[src/lib/server/graph]
  Graph --> DB[(SurrealDB 3.1 - sole canonical store)]
  Hooks --> Auth[Better Auth + @surrealdb/better-auth]
  Steward[Founding steward and curators] --> Admin[/admin Steward UI]
  Admin --> Hooks
  App --> YT[youtube-nocookie.com embeds]
  DB --> Backup[Daily encrypted off-box backups]
  Host[Hetzner + Dokploy - one app container] --- App
```

- The browser loads the SvelteKit app through Cloudflare. Logged-out visitors and visitors under 18 read every published node; Phase 1 saves no progress for them.
- SvelteKit server routes and form actions handle graph reads, the `/admin` Steward UI, optional login, and private notes and progress for logged-in learners aged 18+. There is no separate API service.
- **SurrealDB is the sole canonical store** for the graph. There is no Git-backed graph.
- YouTube videos play only through `https://www.youtube-nocookie.com/embed/{id}`.

## 12.2 Chosen Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Application | SvelteKit (Svelte 5) on Bun, with `@sveltejs/adapter-bun` | One TypeScript codebase for pages and server logic; no separate backend framework |
| Database | SurrealDB 3.1 | Native graph relations for `requires` edges, plus document storage for notes and progress; sole canonical store |
| Auth | Better Auth with `@surrealdb/better-auth` over WebSocket | Optional login; cloud accounts limited to 18+ in Phase 1 |
| Steward editing | Role-gated `/admin` Steward UI | Create and edit `concept`, `resource`, and `requires` edges directly in SurrealDB, manually or with AI assistance |
| Lint and format | Biome | One fast tool for linting and formatting |
| Video | Plain `youtube-nocookie.com` embeds | Only `video_id` plus Klados-authored title and notes are stored |
| Abuse protection | Cloudflare Turnstile; rate limits at Cloudflare/proxy | Rate limits are enforced at the edge, not in in-memory Bun state |
| Hosting | One Dokploy container on Hetzner | Existing infrastructure; simple operations |

### Deferred

- **ElysiaJS is dropped.** Earlier drafts used it as a separate backend.
- **Rust/Axum is deferred to Phase 3+.** Graph logic lives in `src/lib/server/graph/` so it can be moved to a separate service later if needed.
- Exams, credentials, coins, and the offline desktop client are not Phase 1 components. See the [RFCs](/handbook/rfcs/).

## 12.3 SurrealDB 3.1 and Better Auth

- **Better Auth users are not SurrealDB record users.** `hooks.server.ts` therefore enforces the session check, role-based access (`admin`, `curator`, learner), CSRF origin checks, and owner scoping (`WHERE user = $userId`) centrally, for every request. Individual routes do not implement their own checks.
- `labels` and `descriptions` are declared `TYPE object FLEXIBLE`, so keys such as `labels.ml` work in SurrealDB 3.0+ (Section 5.2.1).
- The server uses **singleton or pooled SurrealDB WebSocket clients** with reconnect handling and timeouts. There are two: a **read-only public client** for published SSR reads, whose credentials cannot read private learner data or write, and an **authenticated read/write client** used only after session and role checks. This separation means a route bug cannot leak private learner notes.
- **Admin MFA:** accounts with the `admin` or `curator` role must use Better Auth multi-factor authentication, with a TOTP app or a passkey.
- `requires` edge writes run in a SurrealDB transaction with application-layer cycle and self-edge rejection, serialized through a shared `graph_guard:requires` record so concurrent writes cannot persist a cycle (Section 5.3).

## 12.4 Security, Privacy & Compliance (Phase 1)

- Public read access to published graph records; writes only by `admin` and `curator` roles through `/admin`.
- Notes and progress are private to their owner (`WHERE user = $userId`).
- Notes are capped at ≤50 KB each and ≤500 per user; no file uploads.
- **Markdown sanitization:** learner notes and Klados Markdown are rendered with strict HTML sanitization. A Content Security Policy includes `frame-src https://www.youtube-nocookie.com`, which limits where frames can load and reduces the risk of note XSS stealing Better Auth sessions.
- **Traversal limit:** public graph traversals are limited to depth ≤10, and public pages use SSR/edge caching, to defend against denial of service.
- **AI curation:** a provider-level billing cap enforces the $20–30/month budget, and a human reviews every AI-assisted curation proposal, which also guards against prompt injection.
- **Age screen:** signup and login show a neutral client-side 18+ screen. No date of birth is stored (Section 17.5).
- No behavioural profiling.
- Data export, erasure, backups, and grievance contacts are described in [Section 17](/handbook/legal-ip/); operational risks are in [Section 16](/handbook/risks/).

## 12.5 Schema Location

The Phase 1 node and edge schema, including `requires` direction, cycle detection, BCP-47 labels, lifecycle fields, stages and tiers, and access control, is in [Section 5](/handbook/knowledge-graph/). Appendix 20.1 consolidates it.

## Related

- [Knowledge Graph](/handbook/knowledge-graph/)
- [Project Structure](/handbook/project-structure/)
- [Status dashboard](/status/)
- [Decision log](/decisions/)
