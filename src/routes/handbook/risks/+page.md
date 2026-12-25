---
title: 16. Risks, Mitigations & Contingencies
description: Phase 1 risk register — storage abuse, AI spend, bus factor, YouTube policy, child safety and privacy, and funding.
---

:::tip[Status: Drafted — Phase 1]
Concise Phase 1 draft based on the Round 1 decisions approved by Renoy on 2026-12-25. Later-phase risks are revisited when the [RFCs](/handbook/rfcs/) are decided.
:::

## 16.1 Phase 1 Risk Register

| Risk | Why it matters in Phase 1 | Mitigation | How it is watched |
| --- | --- | --- | --- |
| Note and storage abuse | Optional cloud accounts store notes; abuse could fill storage or spam sign-ups | Hard caps: ≤50 KB per note, ≤500 notes per user, zero file uploads; Cloudflare Turnstile and rate limits on sign-up and writes | Storage growth, sign-up rate, rejected writes |
| AI cost overrun | Admin AI curation uses paid models | Zero user-triggered LLM calls; hard admin AI-curation spend cap of $20–30/month; curation can fall back to manual work | Monthly AI spend against the cap |
| Bus factor | Early on, one founding steward curates the graph | Public graph kept as Git-backed YAML/JSON/Markdown; public audit log; transparent curator rubric (for example, 3 merged content pull requests → trusted curator) | Number of vetted contributors; whether the Git graph can rebuild the database |
| Stale or non-compliant YouTube metadata | YouTube API policy limits how long metadata may be stored | Scheduled refresh every 25 days (`yt_synced_at`), within the 30-day policy; embeds only via `youtube-nocookie.com`; no transcript scraping; no derived scores from likes or views | Age of `yt_synced_at` per stored video |
| Child safety and privacy | Learners may include minors | Tag the content, not the child: Curriculum Stage + `audience_rating`; no age or date of birth stored; no behavioural profiling; cloud accounts 18+ in Phase 1 until verifiable parental consent exists (Phase 2+) | Review of stored fields; account age gate checks |
| Copyright complaints | Linked third-party videos and explanations | Original Klados explanations, visible “Klados notes, not from YouTube” label, DMCA-style takedown process (Section 17) | Takedown requests and response time |
| Low-quality or biased curation | A small curator group shapes early content | Evidence-First Standard; public audit log; pull-request review | Audit log review; contributor feedback |
| Funding gap | Phase 1–2 are founder-funded | Keep Phase 1 on existing Hetzner/Dokploy infrastructure with capped AI spend; Phase 3+ revenue only from non-learner B2B, partners, and grants | Monthly operating cost |

## 16.2 Contingencies

- **If AI spend approaches the cap:** pause admin AI assistance and continue manual curation. Learner experience is unaffected because learners never trigger AI.
- **If the database is lost or corrupted:** rebuild the public graph from the Git repository.
- **If abuse bypasses limits:** tighten rate limits, temporarily disable new sign-ups, and keep public reading available.
- **If a YouTube policy issue arises:** remove the affected stored metadata or embeds; Klados notes remain because they are original.

## Related

- [Legal & IP](/handbook/legal-ip/)
- [Phased Roadmap](/handbook/roadmap-phases/)
- [Status dashboard](/status/)
