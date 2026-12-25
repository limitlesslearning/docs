---
title: 1. Front Matter
description: Title page, executive summary, contributors, licence boundary, and how to use this Handbook.
---

:::tip[Status: Drafted — Phase 1]
Concise Phase 1 draft, written with the Round 2 decisions approved on 2026-12-25.
:::

## 1.1 Title & Version History

**Klados Handbook** — the public documentation for Klados, a free-for-learners knowledge graph.

| Date | Change |
| --- | --- |
| 2026-11-26 | Documentation site created |
| 2026-11-27 | Project renamed from Limitless Learning to Klados |
| 2026-11-28 | Licence split locked (decision 7, Q9) |
| 2026-12-25 | Round 1 decisions: Phase 1 MVP specification; later-phase chapters moved to RFCs |
| 2026-12-25 | Round 2 decisions: SurrealDB as sole canonical store, SvelteKit-only backend, Phase 1 progress, plain YouTube embeds, security and legal hardening |

## 1.2 Executive Summary

Klados organizes knowledge as a graph of concepts connected by prerequisite relationships. In Phase 1, a founding steward curates a small Computer Science and Mathematics graph in SurrealDB. Anyone can read it without an account. Logged-in learners aged 18+ can save private progress and notes. Assessment, credentials, incentives, and governance are later-phase proposals in the [RFCs](/handbook/rfcs/).

## 1.3 Authors & Contributors

The Handbook is maintained in the public repository [`limitlesslearning/docs`](https://github.com/limitlesslearning/docs). Contributors are credited through the repository’s Git history. No personal details about contributors are published here.

## 1.4 Licence Boundary

| What | Licence / status |
| --- | --- |
| Platform engine (`limitlesslearning/platform`) | AGPL-3.0 |
| SDKs | MIT |
| Handbook (`limitlesslearning/docs`) | CC BY-SA 4.0 |
| Documentation site code | MIT |
| Live SurrealDB graph, nodes, content, and dynamic data | Klados-stewarded; free to read for learners; not open-sourced as a Git dataset |

See [Section 17](/handbook/legal-ip/) and the [decision log](/decisions/).

## 1.5 How to Use This Handbook

1. Start with [Vision, Mission & Principles](/handbook/vision-mission-principles/) and [Our Solution](/handbook/solution/).
2. Read the Phase 1 specification in [Section 14](/handbook/roadmap-phases/), then the [Knowledge Graph](/handbook/knowledge-graph/), [Content System](/handbook/content-system/), and [Technology Stack](/handbook/technology-stack/).
3. Treat chapters under [RFCs — Phase 2+ / Not in Phase 1](/handbook/rfcs/) as proposals, not Phase 1 scope.
4. Check [Status](/status/) for draft status and [Decisions](/decisions/) for locked decisions.
5. To contribute, follow [CONTRIBUTING.md](https://github.com/limitlesslearning/docs/blob/main/CONTRIBUTING.md).

## Related

- [Decision log](/decisions/)
- [Status dashboard](/status/)
