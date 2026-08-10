# Project Rules — Ember Studio Booking Site
> WORKED EXAMPLE (fictional client). Pulls the relevant sections from RULES_MANIFEST.md for this specific project — collects personal + payment data, has a dashboard, is mobile-priority. Sections that don't apply (e.g. Dashboard/Data-Viz's chart-selection rules — this project has no charts) are deliberately omitted, not copied wholesale.

## Non-Negotiable (from RULES_MANIFEST.md, restated for this project)
**Security (Section 1):**
- Class capacity and booking confirmation are enforced server-side only — never trust a client-side "spot available" check.
- Razorpay webhook payment confirmations require server-side signature verification — never trust a client-side success callback.
- RLS on `bookings`/`members` tables scoped to `auth.uid()` — a member can never query another member's data.
- Owner/staff role checked server-side on every admin action.

**Accessibility (Section 2):** WCAG 2.2 AA. Booking flow specifically needs full keyboard operability and screen-reader-clear labels — this is a transactional flow, not just a marketing page, so accessibility failures here directly block someone from booking a class.

**Legal/Compliance (Section 10):** this project collects personal data (name, phone, email) and payment references — needs Privacy Policy, ToS, and a properly-gated cookie consent banner before launch. India-based client and members → DPDP-aligned standalone consent notice.

**Responsiveness (Section 4):** mobile is the primary use case per the PRD, not an edge case — test the booking flow specifically at the smallest breakpoint first, not last.

## This Project's Specific Additions
- Cancellation window (4 hours before class) is a business rule, not just a UI label — must be enforced server-side at cancellation time, not just disabled in the UI once the window passes (same "never trust client-side enforcement" principle, applied to a business rule rather than a security boundary).
- Credit balance changes (booking, cancellation, manual owner adjustment) should be logged as an append-only ledger, not just an overwritten balance number — makes disputes ("I had 3 credits, now I have 1, what happened") resolvable by looking at history instead of taking anyone's word for it.

## Allowed / Disallowed Libraries
- **Allowed:** Next.js, Tailwind, Supabase client, Razorpay SDK, Lucide icons
- **Disallowed:** no heavy animation libraries (GSAP, Three.js) for this project — deliberately restrained per architecture.md's reasoning

## Run & Test Commands
- Install: `npm install`
- Run dev server: `npm run dev`
- Run tests: `npm run test`
- Lint: `npm run lint`
- Build: `npm run build`

## Error Log
See `errors_log.md`. Check `LESSONS_LEARNED_AND_COMMON_ERRORS.md` first when hitting a bug — the RLS and hydration entries in there are genuinely likely to come up on a Supabase + Next.js project like this one.

## Design Token Reference
See `design.md` / `tokens.json` — never hardcode a hex/px value, always reference a token.

---
*This file should be re-read by any AI coding session at the start of every task on this project.*
