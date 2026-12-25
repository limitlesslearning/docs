---
title: 17. Legal & Intellectual Property Strategy
description: Phase 1 licences, YouTube API compliance, copyright, takedown, child safety, privacy, and erasure.
---

:::tip[Status: Drafted — Phase 1]
Concise Phase 1 draft based on the Round 1 decisions approved by Renoy on 2026-12-25 and the locked licence split (decision 7, Q9). This page is not legal advice; items that need counsel are marked as open questions.
:::

## 17.1 Licence Separation

The locked licence split keeps code and content separate:

| What | Licence |
| --- | --- |
| Platform server | AGPL-3.0 |
| SDKs | MIT |
| Content (graph text, Klados explanations, Handbook content) | CC BY-SA 4.0 |
| Documentation site code | MIT |

Third-party material, including YouTube videos, is not relicensed by Klados. It stays under its owners’ terms and is shown only as an embed.

## 17.2 YouTube API Compliance

- Playback uses **embeds only**, loaded from `youtube-nocookie.com`. Klados never downloads or re-hosts YouTube video or audio.
- Stored YouTube metadata is refreshed every **25 days** (`yt_synced_at`), within the 30-day policy.
- Klados never scrapes third-party transcripts.
- Klados never computes derived scores or metrics from YouTube likes, views, or other statistics.
- Klados notes beside an embed carry the visible label **“Klados notes, not from YouTube”**.

## 17.3 Copyright: Original Explanations

Klados concept explanations are original writing that explains the concept. They are not transcripts or summaries of a video’s script. This follows the India Copyright Act §52 approach that protects original explanation rather than copying. Linked open resources keep their own licence metadata.

## 17.4 Takedown Policy

- Anyone can report content they believe infringes copyright or is unlawful, using a published contact on the site.
- A report should identify the content, the reporter’s contact details, and the basis of the claim.
- Valid requests lead to prompt removal or unlinking of the reported item, and the action is recorded in the public audit log.
- Repeat infringement by a contributor can lead to loss of curator status.
- The notice format follows DMCA-style takedown practice and applicable Indian law.

## 17.5 Age, Child Safety & Privacy

- **Tag the content, not the child.** Nodes carry a Curriculum Stage (`Primary | Secondary | Undergrad | Advanced`) and an `audience_rating` (`universal` or `mature_topic`).
- **No age or date of birth is stored in Phase 1.** Anonymous visitors keep a stage filter in browser `localStorage`.
- Next steps are deterministic: graph prerequisites plus the chosen stage. There is **no behavioural profiling**, in line with India DPDP Act §9(3) and US COPPA.
- **Cloud accounts are limited to 18+ in Phase 1**, until verifiable parental consent (for example DigiLocker-based consent) is built in Phase 2+.
- Logged-in notes and progress are strictly private to the account owner.

## 17.6 Erasure & Data Rights

- Logged-out data lives only in the visitor’s browser and can be cleared there or exported as JSON.
- Account holders can export their notes and progress and can delete their account. Deletion removes their notes and progress (GDPR Article 17 right to erasure, and equivalent DPDP rights).
- Public audit log entries describe graph changes by curators, not learners’ private notes.

## 17.7 Patents, Publications & Trademarks

The original table of contents listed patents, academic publication, and trademarks. These remain open.

:::caution[Open questions — not settled decisions]
1. Are provisional patent claims planned, and how would they avoid blocking open-source use?
2. What academic publication plan is intended?
3. Which trademark assets need protection, and who owns them?
4. Which contact and response times should the takedown policy publish?
:::

## Related

- [Decision log](/decisions/)
- [Risks](/handbook/risks/)
- [Brand licence note](/brand/license/)
- [Status dashboard](/status/)
