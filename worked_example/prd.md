# Product Requirements Document (PRD)
> WORKED EXAMPLE — fictional client, built to demonstrate the full template system working end-to-end (RULES_MANIFEST.md + templates/). Not a real client. Chosen specifically because it touches enough of our rules (auth, payments, a dashboard, personal data, mobile-first users) to be a genuine test.

## 1. Project Summary
A booking website for Ember Studio, a boutique group-fitness studio (yoga, strength, HIIT classes) in [City]. Replaces their current process of taking bookings over WhatsApp and tracking attendance on a paper sheet. Members should be able to browse the class schedule, book a spot, pay online, and see their booking history and remaining class credits.

## 2. Target User
- **Primary user:** existing and prospective studio members, booking classes from their phone, mostly last-minute (same-day or next-day) — this shapes the whole mobile-first priority.
- **Secondary users:** the studio owner and one front-desk staff member, who need to see the day's bookings and manage the class schedule.

## 3. Problem Statement
The studio owner's own words from the discovery call: "I'm losing track of who's actually coming — people book on WhatsApp, forget to tell me if they cancel, and I'm manually counting credits in a notebook. I just need people to book themselves and pay themselves, and I need to see who's actually showing up."

## 4. Core Features (MVP scope)
1. Public class schedule (view without an account — reduces friction for prospective members)
2. Member signup/login (email + password, via Supabase Auth)
3. Book a class, pay online (Razorpay — India's dominant payment gateway, more realistic for this client's market than Stripe)
4. Member dashboard: upcoming bookings, remaining class credits, booking history
5. Owner/staff view: today's bookings per class, manual credit adjustment (for edge cases — a member who paid cash, a goodwill credit)
6. Cancel a booking (with a studio-defined cancellation window, e.g. 4 hours before class)

## 5. Success Criteria
- A member can browse the schedule, book, and pay in under 90 seconds on a phone, without creating confusion about what they just booked
- The owner can see, at a glance, exactly who is confirmed for each class without cross-referencing WhatsApp
- Zero instances of double-booking a class past its capacity

## 6. Explicitly Out of Scope
- No native mobile app — mobile web only, for this version
- No automated SMS/WhatsApp reminders (owner will continue doing this manually for now — a plausible Phase 2 addition, not MVP)
- No multi-location support — this studio has one physical location
- No public member reviews/social features

## 7. Constraints
- **Budget:** client is budget-conscious, zero-to-low ongoing cost preferred beyond payment processing fees
- **Timeline:** owner wants this live before their next marketing push, roughly 5-6 weeks out
- **Platform:** mobile-first responsive web (per Section 4 of RULES_MANIFEST — not "mobile-only," full responsiveness across all breakpoints, but mobile is the priority use case, not an afterthought)
- **Existing assets:** studio has a logo and an Instagram account with existing photography; no existing website or design system

## 8. Open Questions
- Does the studio need multiple class "packages" (e.g. drop-in vs. 10-class pack) at launch, or is drop-in-only acceptable for MVP? *(Resolved during scoping: drop-in only for MVP, packages flagged as a likely Phase 2 request — logged in `memory.md`.)*

---
*Once this is complete, move to `architecture.md`.*
