# Worked Example — Ember Studio Booking Site
> A fully filled-in FICTIONAL client project, built to demonstrate the whole template + rules system actually working together end-to-end — not a real client. This closes out the last item on `ROADMAP_AND_PENDING_WORK.md`.

## Why this specific project
A boutique fitness studio booking site was chosen deliberately, not arbitrarily — it touches enough of RULES_MANIFEST.md to be a genuine test rather than a toy example: real auth + RLS (Section 1), a payment integration with server-side verification (Section 1), a member dashboard, personal + payment data triggering legal requirements (Section 10), a mobile-first user base (Section 4), and a deliberately restrained design approach (Section 5) rather than a showcase piece.

## What to notice reading through it
- **`architecture.md` deviates from two defaults on purpose, and says why each time** — Vercel instead of Cloudflare Pages (with the commercial-use free-tier flag carried through correctly), Razorpay instead of no payment default at all (regional fit for an India-based client's actual customers). Deviating from a default with a stated reason is correct per the manifest's own "these are defaults to deviate from with a reason, not absolute laws" framing.
- **`design.md` is a completely different identity than the earlier moody-brand PDF test** — warm terracotta/sage instead of dark charcoal/gold, rounded geometry instead of sharp. Shows the system produces a genuinely different, context-appropriate identity rather than one house style applied everywhere.
- **`memory.md` and `errors_log.md` are shown mid-project (Phase 2, Week 3), not at completion** — because that's the realistic state a fresh AI session or collaborator would actually encounter picking this up, which is the whole point of those files existing.
- **`errors_log.md`'s two entries show the system actually working as designed:** the first bug (a nullable RLS column) took ~2 hours and got promoted into `LESSONS_LEARNED_AND_COMMON_ERRORS.md` as a new general rule. The second bug (a hydration mismatch) took ~45 minutes specifically *because* it matched an already-documented pattern — a small, concrete demonstration that the lessons-learned file is meant to save real time, not just exist as a formality.

## What this confirmed about the system, and what it didn't
The templates held together without needing new fields invented mid-use — a genuinely positive sign. The one real friction point: cross-referencing manifest section numbers by hand (e.g. `phases.md` flags this directly — "Section 15, formerly numbered differently across earlier drafts") is fragile against future renumbering. Worth remembering as a known weak point rather than something this exercise proves is fine.
