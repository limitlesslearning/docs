---
title: 7. Learning Experience & User Flows
description: Learner journey, dashboard and graph UI, learning modes, personalization, offline/desktop, and community features.
---

:::tip[Status: Drafted]
Final Draft v1.0 — Ready for Review.
:::

## 7.0 Phase 1 Learning Experience (Round 1 and Round 2 decisions, 2026-12-25)

Phase 1 is deliberately small. Later subsections describe the longer-term experience; where they mention accounts, diagnostics, assessments, credentials, coins, or AI recommendations, those are later-phase ideas unless stated otherwise.

- **Public reading, no login required.** Every node and all content are readable logged out. There is zero content locking.
- **Logged-out and under-18 browsing is strictly read-only.** Phase 1 saves no progress and no notes for logged-out visitors or for visitors under 18.
- **Optional login, 18+ in Phase 1.** Logged-in learners aged 18+ can save progress and **strictly private** Markdown notes in SurrealDB. Progress is stored as `progress.status`, one of `not_started | in_progress | completed`. Note limits: ≤50 KB per note, ≤500 notes per user, zero file uploads, protected by Turnstile and rate limits at the Cloudflare/proxy edge. Cloud accounts are limited to adults (18+) until verifiable parental consent is built in Phase 2+ (Section 17).
- **Deferred browser-local progress.** Anonymous progress kept in the browser (`localStorage`) and merging it into an account at login are **deferred to Phase 2+**.
- **Tag the content, not the child.** Nodes carry a Curriculum Stage (`Primary | Secondary | Undergrad | Advanced`) and an `audience_rating` (`universal` or `mature_topic`). Phase 1 stores no age or date of birth. Signup and login show a neutral client-side 18+ screen (Section 17.5).
- **Deterministic next steps.** Suggested next steps come only from graph prerequisites and the Curriculum Stage the visitor chooses for the current view. There is no behavioural profiling (India DPDP Act §9(3), US COPPA).
- **Active logged-in learner:** a logged-in learner with **at least one progress or note write in the last 30 days**. This uses only the learner’s own saved records, with zero behavioural tracking ([Section 18](/handbook/impact-kpis/)).
- **No user-triggered LLM calls**, no serious exams or tests, no coins, and no 1:1 mentorship in Phase 1.


The entire user experience is built around one continuous, frictionless journey that replaces the fragmented “enroll → attend → graduate → job hunt” model of traditional education.

### Phase A – Onboarding (first 5 minutes)

- Phase 1: the visitor starts reading immediately, without an account. They may optionally choose a Curriculum Stage filter.
- Later phases may add optional accounts and diagnostics; identity checks are discussed in the [Verification RFC](/handbook/rfcs/verification/). Phase 1 uses no biometric verification.
- A later-phase diagnostic could map a learner’s current mastery across domains without requiring any prior profile.
- Personalized “Starting Graph” is displayed — a zoomed-in view of the knowledge graph showing only reachable nodes based on the diagnostic.
- No age, gender, or background questions are asked (Section 2.4.4). The system only cares about demonstrated knowledge.

### Phase B – Daily Learning Loop (core experience)

- Learner opens the interactive graph or AI-recommended path.
- Chooses a concept → sees linked content (YouTube embeds + alternatives from Section 6).
- Reads linked content, practises, and marks progress. Nothing is locked: every node stays readable regardless of progress.
- Logged-out and under-18 visitors read without saved progress. Logged-in learners aged 18+ can mark a concept `not_started`, `in_progress`, or `completed`; this is saved privately in SurrealDB.

### Phase C – Mastery & Credentialing (Phase 2+)

Assessment and credentials are not part of Phase 1; see the [RFCs](/handbook/rfcs/).

- In a later phase, upon level completion, the learner could receive a verifiable credential (W3C Verifiable Credentials 2.0 / Open Badges 3.0).
- Public profile updates automatically (Section 9).
- AI suggests next interdisciplinary steps (e.g., “You just finished Math Level 12 — Physics Level 8 and Programming Level 10 are now unlocked and recommended”).

### Phase D – Job & Opportunity Linkage

- Learner browses or is matched to live Job Profiles (Section 9.4).
- One-click “Match My Levels” button generates a shareable capability report for employers.
- Future partnered labs (Section 2.4.5) appear as optional “Hands-On Quest” nodes that can be claimed at no cost to the learner.

The entire journey is self-paced, lifelong, and never resets. A learner can pause for years and return to the exact same graph position.

:::note[From notebook discussion — diagnostic to employment]
Onboarding is intentionally non-demographic: adaptive diagnostics estimate mastery (including IRT-style approaches discussed in research notes), then interests/goals and live Job Profiles feed the AI Path Optimizer. The plan is continuous, not a static syllabus — modality and cognitive-load signals reshape *how* content is served as the learner progresses, while “Match My Levels” keeps the path anchored to hiring requirements.
:::

## 7.2 Dashboard & Graph Visualization (UI Specifications)

Frontend: Built in SvelteKit with Cytoscape.js (or D3.js fallback) for the interactive knowledge graph.

