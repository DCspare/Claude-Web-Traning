# Build Phases — Ember Studio Booking Site
> WORKED EXAMPLE (fictional client). ~5-6 week timeline per PRD constraints.

## Phase 1 — Auth & Core Data Model
- **Scope:** Supabase project setup, `members`/`classes`/`bookings`/`payments` tables + RLS policies, member signup/login
- **Done when:** a test member can sign up, log in, and RLS is verified to block cross-member data access (manually test: log in as member A, attempt to query member B's bookings via the API directly, confirm it's blocked)
- **Status:** ☑ Done

## Phase 2 — Class Schedule & Booking Flow
- **Scope:** public schedule view, booking flow, Razorpay integration, server-side capacity enforcement
- **Done when:** a full booking-to-payment-to-confirmation flow works end-to-end, capacity enforcement holds under a simulated double-booking attempt
- **Status:** ☐ In progress *(see memory.md for current state)*

## Phase 3 — Member Dashboard & Owner/Staff View
- **Scope:** member's own booking history/credit balance, owner's daily bookings view, manual credit adjustment
- **Done when:** owner can see today's confirmed bookings per class without cross-referencing anything else
- **Status:** ☐ Not started

## Phase 4 — Pre-Launch Hardening
*Always the final phase — the full checklist from RULES_MANIFEST.md Section 15 (formerly numbered differently across earlier drafts — always check the live manifest for current section numbers):*
- ☐ Security pass (Section 1) — RLS verified, payment webhook signature verification tested, capacity race-condition tested
- ☐ Accessibility pass (Section 2) — booking flow specifically keyboard/screen-reader tested
- ☐ Performance/CWV pass (Section 3)
- ☐ Responsiveness pass (Section 4) — mobile booking flow tested first, not last
- ☐ Design system compliance check (Section 5)
- ☐ Legal/compliance docs in place (Section 10) — Privacy Policy, ToS, DPDP-aligned consent notice, since this project collects personal + payment data
- ☐ Testing/CI pass (Section 12) — Playwright E2E on the booking flow specifically

---
*Status checkboxes reflect this worked example's demonstrated mid-project snapshot — Phase 1 complete, Phase 2 in progress, matching `memory.md`.*
