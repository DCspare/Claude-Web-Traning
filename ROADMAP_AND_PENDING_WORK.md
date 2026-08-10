# Roadmap & Pending Work
> **Purpose:** a dedicated place for work that's been planned/decided but not yet built — so it survives a handoff to a different AI session, a different AI tool entirely, or a human developer, instead of living only in one conversation's memory. Check this file at the start of any new project alongside `RULES_MANIFEST.md`.
> **Audience:** same as the other files — usable standalone by Claude, another AI tool, or a human with no prior context.
> **⚠️ RELIABILITY NOTE:** this file lives in a sandboxed environment that can reset between sessions. Keep real, durable copies downloaded and/or pushed to a real GitHub repo.

---

## PENDING — Client Acquisition & Business Development Research — ✅ RESEARCHED (Training Set #30)
**Status:** Complete — see `project_knowledge_base.md` Training Set #30 and `RULES_MANIFEST.md` Section 14. Covered: channels, ethical cold outreach, follow-up cadence, retainer vs. project pricing, our own SEO/self-promotion, and a full cross-check confirming this connects cleanly with the existing client-process pipeline (Set #13) rather than overlapping it.
**Update: the outreach and retainer templates flagged here were built later** — see `templates/cold_outreach_template.md` and `templates/retainer_agreement_template.md` (also confirmed further down this file).

## PENDING — Video Production Tools for Client Video Production ("Remotion for Client Video Production" — expanded)
**Status:** Known/researched (Remotion: Set #26; veedstudio/open-edit: Set #35 Part 3), not yet in active use. **Trigger to start using:** once dedicated hardware exists. ⚠️ **Two different trigger conditions, not one:**
- **Remotion:** needs generally decent hardware (rendering is resource-intensive), any platform. ⚠️ Licensing: free for individuals/very small teams, commercial license needed above ~3-4 employees.
- **veedstudio/open-edit:** ⚠️ **currently Apple Silicon Mac ONLY** — Intel Macs and Windows/Linux explicitly unsupported (Windows/Linux "planned, depending on demand"). This is a specific-platform gate, not just a "needs power" gate — a future non-Apple-Silicon machine would NOT unlock this tool. Verify platform support again before assuming it's usable, since this may change.
**Two intended uses once active, both worth planning for now even before the hardware exists:**
- Direct client deliverable — programmatic video production (Remotion: batch social clips, templated explainer/changelog videos) or footage editing (open-edit: auto-captioning, reframing, turning slides/webpages into video) instead of manual After Effects work for repetitive formats.
- **Feed rendered output INTO our web animation work** — a rendered video file can become the source for scroll-driven hero sections or exploded-view-style sequences (ties directly to Set #6's image-sequence-scrubbing approach and Set #17's animation taxonomy #2 Scrollytelling / #23 Hero Section Animations). Also: open-edit's "turn a website into video" capability is a plausible way to turn our own portfolio site into a promotional walkthrough video once available — ties to the self-promotion research gap flagged in Set #30.
The two tools are complementary, not competing: Remotion builds video from nothing (code-first), open-edit edits/repurposes existing footage or captures (edit-first).

## PENDING — Research Gaps (pure knowledge gaps, don't need a live project to research) — ✅ ALL RESEARCHED
**Status:** All four items now complete. Backend patterns (Set #33), observability/monitoring (Set #34), effort estimation (Set #36) — all in `RULES_MANIFEST.md` Sections 11/14. Only the worked example remains.
- [x] ~~Backend engineering patterns beyond BaaS selection~~ — done, Set #33
- [x] ~~Observability/monitoring — error-tracking tools, production incident response for a small team~~ — done, Set #34
- [x] ~~Effort estimation judgment — how to actually estimate how long a project/feature will take~~ — done, Set #36: bottom-up + category-based padding, task-type risk multipliers, estimated-vs-actual tracking extended into `errors_log.md`, the Pizza Principle (pad and beat it, don't lowball and miss it)
- [x] ~~A worked end-to-end example~~ — ✅ BUILT, `worked_example/` folder (fictional "Ember Studio" booking site — PRD through mid-project errors_log.md, see its README for what to notice). **This closes out every item that was ever on this roadmap's research-gaps list.**

## PENDING — Code Snippet / Boilerplate Library ("Phase 3") — PARTIALLY BUILT
**Status:** The stack-agnostic items are now built — see `snippets/` folder (README inside). Still waiting on a real project for the rest.

**✅ Built now (stack-agnostic, no real project needed):**
- [x] ESLint/Stylelint config enforcing no hardcoded hex/px values — `snippets/eslintrc.design-tokens.cjs`, `snippets/stylelint.config.js`
- [x] Starter GitHub Actions CI workflow — `snippets/github-actions/ci.yml`
- [x] Storybook config scaffold + 8-state example story — `snippets/storybook/`

**Still needs a real project to be meaningful (not built yet):**
- [ ] Supabase RLS policy boilerplate pattern — adapted to the project's actual table structure
- [ ] GTM + Consent Mode v2 starter config — mapped to the project's actual cookie categories
- [ ] `tokens.json` (DTCG format) starter file + Style Dictionary config, seeded with the project's actual brand colors/type
- [ ] Playwright test starter for the project's actual critical user flows

## PENDING — Two Templates Flagged During Set #30 — ✅ BUILT
- [x] Cold-outreach message template — `templates/cold_outreach_template.md`
- [x] Retainer-agreement template — `templates/retainer_agreement_template.md`

---

## HOW TO ADD NEW ITEMS TO THIS FILE
Any time a piece of work is deliberately deferred (not forgotten, not skipped — *decided* to do later), it goes here with: what it is, why it's deferred, and the concrete trigger condition for when to actually build it. A deferred task without a written trigger is indistinguishable from a forgotten one.
