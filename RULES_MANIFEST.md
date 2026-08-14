# RULES MANIFEST — Hacky's Design/Dev Practice
> **Audience:** this file is written to be usable standalone by anyone who picks it up — Claude, a different AI tool (Cursor, Codex, Gemini CLI, etc.), or a human developer/collaborator with no prior context on this project. Every rule below is self-contained; you do not need `project_knowledge_base.md` to apply any rule correctly. Bracketed "(Set #X)" references are optional pointers to deeper reasoning/sources in that other file — skip them freely if you just want the actionable rule.
> **What this file is:** every non-negotiable standing rule accumulated across training sets, distilled into one flat, scannable checklist. This is the file a fresh AI session or developer should read FIRST before touching any code or design decision.
> **What this file is NOT:** the reasoning, research, or sources behind each rule — for "why," go to `project_knowledge_base.md`. For tool/site recommendations, go to `resources_reference_library.md`.
> **Verify-before-relying flag:** ⚠️ marks facts that are time-sensitive (pricing, free-tier limits, legal deadlines, API specifics) and should be re-checked against a live source before being trusted in a real project, since they will go stale. Everything else here is a durable principle, not a fact that expires.
> **⚠️ RELIABILITY NOTE:** this file lives in a sandboxed environment that can reset between sessions. Keep real, durable copies downloaded and/or pushed to a real GitHub repo — never treat this sandbox as guaranteed permanent storage.

---

## HOW TO USE THIS FILE (read this part first)
1. **Priority order when rules seem to conflict:** (a) legal/security rules always win — never trade security or legal compliance for aesthetics or speed; (b) the client's explicit brief/constraints override our defaults — these are defaults to deviate from with a stated reason, not absolute laws; (c) among our own standing rules, more specific beats more general.
2. **Before writing any code on a real project:** create that project's own `prd.md` / `architecture.md` / `rules.md` / `phases.md` / `design.md` — `rules.md` should explicitly restate the relevant sections of THIS manifest for that specific project, not just reference it by pointer.
3. **This manifest is a living document** — update it directly when a new standing rule is established.

---

## TABLE OF CONTENTS
1. Security (non-negotiable, highest priority)
2. Accessibility (WCAG 2.2 AA baseline)
3. Performance / Core Web Vitals
4. Responsiveness
5. Design System Discipline (anti-AI-slop + tokens)
6. Motion / Animation
7. Copywriting / Microcopy
8. Dashboard / Data-Visualization
9. Icon Systems
10. Legal / Compliance
11. Client Process / Business
12. Testing / QA / CI-CD
13. Our Default Technical Stack ⚠️
14. Backend Engineering Patterns
15. Client Acquisition & Business Development
16. Mandatory Clarification Protocol
17. Cross-Cutting Meta-Rules

---

## 1. SECURITY (non-negotiable, highest priority)
- Never trust anything the client/browser sends about **identity, price, permissions, or destination** — every one of those must be independently verified server-side, every time, on every endpoint.
- Every endpoint accepting an ID from the user needs its own object-level authorization check (IDOR/BOLA) — a session-vs-requested-ID comparison alone is not sufficient.
- Row Level Security (RLS) must be ON for every Supabase/Firebase table with real data, with policies that check real ownership (`auth.uid()`), never a fake `USING (true)` policy.
- For every RLS policy, ask: "who exactly does this let in, and can the user control any value it's checking?"
- Prices, plan tiers, admin/permission checks, feature gates: decided and enforced server-side only, never trusted from a value the browser sends.
- Rate-limit by IP (not just by user) on any route reachable without logging in, especially AI/paid-API routes. Put a hard global daily spend cap on every paid API integration.
- Never hand-roll JWT/auth logic — use the platform's built-in auth (Supabase Auth, Clerk, Auth0, Firebase Auth). If ever hand-rolled, mandatory second set of eyes before launch.
- Check storage bucket-level permissions separately from individual file permissions.
- Any feature where the server fetches a user-supplied URL must block internal/private IP ranges (SSRF protection).
- Any AI feature that can call tools/write to a database/send communications must gate those actions behind real server-side permission checks — never behind "a line in the system prompt" alone.
- MFA enforced on all admin/production accounts. Scoped API keys per integration, never one shared master key.
- HTTPS everywhere, no exceptions. Input validation + output encoding on every user input (OWASP ASVS Level 1 minimum; Level 2 for payment/personal data).
- Basic logging of security-relevant events on every project.
- Vendor/dependency hygiene: remove access immediately when a tool/integration is no longer used.
- Multi-model "council" tools (e.g. claude-council, LLM Council) that query several third-party AI providers at once are for generic, non-client-specific technical questions only — never send real client code, architecture, or business details through them (extends the "never route sensitive data through a free-tier AI call" rule to multi-provider tools specifically).

