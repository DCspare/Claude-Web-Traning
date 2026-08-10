# Project Memory — Ember Studio Booking Site
> WORKED EXAMPLE (fictional client). Created once coding began (Phase 1 kickoff), NOT at project start — matching the rule that this file doesn't exist until active build work does. Shown here mid-Phase-2 to demonstrate what a real snapshot looks like.

## Current State (updated this session)
- **Last worked on:** Week 3 of 5-6
- **Phase we're in:** Phase 2 — Class Schedule & Booking Flow (in progress)
- **What's actually built and working right now:** Auth (Phase 1, done, RLS-verified). Public schedule view renders correctly across all breakpoints. Booking flow UI is built; Razorpay test-mode integration completes a payment successfully in the sandbox environment.
- **What's in progress / half-done:** Server-side capacity enforcement is written but not yet load-tested against a simulated double-booking race condition — this is the next task, not yet marked done in phases.md.

## Decisions Made (append-only)
- Week 1 — chose Razorpay over Stripe — reason: client's actual customer base is India-based, Razorpay is the more trusted/familiar option locally, and it has lower fees for domestic transactions than Stripe in this market.
- Week 1 — deviated from default Cloudflare Pages hosting to Vercel for the build phase — reason: client wanted to review live preview links per PR; flagged in architecture.md that this must move off Vercel's free tier (or to Cloudflare) before go-live since the free tier prohibits commercial use.
- Week 2 — resolved the PRD's open question: drop-in-only pricing for MVP, class packages deferred — owner agreed this is acceptable for launch, flagged as a likely, near-term Phase 2+ request (i.e., a future project phase, not this Phase 2) once the studio sees real booking volume.
- Week 3 — added an append-only credit ledger instead of a simple overwritten balance column — reason: owner specifically mentioned disputes over credit counts as a pain point in the discovery call, worth solving properly now rather than retrofitting later.

## Known Issues / Technical Debt
- Booking confirmation emails are currently plain-text via Supabase's default auth email — a properly designed confirmation email template is deferred to Phase 3, not blocking Phase 2 completion.

## Things Explicitly NOT to Redo
- Already tried client-side-only capacity checking in an early draft and deliberately replaced it with server-side enforcement after realizing it couldn't actually prevent a race condition — a future session should not "simplify" this back to client-side-only, even though it looks like unnecessary complexity in the code at first glance. The reasoning is in `errors_log.md`.

---
*This file is the difference between a fresh AI session being useful immediately vs. starting from zero context.*
