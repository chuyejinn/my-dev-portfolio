---
version: 1
slug: "src-app-locale-page-tsx"
primary_target: "src/app/[locale]/page.tsx"
related_targets: []
---

# Portfolio home: surface brief

## Scope and mode
This brief covers the single-page portfolio home at `src/app/[locale]/page.tsx` and every section in it. Mode: **Persuade**. The visitor decides whether to interview her, and then acts by opening the resume PDF, going to GitHub, or sending an email.

## Audience, job, proof
- **Audience:** recruiters who skim for about 60 seconds, and backend interviewers who read closely. Both are described in PRODUCT.md.
- **Proof:** HOSPIN. She owned the backend alone: data design, JWT login, booking and records, and deployment on EC2/RDS. She traced the request flow and removed a repeated user DB lookup.
- **Constraints:**
  - No playful or light tone.
  - Not flat or bland.
  - Effects must never hide the content.
  - The English locale is coming, so all copy lives in ko.json.
  - Nothing from the old look has to be kept. The user said so explicitly.

## Direction contract
- **THESIS:** The page is a Swiss International Style poster grid. Her end-to-end delivery is set as an objective, measured flow, and type and true-to-scale bars do the persuading. It refuses the category default of a dark glass hero with gradient text over a row of project cards.
- **OWN-WORLD:**
  - Neutral off-white ground #F4F4F1 with near-black ink #0E0E0E.
  - Ultramarine #2626D9 owns whole regions: the hero flow field and the closing block.
  - Vermilion #FF4A1C is reserved for measured change only.
  - Wanted Sans is the single grotesk voice, in heavy display weights with tabular numerals.
  - The 12-column grid is visible as 2px ink rules.
  - Flat surfaces only. No cards, no glass, no shadows, no radius.
- **STORY:** The visitor learns within seconds that she took one service from data model to a running AWS deployment. They believe it because every figure sits beside its source. They act by downloading the resume, and that action is offered again at the close.
- **FIRST VIEWPORT:**
  - Top bar: a ruled nav with name, section links, and a solid ink "이력서 PDF" button.
  - Left 7 columns: the name at display size (≤6rem), a one-line claim at about 2rem, a proof sentence, the resume button, and GitHub and email as text links.
  - Right 5 columns: the ultramarine field holds the HOSPIN flow as five ruled rows: 데이터 설계 → REST API 19 → JWT 인증 (0.7s→0.5s vermilion bars to scale) → 예약·진료기록 → EC2·RDS 배포. The field links to the HOSPIN case.
- **FORM:** Swiss poster grid, position 5 of 7 on my grounded list, seed:5bf98ee7f1f57db7.
  - Raises carried in from the declined challengers:
    - One oversized element per section that never shrinks (from TDR).
    - Colour is rationed by role (from Bauhaus).
    - Before/after is drawn as true-scale geometry (from the forge).
    - Uniform honest meta for each project (from minihompy).
    - A source tag beside every figure (from the bazaar).
  - Teletext's section-number nav is dropped, because the craft floor refuses decorative section numbers.
  - Signature interaction: hovering or focusing a flow row highlights it, and activating it jumps to the matching part of the HOSPIN case.
  - Motion grammar: a single authored moment, the auth bars drawing from 0.7 to 0.5 once on load. Content is visible by default, and the bars are static under reduced motion.
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved
- The F7 copy rewrite of HOSPIN's problem-solving story (problem vs. latency, plus the measurement method) waits for a draft and the user's confirmation.
- The site is light-only by scene, which covers recruiters on office laptops in daylight. Dark mode is dropped.