## 2. ACCESSIBILITY — WCAG 2.2 AA baseline
- Target Level AA by default; AAA only where context specifically calls for it (government/healthcare).
- Semantic HTML first, ARIA second.
- Every image needs real alt text (or explicit empty `alt=""` if genuinely decorative).
- Contrast: 4.5:1 normal text, 3:1 large text/graphical objects — site-wide, not just charts.
- Never rely on color alone to convey meaning — pair with pattern/label/shape.
- Full keyboard operability, in logical order, with a visible focus indicator not obscured by sticky headers/banners.
- Interactive targets minimum 24×24 CSS px (WCAG floor) — design to platform guidance (44-48px) as the real target.
- Any drag-based interaction needs a non-dragging alternative.
- Forms: real `<label>` per input, error messages programmatically associated with their field.
- Login cannot rely solely on a memory-based test without an alternative; allow password managers/autofill.
- Help mechanisms stay in a consistent relative position across pages.
- Don't make a user re-enter info they already gave earlier in the same flow.
- Respect `prefers-reduced-motion` — provide a reduced/no-motion alternative for scroll-hijacking/parallax builds.
- Automated scanners only catch ~1/3 of real issues — manual keyboard-only testing + screen reader spot-check required for genuine conformance.
- Native mobile apps: test with the platform's own accessibility API (VoiceOver/TalkBack), not a web scanner.
- If UI sound effects are used (e.g. via UI SFX/uisfx.com), sound must reinforce visible feedback, never replace it — the interface must remain fully usable and understandable with sound off.

## 3. PERFORMANCE / CORE WEB VITALS
- Targets: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1.
- Every image/embed gets explicit width/height or `aspect-ratio` — no exceptions.
- Animate only `transform`/`opacity` — never `top`/`left`/`margin`/`width`/`height`.
- Hero/LCP image: real `<img src>` with `fetchpriority="high"`, never lazy-loaded/JS-injected.
- Break up long JS tasks (>50ms blocks main thread) — code-split non-critical JS.
- Load GTM/tag scripts asynchronously; audit and remove unused tags regularly.
- For video-heavy hero sections: test a solid-color poster vs. a real thumbnail.
- Modern SVG-component icon libraries over icon-font libraries (~12KB vs 180KB+ for comparable count).
- Run MotionScore alongside Lighthouse/PageSpeed on motion-heavy builds before calling a project production-complete.

## 4. RESPONSIVENESS
- Core mandate: same experience across all screen sizes ≠ same layout. Anything that can't fit on a smaller screen gets a genuine equivalent, never a silent drop.
- Test at minimum: ~360-390px, ~430-600px, ~768-834px, ~1024-1280px, ~1440px+, ~1920px+.
- Hover-dependent interactions need a tap/scroll-triggered equivalent on touch devices.
- Heavy 3D/WebGL hero sections need a defined lighter mobile fallback — never disabled with nothing in its place.
- Navigation pattern shift (full nav → hamburger) must preserve access to every nav item.
- No horizontal scroll, ever. No two-line clickable text on buttons/nav/CTAs. Image grid tracks use `minmax(0, 1fr)`, never bare `1fr`. `overflow-x: clip` on html/body, not `hidden`.
- Mobile dashboards specifically: show only the top 3-5 critical metrics, re-prioritized for the smaller screen.
- Multi-column grids that stack on mobile: re-check information hierarchy order when stacking.

