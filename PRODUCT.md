# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted about equally:

- **Recruiters and hiring managers** screening entry-level backend candidates. They arrive from a resume or application link and skim for a few minutes to decide whether to move forward.
- **Working developers acting as technical interviewers.** They read project details, problem-solving write-ups, and architecture evidence (ERD, API docs) closely to judge depth and prepare interview questions.

The site has to work for both readers: a fast skim and a deep read.

## Product Purpose

This is the personal portfolio of Yejin Chu (추예진), an entry-level backend developer who also connects LLMs to real service features (role label: "Backend Developer × LLM"). It exists to win interviews for backend roles. It succeeds when a reader leaves convinced that she can take a service from design to a running deployment, and has a clear reason to open the resume, the GitHub profile, or reach out.

## Positioning

The lead message is **end-to-end delivery experience**. On HOSPIN, she owned the backend alone: data model, REST APIs, JWT login with admin approval, booking and records, rule-based department recommendation, and deployment on AWS EC2/RDS. She then traced the request flow through logs and removed a user DB lookup the auth filter repeated on every request.

Three supporting threads:

- **LLM features.** On OLIVE YOU (2026.11, 3 days, 4-person team, AI Core Engineer AX course) she connected OpenAI Tool Calling to the Open-Meteo weather and air-quality APIs, built the routine decision rules (10/10 weather-condition tests matched), and designed the mobile UI.

- **Problem solving.** She traces the whole request and data flow to find root causes instead of patching symptoms.
- **Collaboration and leadership.** She spent four consecutive years on the engineering college student council, working up from 차장 to 회장.

## Operating Context

- Visitors usually come from a link on a resume, a job application, or a GitHub profile. Many will view it on a laptop during screening, and some on a phone.
- The resume PDF download is a primary action. GitHub and email are the contact routes.
- The production site is deployed on Vercel at https://my-dev-portfolio-one-omega.vercel.app.

## Capabilities and Constraints

- **Existing codebase:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui (Radix), Framer Motion, next-themes (light/dark), three.js effects (liquid-ether, ASCII text), and Embla carousel.
- **Package manager:** pnpm. Deployed on Vercel.
- **i18n:** next-intl with `[locale]` routing. `ko` (default) and `en` both ship; every new string goes into both `ko.json` and `en.json`.
- **Viewer features the owner built and wants kept:** light/dark theme toggle (dark is the first-visit default), the Blur focus mode (on by default; only the section in view stays sharp), the EN/KO switch, and the VS Code view at `/ide`.
- **Content structure:** all site copy lives in `src/i18n/messages/{ko,en}.json`.
- **Sections:** Hero, About (approach), Projects (HOSPIN, OLIVE YOU; detail opens in a dialog with an image carousel), Side Project (festival MBTI web), Experience, Skills & Education, Contact.

## Brand Commitments

- **Name:** 추예진 / Yejin Chu. **Role label:** "Backend Developer".
- **Voice:** plain, factual Korean with a polite declarative tone (~합니다). Claims are concrete and measurable, never inflated.
- **Tagline in use:** "서비스의 전체 흐름을 이해하고, 문제의 원인을 찾아 개선하는 백엔드 개발자".

## Evidence on Hand

- **HOSPIN** (2025.03–2025.11, team project, backend owner): sole backend, design to deployment; repeated auth-filter DB lookup removed. Screenshots are in `public/images/projects/hospin/` (`recommend.png`, `recommend-api.png`, `reservation.png`, `swagger.png`).
- **OLIVE YOU** (2026.11, 3 days, 4-person team): service-flow diagram and app screens in `public/images/projects/olive_you/`; repo https://github.com/chuyejinn/olive_you.
- **Festival personality-type web service** (2025.05; later refactored with Spring Boot and regression tests): she planned, built, and ran it herself, distributed it by QR code at the school festival, and drew 300+ participants. No screenshots exist yet.
- **Engineering college student council** (the school name is intentionally not shown on the site) (2022–2025, 차장 → 국장 → 부회장 → 회장): ran a 3-day freshman orientation for about 320 people and events with 15–20 clubs, and handled budgets and settlement reports.
- **Education:** ICT융합공학부, 2022.03–2026.02, graduated. The school name is intentionally omitted on the site.
- **Resume:** `public/resume/yejin-chu-resume.pdf`.
- **Absences:** there are no testimonials, no company work experience, and no traffic or user metrics beyond those stated above. Do not fabricate any of these.

## Product Principles

1. **Proof before adjectives.** Every claim is backed by a number, an artifact (screenshot, ERD, Swagger), or a concrete task.
2. **Readable at two speeds.** A skimmer gets the role, the lead project, and the deployment story within seconds. A technical reader can drill into problem → cause → fix detail.
3. **Show the whole flow.** Present work from design through deployment, not isolated features. This mirrors how she works.
4. **Honest scope.** Team context and her exact share of team projects are labeled as such.
5. **Bilingual.** Korean and English stay in step.

## Accessibility & Inclusion

No product-specific requirement has been established. Follow WCAG 2.2 AA as the baseline. Heavy WebGL effects must not block reading content and should respect `prefers-reduced-motion`.
