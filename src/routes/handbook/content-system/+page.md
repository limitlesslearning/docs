---
title: 6. Content System (Phase 1: External Only)
description: Discovery pipeline, YouTube strategy, AI quality gate, human review, freshness, multilingual access, and minute features.
---

:::tip[Status: Drafted]
Final Draft v1.0 — Ready for Review (from the Klados Handbook source, originally titled Platform Bible).
:::

## 6.1 Content Discovery & Ingestion Pipeline

The content system is deliberately external-first in Phase 1. We do not create or host original video/audio/text from scratch. Instead, we intelligently discover, ingest, and map the best existing free, high-quality resources already available on the open internet (primarily YouTube, public MOOCs, arXiv, GitHub repos with tutorials, and open-licensed PDFs).

This approach solves two problems simultaneously:

1. Instant depth across thousands of subjects without years of content creation (addressing 3.1.8).
2. Keeps the platform 100% free and scalable while the knowledge graph (Section 5) grows.

### Pipeline flow (Phase 1: Founding Steward Mode)

1. The founding steward discovers candidate resources, manually or with admin-run AI assistance. Learners never trigger LLM calls in Phase 1, and admin AI curation is hard-capped at $20–30/month.
2. Candidates are checked for relevance to existing graph nodes.
3. **Metadata only** is stored — never the full video file (to respect copyrights and storage costs).
4. The steward reviews each candidate against the Evidence-First Standard (see 6.3).
5. Approved content is linked to the appropriate concept node(s), and every change is recorded in the public audit log.
6. The public graph is also kept as Git-backed YAML/JSON/Markdown, so the curated content survives independently of the database (Section 12).

Community review at scale belongs to Phase 2 (Community Curation); see 6.4.

## 6.2 YouTube & Open-Source Content Strategy

### Primary sources (priority order)

1. **YouTube** (90%+ of initial content) — channels such as 3Blue1Brown, MIT OCW, freeCodeCamp, Numberphile, Veritasium, Indian JEE/NEET educators, European university lectures, etc.
2. **Public MOOC platforms** (Coursera audit videos, edX, Khan Academy where embeddable).
3. **Open-licensed repositories** (GitHub READMEs with code walkthroughs, arXiv explainers, Creative Commons PDFs).

Regional creators are explicitly prioritized to reduce cultural/linguistic bias (Section 2.4.2).

### Playback rule: YouTube embeds only

YouTube videos are shown **only as embeds**, loaded from **`youtube-nocookie.com`** (privacy-enhanced mode). Klados never downloads, copies, re-hosts, or caches YouTube video or audio files. Any future offline bundle contains only Klados-owned CC BY-SA text, notes, and the learner’s own progress.

### YouTube API compliance rules

- **Metadata refresh:** a scheduled job refreshes stored YouTube metadata every **25 days** and records the time in `yt_synced_at`, keeping stored metadata within YouTube’s 30-day storage policy. Metadata older than the policy window is refreshed or deleted.
- **No transcript scraping:** Klados never scrapes or stores third-party transcripts or captions.
- **No derived metrics:** Klados never computes scores, rankings, or derived metrics from YouTube likes, views, or other statistics.
- **Attribution:** Klados notes shown beside an embed carry a visible label: **“Klados notes, not from YouTube”**.
- **Original explanations:** concept explanations are original Klados writing that explains the concept, not summaries of a video’s script, consistent with the India Copyright Act §52 approach to original explanation (Section 17).

### Storage rule

Only metadata is saved in SurrealDB:

```surrealql
DEFINE TABLE content_link SCHEMAFULL;
DEFINE FIELD concept ON content_link TYPE record(concept);
DEFINE FIELD type ON content_link TYPE string; // "youtube", "pdf", "github"
DEFINE FIELD external_id ON content_link TYPE string; // video_id or URL
DEFINE FIELD title ON content_link TYPE string;
DEFINE FIELD klados_notes ON content_link TYPE string; // original Klados notes, never a scraped transcript
DEFINE FIELD yt_synced_at ON content_link TYPE option<datetime>; // last YouTube metadata refresh
DEFINE FIELD duration ON content_link TYPE number;
DEFINE FIELD license ON content_link TYPE string;
```

Full videos remain on their original platforms (YouTube playback uses `youtube-nocookie.com` embeds only). This respects copyright and platform terms and avoids legal risk.

Internal content uploading (by verified creators) is disabled until Phase 3, when the creator compensation flywheel is live.

## 6.3 AI-First Review & Quality Gate