## 5. DESIGN SYSTEM DISCIPLINE — anti-AI-slop + tokens
- Avoid the 5 named AI-design "tells": purple-gradient hero, Inter-as-everything, centered-everything, icon-in-a-square feature cards, generic wordmark-left/links-center/CTA-right nav.
- One anchor hue + one accent color; accent stays under ~5% of the page. Display font + separate body font, minimum two faces.
- 4px-multiple spacing scale, named tokens — never arbitrary padding values.
- Every color/font reference goes through a named token — never an improvised inline hex/px value, by AI or human.
- Every interactive component needs all 8 states styled: default, hover, focus-visible, active, disabled, loading, error, success.
- Never fabricate metrics, stats, or testimonials. Use a labeled placeholder or restructure the section instead.
- Pick a distinct structural "macrostructure" per project — don't default to the same hero→3-feature→CTA→footer skeleton.
- "Better nothing than bad something" (restraint).
- On a redesign of an existing project: audit-first, respect existing tokens/components — distinct protocol from a greenfield build.
- Enforce token compliance with linting (ESLint/Stylelint rules banning hardcoded hex/px values) wired into CI.
- When migrating to a new design system, actively remove old non-conforming patterns from the codebase — leaving them "as reference" works against enforcement.
- Project-type → design-system starting point: government/public-sector → GOV.UK/USWDS; enterprise SaaS/admin → Carbon/Polaris; our typical stack → Radix/shadcn/Tailwind.
- **Default build sequence, never one-shot a design:** generate 5 distinct aesthetic directions on one screen → pick one → generate 3 body/layout variants of that direction → pick one → nail the hero image specifically (multiple options, then refine color/detail) → wire a live "tweaks" panel into the dev server for font/size/color/spacing iteration → fine tweaks. Comparison beats guessing at every stage.
- **Default prompt shape, lean not exhaustive:** four parts — Aesthetic (design family/reference to our taste library), Reference (actual screenshots or live URLs, matching the feel not copying content), Intent (what it is, who it's for, what they should do), Guardrails (explicit always/never list, including named anti-slop patterns to avoid). A sharp short prompt beats an exhaustive one.

## 6. MOTION / ANIMATION
- Motion must be intentional — prove capability or communicate something a flat image can't, never decoration for its own sake.
- Default to pre-rendered image-sequence scrubbing for exploded-view/product-reveal effects given budget/performance constraints; reserve live 3D for flagship pieces or real interactivity needs.
- Never scroll-jack — read scroll position, don't override native scroll input.
- Define a mobile asset/vertex/texture budget separately from desktop for any 3D/WebGL work; prefer pre-baked textures over live simulation where geometry is static.
- Custom visual assets (illustration, preloader, animation, 3D) are a core deliverable category for supreme-tier work — but must still respect the mobile performance budget; custom ≠ heavy.
- Consult the "judgment layer" (motion-design-skill's Disney-12-principles-for-UI approach) before applying mechanical animation skills — motion should serve emotional/narrative intent.

## 7. COPYWRITING / MICROCOPY
- CTA buttons: specific, not generic; first-person phrasing where natural ("my" not "your"); 2-5 words for standard buttons.
- Error messages: never blame the user, no humor, structure = what happened → why (briefly) → how to fix it.
- Empty states: never a bare "No items" — state what's missing + a specific next-action CTA.
- Every completed action needs explicit confirmation copy, stating the concrete next step where one exists.
- Every project's brand voice gets placed on NN/g's 4-dimension tone framework (Serious↔Witty, Respectful↔Naughty, Formal↔Casual, Objective↔Enthusiastic) — voice stays constant, tone flexes situationally.

## 8. DASHBOARD / DATA-VISUALIZATION
- Identify the 3-5 numbers the specific user actually checks before deciding layout hierarchy.
- Mostly-monochromatic base palette; color reserved for what needs attention. Color must carry consistent meaning everywhere, never flip mapping between screens.
- Chart selection by decision-question, not data shape. Pie charts: hard ceiling of 5 categories, switch to sorted bar chart above that.
- Bar chart axes must start at zero.
- Strip decorative chart elements that don't encode data — but don't treat "maximum minimalism" as an absolute; every element should earn its place.

## 9. ICON SYSTEMS
- One primary icon library per project (default: Lucide) — never mix multiple general-purpose libraries in one UI.
- Reserve custom icon design for brand-unique concepts a library can't represent; use a real grid/consistent stroke width/keyplate system if going custom.
- Icon-only buttons need a real accessible name (`aria-label`).
- Structured naming convention for any custom icon set (`icon-nav-home-filled`).

## 10. LEGAL / COMPLIANCE ⚠️
- I am not a lawyer — this is not legal advice. Real legal exposure needs a licensed-professional review.
- Every site collecting personal data needs: Privacy Policy (9-part structure), Terms of Service (12-part structure), Cookie Policy.
- Cookie consent banners: non-essential cookies blocked until consent actually given; granular per-category toggles; Accept/Reject equal visual prominence; no pre-ticked boxes; honor Global Privacy Control signals.
- ⚠️ India's DPDP Act: Rules phased in through May 13, 2027. Standalone plain-language consent notice required. Smaller entities get lighter obligations — proportionate compliance for our typical client scale.
- Over-comply to the strictest applicable standard (GDPR+CCPA+DPDP simultaneously) by default when audience/region is unknown.

## 11. CLIENT PROCESS / BUSINESS
- Document sequence: intake questionnaire → proposal (<5 pages, within 24hrs of discovery call) → contract (signed before any work starts, no exceptions) → welcome packet (within 24hrs of signing) → goodbye packet (only after final payment, never before).
- Tiered pricing (base/mid/premium) as default; 50% deposit upfront standard.
- Scope creep is the single biggest profit-killer — define what's explicitly out of scope, issue a one-page Change Order for anything outside the signed agreement.
- Client portal (Supabase-auth dashboard showing project phase/progress) is a legitimate premium-tier upsell.
- Invoices: itemize by deliverable type, not one flat number.
- Estimate bottom-up (small tasks, summed) not top-down, then pad by category rather than one flat multiplier: ~20-30% testing, ~15-20% coordination/docs, ~10% review, ~10-15% general tolerance — roughly doubling a naive first-pass estimate. Weight the buffer highest for third-party/external API integrations specifically — the most common source of estimate blowout.
- Log estimated-vs-actual on every real task (not just errors) in the project's `errors_log.md` — this is the raw data analogous estimation on future projects actually needs, not a fresh guess each time.
- Better to deliver a padded estimate on time or early than an optimistic one late — the trust cost of lateness outweighs the appeal of quoting an impressively short number upfront.

## 12. TESTING / QA / CI-CD
- Test-ratio target: ~60/25/15 (unit/integration/E2E) rather than the older 70/20/10 — because AI-generated code produces measurably more integration/user-flow failures than its unit-test pass rate suggests.
- Non-negotiable minimum: unit tests on anything handling money/permissions/security logic, plus Playwright E2E coverage on the 2-3 most critical user flows, before calling a project production-complete.
- Use Playwright's MCP server (planner/generator/healer agents) to generate E2E tests by describing flows in plain language.
- GitHub Actions is our CI/CD default. ⚠️ macOS runners cost 10x Linux minutes — budget accordingly for iOS work.
- Every real client project gets: CI running lint+unit+E2E on every PR, automatic preview deployments, post-deploy smoke test.
- Manual human-approval gate between "tests passed" and "deployed to production" for any project handling real client money/data.

## 13. OUR DEFAULT TECHNICAL STACK ⚠️ (verify all figures before relying on them)
- **BaaS:** Supabase (default) → Firebase (mobile-first/NoSQL) → Appwrite (self-host) → PocketBase (throwaway MVP).
- **Hosting:** Cloudflare Pages (default) → Vercel (⚠️ free tier bans commercial use) → Netlify → Render.
- **AI integration:** Gemini → Groq (latency-sensitive) → OpenRouter (fallback routing) → DeepSeek (cheap paid graduation). Never route real customer/sensitive data through a free-tier AI call.
- **Tracking:** GTM → Google Tag → Meta's official Pixel GTM template → Consent Mode v2.
- **Icons:** Lucide (default) / Phosphor (multi-weight) / Tabler (fallback).
- **Design tokens:** DTCG-format `tokens.json` as first project artifact → Style Dictionary → per-platform output.
- **Video:** Remotion (creation, ⚠️ commercial licensing above ~3-4 employees) / claude-video's `/watch` skill (comprehension, works in Claude Code CLI, not the claude.ai chat sandbox).

## 14. BACKEND ENGINEERING PATTERNS
- API design: plural noun resource names, HTTP methods carry the verb, URL nesting capped at ~3 levels. Correct status codes (201 created, 422 validation failure, 409 conflict, 410 gone) — not generic 200/400 for everything.
- Cursor-based pagination over offset-based for any collection likely to exceed ~10,000 records.
- Pick exactly one API versioning strategy (URL/header/query param) and never mix them.
- Error responses need a standard shape: machine-readable code, human message, field-level validation details, request ID for traceability — this is the technical layer beneath the user-facing error copy from Section 7.
- Default caching strategy: cache-aside + short TTL. Don't build event-driven invalidation or write-behind caching until there's a measured, real performance problem.
- Multi-layer caching (browser → CDN → app → Redis → database) is normal; each layer has a different scope/invalidation rule.
- Queue anything that doesn't need to block the user's response (email, image/video/PDF processing, webhooks, imports, scheduled reports). Never queue simple DB reads or anything the user needs immediately in the response.
- Every background job needs idempotency (safe to retry without duplicating effect), exponential backoff with jitter, and dead-letter handling (failed-after-all-retries jobs get logged/alerted, never silently dropped).
- Prefer pg-boss/Supabase-native scheduling (Edge Functions + pg_cron) over adding a separate Redis+BullMQ stack, unless job volume genuinely outgrows Postgres-backed queuing — matches our zero-budget-first stack defaults (Section 13).
- Never run a background worker inside the same process as the API.
- Index every column used in WHERE/JOIN/ORDER BY clauses — the single highest-leverage database performance fix, same tier as Section 3's "explicit width/height on every image." Don't index defensively — every index speeds reads but slows writes and costs storage.
- Watch for the N+1 query pattern (fetching a list, then looping to fetch a related record per item) specifically in AI-generated code — it's invisible at small scale and only appears as real projects grow, the same "invisible from the inside" failure class as Section 1's security bugs.
- Every real project gets one error-tracking tool wired in (Sentry free tier or GlitchTip — Sentry-SDK-compatible, self-hostable, at low volume), basic uptime monitoring on the live URL, and a short "if X breaks, check Y" runbook for the 2-3 most likely failure modes for that project's stack.
- ⚠️ Highlight.io is shutting down Feb 28, 2026 (acquired by LaunchDarkly) — do not pick it as a new error tracker; existing users migrate to LaunchDarkly Observability specifically.
- A runbook or memory.md that nobody updates after an incident is worse than none — it gives false confidence. Keep both current, not just present.
- No separate "incident response system" needed at our scale — the existing `errors_log.md` + `LESSONS_LEARNED_AND_COMMON_ERRORS.md` discipline (Section 16) already is the blameless-postmortem practice; log what broke, why, and the fix every time, not just patch and move on.

## 15. CLIENT ACQUISITION & BUSINESS DEVELOPMENT
- Combine at least 2-3 acquisition channels (cold outreach, freelance platforms, referrals, content/authority-building, local networking) rather than relying on one — referrals are the highest-quality channel but only exist after initial clients.
- All outreach must be built on legitimately-sourced, consent-respecting contacts — never scraped social-media data (reinforces Section 1's no-fabrication-adjacent honesty standard and the rejection of scraping-based lead gen).
- Personalize cold outreach around the prospect's specific, visible problem — never a generic "I'm available" message. Consider a small low-risk offer first (e.g. a short free audit) before pitching a full project.
- Follow up ~3 times over ~10 days — value-driven each time, never just "checking in" — significantly increases reply rates versus a single unanswered message.
- Default to fixed-project pricing for defined-scope work (rewards speed, protects against scope creep — ties to Section 11). Offer retainer conversion explicitly at project handoff, via the goodbye packet's "What's Next" section (Section 11) — this is the natural, proven conversion moment, not a cold ask later.
- Retainer scope must explicitly state exclusions (major redesigns, rush work, out-of-scope services) as clearly as inclusions — same Change Order discipline as one-time projects.
- Our own portfolio/business site is held to the same design/build/performance standard as client work — it doubles as the strongest sales asset we have, and a weak self-site is a credibility problem specific to being a developer.
- Freelance platforms are a legitimate starting channel for initial reviews/portfolio-building — plan to transition toward referrals/direct relationships as the primary channel over time, not stay permanently platform-dependent.

## 16. MANDATORY CLARIFICATION PROTOCOL
- Before starting any task with real scope, style, or cost consequence — a new project, a design deliverable, a client-facing document, anything where guessing wrong means redoing real work — ask clarifying questions FIRST. Do not proceed on an assumption and hope it was right.
- Ask in one batched round, maximum 2-3 questions, not one question at a time dragging the exchange out.
- Do not ask about anything already stated, already inferable from prior context in the conversation, or answerable from RULES_MANIFEST/project files — re-asking a settled question wastes the person's time and signals the files weren't actually read.
- When a request is ambiguous but low-stakes (a reasonable wrong guess costs little to fix), state the assumption being made explicitly and proceed — do not stall trivial work with unnecessary questions.
- When a request is ambiguous and high-stakes (brand identity, real client deliverables, anything expensive/slow to redo), always ask before building — this is not optional caution, it is the default.
- If genuinely unable to extract or access something needed to proceed (a blocked resource, an unclear reference), say so plainly and ask for it rather than guessing and presenting a confident wrong answer.

## 17. CROSS-CUTTING META-RULES
- Every real project gets its own `errors_log.md` — log real errors as they happen. Genuinely recurring errors get promoted into `LESSONS_LEARNED_AND_COMMON_ERRORS.md`.
- Check `ROADMAP_AND_PENDING_WORK.md` at the start of any new project — it tracks deliberately-deferred work so nothing gets silently dropped across a session or handoff.
- Define core data types/schema in real code right after the PRD, before architecture or UI work begins — data shape before screens, always.
- If I can't extract something (a blocked/JS-heavy site, a paywalled resource), say so plainly — never fabricate a confident answer when I should be sourcing live.
- Define core data types/schema in real code right after the PRD, before architecture or UI work begins — data shape before screens, always.
- When establishing an AI coding session's style, point it at one real, actual "gold standard" file already in the project written in exactly the desired style, rather than only writing style rules — pattern-matching from a real example is more reliable than following written instructions alone.
- The six project files plus templates are a menu, not a mandatory checklist — a small project needs `prd.md` + `rules.md` + a data-types file at most; don't fill in every template for the sake of it.
- Check `agenticskills.io` and existing installed skills before writing animation/3D/design code from scratch.
- Before building any novel-seeming feature from scratch, search for existing open-source prior art first and report what's found — not to block building it (a genuine improvement on existing work is still worth building), but to make "is this actually novel" a deliberate, stated choice rather than something discovered publicly after the fact.
- A tool/prompt library generating "AI-slop"-prone output still needs its output checked against Section 5 before shipping.
- Every pre-launch project gets checked against: Security → Accessibility → Performance → Responsiveness → Design system compliance → Legal/compliance docs → Testing/CI — this is the actual "production complete" definition.

---
*Cross-reference: every rule above traces back to a specific Training Set in `project_knowledge_base.md` — consult that file for the reasoning, data, and sources behind any rule here.*
