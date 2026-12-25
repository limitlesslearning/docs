---
title: 18. Impact Measurement & KPIs
description: Phase 1 metrics, definitions, and privacy limits for measuring Klados.
---

:::tip[Status: Drafted — Phase 1]
Concise Phase 1 draft, written with the Round 2 decisions approved on 2026-12-25.
:::

## 18.1 Phase 1 Metrics

Phase 1 measures only what is needed to judge the MVP and the graduation triggers in [Section 14](/handbook/roadmap-phases/).

| Metric | Definition | Phase 1 target |
| --- | --- | --- |
| Published nodes | Concept nodes with `publication = published` and no `deleted_at` | Initial seed of 30–50 nodes; ≥100 to graduate to Phase 2 |
| Active logged-in learners | Logged-in learners with **≥1 progress or note write in the last 30 days** | ≥200 to graduate to Phase 2 |
| Vetted contributors | Contributors vetted by the steward; curator grants recorded in `audit_log` | ≥10 to graduate to Phase 2 |
| Broken videos | Resources whose link status is `embed_disabled` or `unavailable` | Trending down |
| Operating cost | Hosting plus admin AI spend | Admin AI spend within $20–30/month |

## 18.2 Privacy Limits

- Metrics use saved progress and notes and aggregate counts only. There is **zero behavioural tracking**: no clickstreams, engagement profiles, or inferred interests.
- No age, date of birth, or demographic data is collected.
- Logged-out and under-18 visitors save no progress in Phase 1, so they are not counted as active logged-in learners.
- Public reporting uses aggregates only.

## 18.3 Later Phases

Phase 2 → Phase 3 uses ≥1,000 MAU, ≥30% weekly return, and ≥3–5 pilot employers requesting verified proof. How “weekly return” is measured without behavioural profiling is an open question. The 2035 goals in Section 2.5 remain long-term aspirations, not Phase 1 KPIs. A public impact dashboard is a later-phase idea.

## Related

- [Phased Roadmap](/handbook/roadmap-phases/)
- [Status dashboard](/status/)
- [Decision log](/decisions/)
