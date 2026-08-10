# Architecture Document
> Fill after `prd.md` is complete. This pins down HOW the PRD gets built — concretely, per-project. See RULES_MANIFEST.md Section 13 for our default stack picks.

## 1. Tech Stack
| Layer | Choice | Reason (deviate from default? say why) |
|---|---|---|
| Frontend | *e.g. Next.js / plain HTML-CSS-JS* | |
| Styling | *e.g. Tailwind* | |
| Backend/DB | *default: Supabase — see manifest Section 13* | |
| Hosting | *default: Cloudflare Pages — see manifest Section 13* | |
| AI integration (if any) | *default: Gemini → Groq → OpenRouter fallback* | |
| Icons | *default: Lucide* | |
| Animation | *e.g. GSAP+ScrollTrigger / Motion.dev* | |

## 2. Folder Structure
```
/src
  /components
  /pages (or /app for Next.js App Router)
  /lib
  /styles
tokens.json          ← design tokens, DTCG format (manifest Section 5)
prd.md
architecture.md      ← this file
rules.md
phases.md
design.md
memory.md            ← created once coding starts, not before
errors_log.md
```
*Adjust to actual framework conventions — this is a starting skeleton, not a rigid mandate.*

## 3. Data Model (high level)
*Key entities/tables and how they relate. Full schema can live in a separate `schema.sql` or migration files.*

## 4. Auth & Permissions
*Who can do what. Reference RULES_MANIFEST Section 1 — every permission decision must be server-side enforceable.*

## 5. Key Integrations
*Third-party services, APIs, webhooks — list each with what it's for and which env vars it needs (names only, never actual secrets).*

## 6. Deployment & Environments
*Local → staging/preview → production. Reference RULES_MANIFEST Section 12 for CI/CD defaults.*

---
*Once this is complete, move to `rules.md`.*
