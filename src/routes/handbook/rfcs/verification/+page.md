---
title: 10. User Verification & Platform Integrity
description: Account integrity proposals, reputation ranking, audit history, erasure, and bot/duplicate prevention.
---

:::warning[RFC — Phase 2+ / Not in Phase 1]
This chapter is a proposal for Phase 2 or later. It is **not** part of the Phase 1 MVP, which has no serious exams or tests, no coins, and no credentials. See [Section 14](/handbook/roadmap-phases/) and the [RFC index](/handbook/rfcs/).
:::

:::tip[Status: Drafted]
Final Draft v1.0 — Ready for Review.
:::

## 10.1 Account Integrity Proposals (Phase 2+)

To limit bots, duplicates, and sock-puppet accounts, later phases may add integrity checks for accounts that take part in review or credentialing. An earlier draft required every new user to be vouched for by 3–5 trusted users who already held a minimum reviewer rank. That rule deadlocks at the start, because early users have nobody eligible to vouch for them, so it is dropped.

### Proposed approach

- Phase 1 and early later phases rely on the neutral 18+ age screen, Turnstile, and edge rate limits (Sections 12 and 17).
- Any vouching proposal must define how the first trusted users are established, so it cannot deadlock.
- Vouchers are visible only to moderators (anonymized for privacy).
- Any integrity signal is an **internal anti-abuse signal** and is never shown publicly.
- Biometric verification, including palm prints, is not used.

### Enforcement rules (SvelteKit server hooks + SurrealDB)

- Later-phase actions such as submitting projects for review may require additional integrity checks. Phase 1 has no coins.
- Integrity flags are reviewed by moderators.

This creates a growing web of human trust that scales organically while staying resistant to large-scale bot attacks.

This mechanism directly solves the duplication and gaming risks that plague open platforms and supports the “radical equality” principle (Section 2.4.4) by focusing solely on verified human participation rather than any demographic data.

## 10.2 Reputation & Reviewer Ranking Engine

Reputation is the platform’s internal currency of trust and is earned exclusively through demonstrated knowledge and helpful behaviour — never purchased or inherited.

### Ranking levels (Bronze → Silver → Gold → Diamond)

| Rank | Requirements |
| --- | --- |
| Bronze | Minimum 50 verified contributions (reviews, help posts, accurate assessments) |
| Silver | Bronze + consistent 80%+ agreement with community consensus on reviews |
| Gold | Silver + completed at least 3 advanced levels (16+) in any domain |
| Diamond | Gold + zero integrity flags for 6+ months + community-nominated moderator status |

### Engine mechanics (`reputation_record`)

Anti-abuse trust signals are **strictly internal**. Klados does not publish a learner trust score. Any reviewer standing shown publicly describes review contribution, not an anti-abuse score.

- Points awarded daily for: accurate reviews (matched to consensus), helpful forum answers, project submissions that receive high peer scores, and graph-edge improvement suggestions.
- Points deducted for: repeated mismatches with AI/human consensus, collusion patterns (Section 8.5), or reported abuse.
- Audit trail: every point change is linked to a specific action. Anti-abuse signals are visible only to the learner and to moderators, never as a public trust score.
- Reviewers must maintain their rank to continue reviewing higher-level content.

This ranking system ensures that the people who shape content quality and assessments (Section 6 & 8) are the most competent and trusted members of the community, reinforcing the autonomous, self-improving ecosystem (Section 2.3.5).

## 10.3 Tamper-Evident History & Erasure

Assessments, reviews, and credentials are designed to be tamper-evident once issued. Tamper evidence does not override privacy rights: learners can still have their personal data erased (Section 17.6).

### Implementation

1. Every critical record (`progress_record`, `assessment_attempt`, review, credential) receives a SHA-256 hash at creation.
2. Issued credentials publish their status through W3C VC 2.0 / Open Badges 3.0 Bitstring Status Lists (Active | Suspended | Revoked) — see the [Credentials RFC](/handbook/rfcs/credentials/).
3. SurrealDB stores the full readable record; the signed credential and its status list entry are the source of truth for verification. Polygon and Ceramic are not used as a source of truth.
4. Any attempt to alter a record (even by administrators) creates a new version with an explicit “edited” flag and a link to the original hash — the original remains provably unchanged.

### Learner protection

- Learners can request a full history export with all hashes at any time.
- Third-party verifiers (employers, universities) can instantly confirm a credential by checking its signature and Bitstring Status List entry.

This layer makes undisclosed changes to scores and credentials detectable. It does not prevent erasure of personal data: account deletion removes the learner’s personal data, and curator identifiers in audit records are pseudonymized (Section 17.6).

## 10.4 Bot & Duplicate Prevention Rules

The platform also runs multiple automated and community-driven defenses:

- **Rate and abuse limits:** Rate limiting and Turnstile-style challenges deter automated sign-ups. Mouse and keystroke patterns are not used.
- **IP & Network Analysis:** Rate limiting + geographic clustering flags suspicious mass-account creation.
- **AI Bot Detection:** New accounts are given a lightweight diagnostic quiz that is difficult for current LLMs/bots to game consistently.
- **Community Reporting:** Any user can flag suspicious behaviour; flags trigger automatic circle re-validation and moderator review.
- **Zero-Tolerance Policy:** Confirmed bots or duplicates result in immediate permanent ban + public transparency post (anonymized) so the community learns the detection patterns.

These rules ensure the platform remains a community of real humans, preserving the integrity of reviews, assessments, and credentials at any scale.

## 10.5 Minute Features & Technical Safeguards

- Reputation Badge on every profile and review comment (e.g., “Reviewed by Silver-Ranked Expert – Mathematics”).
- Internal trust-signal view (visible only to moderators, never public).
- Integrity Dashboard for moderators showing platform-wide anomaly heatmaps.
- Self-Audit Tool for learners: one-click “Verify My Credentials” that checks each credential against its status list.
- Emergency Freeze capability (community-governed): in case of a critical vulnerability, the platform can temporarily lock new circles while fixes are deployed — never affecting existing learners’ progress.

All verification logic is open-source and auditable in the main GitHub repo (Section 13).

Together, these mechanisms create a platform where trust is earned, verifiable, and self-reinforcing — protecting the free, equitable, and high-quality learning environment described in the vision (Section 2) while eliminating the fraud and gaming problems that plague traditional and most online education systems (Section 3.1.5).
