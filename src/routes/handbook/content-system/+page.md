---
title: 6. Content System (Phase 1: External Only)
description: Steward curation pipeline, plain YouTube embeds, single resource model, dead-link monitoring, review, and multilingual access.
---

:::tip[Status: Drafted — revised for Round 2]
Revised by the Round 2 decisions approved on 2026-12-25. YouTube is embedded plainly; Klados stores no YouTube metadata cache.
:::

## 6.1 Content Discovery & Curation Pipeline

The content system is deliberately external-first in Phase 1. We do not create or host original video or audio. The founding steward links the best existing free resources already available on the open internet (primarily YouTube, public MOOCs, arXiv, GitHub repositories with tutorials, and open-licensed PDFs) and writes original Klados explanations.

This approach solves two problems simultaneously:

1. Instant depth across thousands of subjects without years of content creation (addressing 3.1.8).
2. Keeps the platform 100% free and scalable while the knowledge graph (Section 5) grows.

### Pipeline flow (Phase 1: Founding Steward Mode)

1. The founding steward discovers candidate resources, manually or with admin-run AI assistance. Learners never trigger LLM calls in Phase 1, and admin AI curation is hard-capped at $20–30/month by a provider-level billing cap.
2. Candidates are checked for relevance to existing graph nodes.
3. For YouTube, **only the `video_id`** is stored, together with a Klados-authored title and Klados notes. Never the video file, and never YouTube’s own title, thumbnail, or other metadata.
4. The steward reviews each candidate against the Evidence-First Standard (see 6.3). Every AI-assisted proposal gets human review before publishing.
5. Approved resources are linked to concept nodes through the `resource` table in SurrealDB, linked to concepts by the `content_link` relation, using the role-gated `/admin` Steward UI. Every change is recorded in the append-only `audit_log`.

Community review at scale belongs to Phase 2 (Community Curation); see 6.4.

## 6.2 YouTube & Open Content Strategy

### Primary sources (priority order)

1. **YouTube** (90%+ of initial content) — channels such as 3Blue1Brown, MIT OCW, freeCodeCamp, Numberphile, Veritasium, Indian JEE/NEET educators, European university lectures, etc.
2. **Public MOOC platforms** (Coursera audit videos, edX, Khan Academy where embeddable).
3. **Open-licensed repositories** (GitHub READMEs with code walkthroughs, arXiv explainers, Creative Commons PDFs).

Regional creators are explicitly prioritized to reduce cultural/linguistic bias (Section 2.4.2).

### Playback rule: plain YouTube embeds only

- YouTube videos are shown **only as embeds**, using `https://www.youtube-nocookie.com/embed/{id}` (privacy-enhanced mode). Klados never downloads, copies, re-hosts, or caches YouTube video or audio files.
- Pages send **`Referrer-Policy: strict-origin-when-cross-origin`**, which prevents embedded-player Error 153.
- The player viewport is at least **200×200 px**.
- **No UI overlays** are placed on the player.
- Playback is **never paywalled**.
- Any future offline bundle contains only Klados-authored text, notes, and the learner’s own progress.

### What is stored

- Store **only `video_id` + Klados-authored title and notes**.
- Klados does **not** cache YouTube metadata, so there is no metadata refresh job.
- Klados does **not** persist titles or thumbnails from YouTube Data API v3 or from oEmbed. A transient preview in `/admin`, shown without saving YouTube’s fields, is fine.
- **No transcript scraping:** Klados never scrapes or stores third-party transcripts or captions.
- **No derived metrics:** Klados never computes scores, rankings, or derived metrics from YouTube likes, views, or other statistics.
- **Attribution:** Klados notes shown beside an embed carry a visible label: **“Klados notes, not from YouTube”**.
- **Original explanations:** concept explanations are original Klados writing that explains the concept, not summaries of a video’s script, consistent with the India Copyright Act §52 approach to original explanation (Section 17).

### Dead-link monitoring

- A periodic **status-only probe** requests `https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v={id}` and **discards the JSON body**.
- The probe keeps the URL form `https://www.youtube.com/watch?v={id}` and maps the HTTP status:

| oEmbed HTTP status | Stored `link_status` |
| --- | --- |
| `200` | `active` |
| `401` | `embed_disabled` |
| `400`, `403`, `404` | `unavailable` |
| `429`, `5xx` | No change; retry later, with a request timeout |

- A curator can also mark a replaced resource `deprecated`. The stored values are therefore `active`, `embed_disabled`, `unavailable`, and `deprecated`.
- When a video cannot play, the client shows a fallback with **“Watch on YouTube”** and **“Report broken video”**.

### Storage rule: one resource model

Resources are stored only in the `resource` table. `content_link` is only the relation table that links a `concept` to a `resource`. Concepts do not embed learning materials (Section 5.2).