### Main dashboard layout (responsive, mobile-first, dark/light mode)

- **Left sidebar:** Domain list + quick-search bar. Vector-powered semantic search is **Phase 2+**.
- **Center:** Interactive graph canvas
  - Nodes: Color-coded by domain, sized by difficulty, filled % by learner progress.
  - Edges: Thickness represents strength; hover shows reason and required level.
  - Zoom/pan with smooth physics; “Focus Mode” collapses unrelated branches.
  - Click node → right panel opens full learning view.
- **Top bar (Phase 2+):** Streak counter, daily AI recommendation pill, notification bell (review requests, graph updates).
- **Bottom bar (mobile):** Progress heatmap calendar (**Phase 2+**) + “What’s Next” button.

### Accessibility & performance specs

- Full keyboard navigation and screen-reader support (ARIA labels on every node/edge).
- Graph rendering capped at 500 visible nodes initially; lazy loading for larger views.
- SvelteKit SSR for instant first paint. Real-time updates via SurrealDB live queries + WebSockets are **Phase 2+**.

## 7.3 Learning Modes

Three interchangeable modes let learners choose how to navigate while the same prerequisite guidance applies. No mode locks content.

### 7.3.1 Linear Mode

Step-by-step guided path (default for beginners), following the graph’s recommended prerequisite order.

### 7.3.2 Exploratory Mode

Free graph browsing. Learner can open any node. The system shows the recommended prerequisite list if they open an advanced concept early, and never blocks curiosity.

### 7.3.3 Project-Driven Mode

Reverse learning: Start with a real-world project template (e.g., “Build a simple neural net”). System auto-generates the exact prerequisite subgraph needed and guides the learner through it. Ideal for advanced or vocational learners (directly addressing 3.1.8).

All modes feed the same mastery data into the graph.

## 7.4 Next Steps & Personalization

In Phase 1, next steps are deterministic: the graph’s recommended prerequisites plus the Curriculum Stage the visitor chose. There are no user-triggered LLM calls and no behavioural profiling.

The later-phase AI Path Optimizer described below is not part of Phase 1:

- **Daily Recommendation:** “Based on your Math Level 12 and interest in AI, here is the optimal 7-day path to Machine Learning Level 1.”
- **Format Choice:** Learners can pick a presentation format (animation, lecture, code-along, text) themselves. Klados does not infer or assign “learning styles”, which are not supported by evidence, and does not profile engagement.
- **Pacing Engine:** Spaced-repetition scheduling for practice exercises; adaptive difficulty for AI exams.
- **Motivation Layer:** Gentle nudges (“You’re 3 concepts away from unlocking Robotics Engineer job profile”), streak preservation, and optional community challenges.
- **Guardrails:** Never suggests paths that violate ideology/neutrality rules or prerequisite integrity.

All recommendations are explainable — learner can click “Why this path?” to see the graph edges and AI reasoning.

## 7.5 Offline & Desktop Experience (Tauri Spec)

Phase 2 feature (desktop client using Tauri + SvelteKit):

- Offline cache of Klados-authored text, notes, and the learner’s progress only. YouTube videos are played only as `youtube-nocookie.com` embeds while online and are never downloaded or cached.
- Local assessment engine runs a subset of AI-generated questions (pre-cached).
- Progress syncs automatically when back online (conflict-free via SurrealDB timestamps).
- System tray notifications for review requests or graph updates.
- Native integrations: drag-and-drop project submission from local filesystem, GitHub Copilot-style local code sandbox for programming concepts.

This ensures learners in low-bandwidth or remote areas (Section 3.1.4) never lose momentum.

## 7.6 Community & Collaboration Features

- **Real-time Discussion:** WebSocket-powered threaded forums attached to every concept node. Verified learners only.
- **Collaborative Projects:** Multi-user project rooms where learners can co-edit code, documents, or simulations in real time (Tauri + Yjs CRDT for offline sync).
- **Peer Help System:** “Request Review” or “Ask for Explanation” buttons — matched to reviewers who have already mastered the concept.
- **Study Groups:** AI-suggested or manual groups based on current levels and time zones.

Phase 1 has no 1:1 mentorship and no platform coins. Later-phase incentive ideas are collected in the [Incentive & Economy RFC](/handbook/rfcs/incentive-economy/).

### Minute experience details

- “Mastery Celebration” confetti + shareable certificate animation on level completion.
- Hover tooltips on graph edges showing real learner success rate (“87% of users who finished this prerequisite succeeded in the next concept”).
- One-tap “Save for Later” across any content item.
- Voice-command support for navigation (future Web Speech API).
- Progress export as beautiful PDF or JSON-LD at any time.
- Dark-mode default with the Klados brand colours ([brand guide](/brand/)): Ink `#1F2A44`, with the optional accent `#3B7BE0`.

The entire learning experience is intentionally joyful, respectful, and empowering — treating every user as a capable human (Section 2.4.4) while never hiding the rigorous competency standards that make credentials meaningful.
