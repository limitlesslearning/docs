---
title: 16. Risks, Mitigations & Contingencies
description: Phase 1 risk register — storage abuse, AI spend, data loss, YouTube embeds, child safety, security, and funding.
---

:::tip[Status: Drafted — Phase 1, revised for Round 2]
Revised by the Round 2 decisions approved on 2026-12-25. Later-phase risks are revisited when the [RFCs](/handbook/rfcs/) are decided.
:::

## 16.1 Phase 1 Risk Register

| Risk | Why it matters in Phase 1 | Mitigation | How it is watched |
| --- | --- | --- | --- |
| Note and storage abuse | Logged-in 18+ accounts store notes; abuse could fill storage or spam sign-ups | Hard caps: ≤50 KB per note, ≤500 notes per user, zero file uploads; Cloudflare Turnstile; rate limits enforced at Cloudflare/proxy, not in in-memory Bun state | Storage growth, sign-up rate, rejected writes |
| AI cost overrun | Admin AI curation uses paid models | Zero user-triggered LLM calls; provider-level billing cap enforcing the $20–30/month admin AI budget; curation can fall back to manual work | Monthly AI spend against the cap |
| Prompt injection in AI-assisted curation | Third-party resource text can contain instructions aimed at the model | Treat resource text as untrusted; AI output is only a proposal; human review of every AI-assisted curation change before publishing | Review log in `audit_log` |
| Data loss or bad edits | SurrealDB is the sole canonical store; there is no Git history of the graph | Append-only `node_revision` (snapshot, actor, timestamp, rollback) and `audit_log`; soft delete (`deleted_at`) with hard deletes blocked on referenced nodes; daily encrypted off-box backups (Cloudflare R2 or Hetzner Storage Box); regular restore drills; break-glass admin recovery | Backup success, restore drill results, revision history |
| Graph integrity | Bad edges could create cycles | Application-layer DAG cycle and self-edge rejection inside a SurrealDB transaction on every `requires` write | Rejected writes |
| Denial of service | Deep graph traversals or heavy public traffic on one Hetzner container | Maximum traversal depth ≤10; SSR/edge caching of public pages; edge rate limits | Response times, error rates, cache hit rate |
| Note XSS and session theft | Rendered Markdown could inject scripts that steal Better Auth sessions | Strict Markdown HTML sanitization; Content Security Policy with `frame-src https://www.youtube-nocookie.com` | CSP violation reports, dependency updates |
| Broken or non-compliant YouTube embeds | Videos can be removed or disable embedding | Store only `video_id` plus Klados-authored title and notes; no YouTube metadata cache; status-only oEmbed probe storing `active` / `embed_disabled` / `unavailable`; fallback “Watch on YouTube” and “Report broken video”; `Referrer-Policy: strict-origin-when-cross-origin`; player ≥200×200 px; no overlays; no paywalled playback | Link status counts, broken-video reports |
| Child safety and privacy | Learners may include minors | Tag the content, not the child; neutral client-side 18+ screen with session block on under-18 retry; no age or date of birth stored; no behavioural profiling; logged-out and under-18 browsing read-only; parent/guardian immediate termination path | Review of stored fields; termination requests |
| Copyright and grievance handling | Linked third-party videos and explanations | Original Klados explanations, visible “Klados notes, not from YouTube” label, takedown process with DMCA counter-notice, India IT Rules grievance contact (Section 17) | Takedown and grievance requests and response time |
| Low-quality or biased curation | A small curator group shapes early content | Evidence-First Standard; append-only audit log; Steward-vetted curator grants recorded in `audit_log` | Audit log review; contributor feedback |
| Funding gap | Phase 1–2 are founder-funded | Keep Phase 1 on existing Hetzner/Dokploy infrastructure with capped AI spend; Phase 3+ revenue only from non-learner B2B, partners, and grants | Monthly operating cost |

## 16.2 Contingencies

- **If AI spend approaches the cap:** pause admin AI assistance and continue manual curation. Learner experience is unaffected because learners never trigger AI.
- **If the database is lost or corrupted:** restore the latest daily encrypted off-box backup, using the tested restore procedure. If normal admin access is lost, use break-glass admin recovery.
- **If a bad edit is published:** roll the record back to an earlier `node_revision` snapshot.
- **If abuse bypasses limits:** tighten edge rate limits, temporarily disable new sign-ups, and keep public reading available.
- **If a YouTube video becomes unavailable:** mark its status, show the fallback links, and let the steward link an alternative.

## Related

- [Legal & IP](/handbook/legal-ip/)
- [Phased Roadmap](/handbook/roadmap-phases/)
- [Status dashboard](/status/)