```surrealql
DEFINE TABLE resource SCHEMAFULL;
DEFINE FIELD type ON resource TYPE string; // "youtube", "pdf", "github"
DEFINE FIELD video_id ON resource TYPE option<string>; // YouTube video id only
DEFINE FIELD external_url ON resource TYPE option<string>; // non-YouTube resources
DEFINE FIELD klados_title ON resource TYPE string; // Klados-authored title
DEFINE FIELD klados_notes ON resource TYPE string; // original Klados notes, never a scraped transcript
DEFINE FIELD link_status ON resource TYPE string
    ASSERT $value IN ['active', 'embed_disabled', 'unavailable', 'deprecated'] DEFAULT 'active';
DEFINE FIELD language ON resource TYPE option<string>; // BCP-47 tag recorded by the curator
DEFINE FIELD license ON resource TYPE option<string>;

DEFINE TABLE content_link SCHEMAFULL TYPE RELATION IN concept OUT resource;
```

Full videos remain on their original platforms. This respects copyright and platform terms and avoids legal risk.

## 6.3 AI-Assisted Review & Quality Gate

In Phase 1 the founding steward reviews every candidate before it is published. AI may assist the steward, but only within the admin curation budget; learners never trigger LLM calls.

### Admin-assisted AI review (optional, budget-capped)

1. Accuracy & completeness scoring (0–1.0) against the target concept node.
2. Ideology & bias check against the Evidence-First Standard (Section 2.4.2).
3. Clarity and pacing.
4. Prerequisite alignment suggestion (auto-proposes `requires` edges).
5. Freshness & duplication check.

- AI output is a proposal only. Nothing is auto-published in Phase 1; the founding steward approves or rejects each item.
- Resource text and AI inputs are treated as untrusted, so instructions embedded in third-party content cannot drive changes (prompt-injection defence). A human reviews every AI-assisted proposal.

The AI prompt library is described in [Appendix 20.2](/handbook/appendices/). Example core prompt snippet:

> “You are a neutral, evidence-based educator. Score the following resource for accuracy, clarity, and ideological neutrality on the topic ‘[concept name]’. Flag any unsubstantiated claims, cultural bias, or outdated information. Suggest exact prerequisite mappings to other concepts.”

## 6.4 Human Review (Phase 1 steward, Phase 2+ community)

Human oversight is mandatory for final quality and trust. In Phase 1 that human is the founding steward, working through the `/admin` Steward UI with an append-only audit log. The steward may grant curator rights to contributors after vetting them; each **Steward-vetted curator grant** is recorded in `audit_log` (Section 14).

The ranked community reviewer pipeline below is a Phase 2+ design and is not part of Phase 1.

### Reviewer eligibility (Phase 2+ proposal)

- Must have completed the relevant domain at least 3 tiers above the content being reviewed.
- Reviewers themselves are periodically re-reviewed by higher-ranked peers.

### Review workflow (Phase 2+ proposal)

1. Independent reviewers per content item, with the number kept small enough to be sustainable.
2. Each reviewer scores accuracy, clarity, ideology, and suggests edge improvements.
3. Consensus threshold = 80% agreement.
4. Disagreements escalate to subject moderators ([Governance RFC](/handbook/rfcs/governance/)).
5. Approved content is published; rejected content is archived with reason.

### Reviewer ranking engine

- Points earned for accurate reviews that match final community consensus.
- Deductions for repeated mismatches or bias flags.
- If shown at all in later phases, reviewer standing is governed by the [Verification RFC](/handbook/rfcs/verification/); anti-abuse trust signals stay strictly internal.

## 6.5 Content Update & Freshness

The graph is living (Section 5.6).

1. The dead-link status probe (6.2) flags videos that are `embed_disabled` or `unavailable`.
2. The steward, or admin-run discovery within the AI spend cap, can look for newer resources.
3. If a better resource is approved, the old link is marked “deprecated” and the new one is added with a note for learners.
4. Learners see “Updated …” badges and can switch to newer material instantly.

This ensures the platform never suffers from the “slow adaptation” problem (Section 3.1.6).

## 6.6 Multilingual & Accessibility Layer

- Curators record the language of each resource as a BCP-47 tag when adding it; Klados does not store YouTube metadata to detect it.
- Priority tagging for non-English creators (Malayalam, Hindi, Tamil, Spanish, Arabic, etc.).
- Future integration (Phase 2+) with open-source dubbing/subtitling models (e.g., Coqui TTS or Whisper-based).
- Accessibility: rely on the captions provided by the embedded player, and provide screen-reader-friendly descriptions and alternative text for Klados content.
- Logged-in learners can store a language preference in their private account settings.

## 6.7 Minute Features (Complete List)

These are the small but powerful details that make the learner experience delightful and effective:

- Original Klados concept explanations and key-concept bullet points, written or edited by curators and labelled “Klados notes, not from YouTube” beside embeds.
- Alternative content carousel — shows 2–3 different presentations (animation vs. lecture vs. code-along) for the same concept.
- Embedded interactive simulations — where possible, link to free tools (GeoGebra, Desmos, PhET, Python sandboxes via WebAssembly).
- Spaced-repetition practice sets (later phase).
- Community notes — later-phase idea for moderated public clarifications under a resource link.
- Future offline bundle (later phase) — Klados-authored text, notes, and progress only. YouTube videos are never downloaded.
- Version history viewer — curators can see earlier revisions from `node_revision`.

All features are designed to be lightweight, embed-first, and 100% free for learners while feeding directly into the knowledge graph.