In Phase 1 the founding steward reviews every candidate before it is published. AI may assist the steward, but only within the admin curation budget; learners never trigger LLM calls.

### Admin-assisted AI review (optional, budget-capped)

1. Accuracy & completeness scoring (0–1.0) against the target concept node.
2. Ideology & bias check against the Evidence-First Standard (Section 2.4.2).
3. Clarity and pacing.
4. Prerequisite alignment suggestion (auto-proposes `requires` edges).
5. Freshness & duplication check.

- AI output is a proposal only. Nothing is auto-published in Phase 1; the founding steward approves or rejects each item.

Full AI Prompt Library is stored in Appendix 20.2 (version-controlled). Example core prompt snippet:

> “You are a neutral, evidence-based educator. Score the following video for accuracy, clarity, and ideological neutrality on the topic ‘[concept name] Level [X]’. Flag any unsubstantiated claims, cultural bias, or outdated information. Suggest exact prerequisite mappings to other concepts.”

## 6.4 Human Review (Phase 1 steward, Phase 2+ community)

Human oversight is mandatory for final quality and trust. In Phase 1 that human is the founding steward, working in the open through the public audit log. Contributors can propose content through pull requests against the Git-backed graph; under the transparent curator rubric, for example, 3 merged content pull requests make a contributor a trusted curator (Section 14).

The ranked community reviewer pipeline below is a Phase 2+ design and is not part of Phase 1.

### Reviewer eligibility (enforced in backend)

- Must have completed the relevant domain at least 3 levels above the content being reviewed.
- Must hold “Reviewer Rank” ≥ Bronze (earned through past accurate reviews + security-circle trust).
- Reviewers themselves are periodically re-reviewed by higher-ranked peers and AI.

### Review workflow

1. Minimum 3 independent reviewers per content item (5+ for advanced levels).
2. Each reviewer scores accuracy, clarity, ideology, and suggests edge improvements.
3. Consensus threshold = 80% agreement.
4. Disagreements escalate to subject moderators (Section 15).
5. Approved content is published; rejected content is archived with reason (transparent for community learning).

### Reviewer ranking engine

- Points earned for accurate reviews that match final community consensus.
- Deductions for repeated mismatches or bias flags.
- If shown at all in later phases, reviewer standing is governed by the [Verification RFC](/handbook/rfcs/verification/); anti-abuse trust signals stay strictly internal.

## 6.5 Content Update & Freshness Engine

The graph is living (Section 5.6).

1. A scheduled metadata refresh runs every 25 days (`yt_synced_at`) to stay within YouTube’s 30-day policy. Admin-run discovery, within the AI spend cap, can look for newer resources.
2. New/better videos trigger an AI comparison against existing linked content.
3. If superior (higher AI score + reviewer approval), the old link is marked “deprecated” and the new one is added with a migration note for learners.
4. Learners see “Updated …” badges and can switch to newer material instantly.

This ensures the platform never suffers from the “slow adaptation” problem (Section 3.1.6).

## 6.6 Multilingual & Accessibility Layer

- Auto-detection of video language via YouTube API.
- Priority tagging for non-English creators (Hindi, Tamil, Spanish, Arabic, etc.).
- Future integration (Phase 2+) with open-source dubbing/subtitling models (e.g., Coqui TTS or Whisper-based).
- Accessibility metadata: closed captions, high-contrast diagrams, screen-reader-friendly descriptions, and alternative text for every linked resource.
- Learner preference stored in profile (auto-suggests dubbed or subtitled versions).

## 6.7 Minute Features (Complete List)

These are the small but powerful details that make the learner experience delightful and effective:

- Original Klados concept explanations and key-concept bullet points, written or edited by curators and labelled “Klados notes, not from YouTube” beside embeds.
- Alternative content carousel — shows 2–3 different presentations (animation vs. lecture vs. code-along) for the same concept.
- Embedded interactive simulations — where possible, link to free tools (GeoGebra, Desmos, PhET, Python sandboxes via WebAssembly).
- Spaced-repetition practice sets auto-generated from video timestamps.
- Progress bar per content item showing “% of learners who mastered this after watching”.
- Community notes — any verified learner can add public, moderated clarifications directly under a video link.
- Future offline bundle (later phase) — Klados-owned CC BY-SA text, notes, and progress only. YouTube videos are never downloaded.
- Version history viewer — learner can see exactly which content was used when they completed a level.

All features are designed to be lightweight, embed-first, and 100% free for learners while feeding directly into the knowledge graph and assessment system.
