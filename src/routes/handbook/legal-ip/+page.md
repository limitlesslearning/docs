---
title: 17. Legal & Intellectual Property Strategy
description: Phase 1 licence boundary, YouTube embeds, copyright, takedown and grievance contacts, age screen, privacy, erasure, and backups.
---

:::tip[Status: Drafted — Phase 1, revised for Round 2]
Revised by the Round 2 decisions approved on 2026-12-25 and the locked licence split (decision 7, Q9). This page is not legal advice; items that need counsel are marked as open questions.
:::

## 17.1 Licence Boundary

| What | Licence / status |
| --- | --- |
| Platform engine (`limitlesslearning/platform`) | AGPL-3.0 |
| SDKs | MIT |
| Handbook (`limitlesslearning/docs`), including this site’s Markdown content | CC BY-SA 4.0 |
| Documentation site code | MIT |
| Live SurrealDB graph: nodes, edges, Klados-authored content, and dynamic data | **Klados-stewarded.** Free to read for learners. **Not** open-sourced or published as a Git dataset. |
| Synthetic fixture (`platform/db/fixtures/`, 10 nodes) | Ships with the platform engine so contributors and CI can boot it locally |

The CC BY-SA 4.0 licence applies to the Handbook. It does not make the live graph an open dataset.

**Curator licence grant:** the Developer Certificate of Origin covers Git contributions only, not edits made directly in SurrealDB. Curators other than Renoy who edit the graph through `/admin` therefore agree to a brief perpetual licence grant that lets Klados use, modify, and publish their SurrealDB edits as part of the Klados-stewarded graph. Third-party material, including YouTube videos, is not relicensed by Klados. It stays under its owners’ terms and is shown only as an embed.

## 17.2 YouTube Embeds

- Playback uses **plain embeds only**, via `https://www.youtube-nocookie.com/embed/{id}`. Klados never downloads or re-hosts YouTube video or audio.
- Klados stores **only `video_id` + Klados-authored title and notes**. It does not cache YouTube metadata and runs no metadata refresh job.
- Klados does not persist titles or thumbnails from YouTube Data API v3 or oEmbed. A transient `/admin` preview that does not save YouTube’s fields is fine.
- Pages send `Referrer-Policy: strict-origin-when-cross-origin`. The player is at least 200×200 px, has no UI overlays, and playback is never paywalled.
- Dead-link checks use a status-only oEmbed probe and discard the response body, storing only `active`, `embed_disabled`, or `unavailable`.
- Klados never scrapes third-party transcripts and never computes derived scores or metrics from YouTube likes, views, or other statistics.
- Klados notes beside an embed carry the visible label **“Klados notes, not from YouTube”**.

## 17.3 Copyright: Original Explanations

Klados concept explanations are original writing that explains the concept. They are not transcripts or summaries of a video’s script. This follows the India Copyright Act §52 approach that protects original explanation rather than copying. Linked open resources keep their own licence metadata.

## 17.4 Takedown, Counter-Notice & Grievance Contact

- Anyone can report content they believe infringes copyright or is unlawful, using a published contact on the site.
- A report should identify the content, the reporter’s contact details, and the basis of the claim.
- Valid requests lead to prompt removal or unlinking of the reported item, and the action is recorded in `audit_log`.
- **DMCA counter-notice:** a person whose content or link was removed can submit a counter-notice through the same contact, and it is reviewed before any restoration.
- **India IT Rules grievance contact:** a named grievance contact is published for complaints under the Information Technology Rules, with acknowledgement and resolution within the timelines those rules require.
- Repeat infringement by a contributor can lead to loss of curator status.

## 17.5 Age, Child Safety & Privacy

- **Tag the content, not the child.** Nodes carry a Curriculum Stage (`Primary | Secondary | Undergrad | Advanced`) and an `audience_rating` (`universal` or `mature_topic`).
- **No age or date of birth is stored in Phase 1.**
- **Neutral 18+ age screen:** signup and login show a neutral client-side screen asking whether the person is 18 or older. It does not ask for a date of birth. If the answer is under 18, account creation or login is blocked for that session, including on retry.
- **Parent or guardian termination:** a parent or guardian can request immediate termination of an account belonging to a minor, through the published contact.
- **Phase 1 browsing is read-only when logged out or under 18:** no progress or notes are saved. Logged-in learners aged 18+ save `progress.status` (`not_started | in_progress | completed`) and private notes in SurrealDB.
- Anonymous browser-local progress (`localStorage`) and login merge are deferred to Phase 2+.
- Next steps are deterministic: graph prerequisites plus the chosen stage. There is **no behavioural profiling**, in line with India DPDP Act §9(3) and US COPPA.
- **Cloud accounts are limited to 18+ in Phase 1**, until verifiable parental consent (for example DigiLocker-based consent) is built in Phase 2+.
- Logged-in notes and progress are strictly private to the account owner.

## 17.6 Erasure & Data Rights

- Account holders can export their notes and progress and can delete their account.
- **Full erasure:** deleting an account removes the person’s `user` record and Better Auth personal data (such as email and session records), together with their notes and progress (GDPR Article 17 right to erasure, and equivalent DPDP rights).
- **Append-only records:** from Day 1, `node_revision` and `audit_log` store only a pseudonymous surrogate `actor_id`, with no personal data or email. Erasure removes the `user` record that links `actor_id` to the person, so the append-only tables are never modified and the remaining identifier can no longer be linked to anyone.
- **Backup retention:** encrypted backups use rolling retention of **30 days or less**, which enforces the rule that deleted personal data is purged from backups within **30 days**.
- Phase 1 logged-out visitors have no saved progress on Klados servers.

## 17.7 Patents, Publications & Trademarks

The original table of contents listed patents, academic publication, and trademarks. These remain open.

:::caution[Open questions — not settled decisions]
1. Are provisional patent claims planned, and how would they avoid blocking open-source use of the engine?
2. What academic publication plan is intended?
3. Which trademark assets need protection, and who owns them?
4. Which named contacts and response times should the takedown and grievance policy publish?
:::

## Related

- [Decision log](/decisions/)
- [Risks](/handbook/risks/)
- [Brand licence note](/brand/license/)
- [Status dashboard](/status/)
