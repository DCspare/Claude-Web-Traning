# Design System — Ember Studio Booking Site
> WORKED EXAMPLE (fictional client). A deliberately different, warmer identity than the earlier moody-brand test — chosen to show range, and because it's the right fit for this client's actual context (an energetic, welcoming fitness studio, not a premium/moody agency).

## 1. Typography
- Display: a warm, rounded sans (e.g. a variable-weight geometric sans) — energetic without being loud
- Body: a clean, highly-legible sans, distinct weight/optical size from the display face — this is a transactional booking flow, legibility matters more than personality here
- Type scale: Display 32/24, Body 16, Label 13 — smaller scale than a marketing site, since most screens here are functional (schedule, booking confirmation), not persuasive

## 2. Color Tokens
| Token | Value (example) | Usage |
|---|---|---|
| `--color-primary` | warm terracotta/coral | primary buttons, active states |
| `--color-accent` | muted sage green | success states, confirmed bookings |
| `--color-surface` | warm off-white | page background |
| `--color-text` | near-black warm grey | body text |
| `--color-error` | clear red, WCAG-contrast-checked | cancellation warnings, failed payment |
*One anchor hue (terracotta) + one accent (sage) — per Hallmark discipline (Section 5), not a multi-color scheme.*

## 3. Spacing Scale
4px-based: xxs 4 / xs 8 / sm 12 / md 16 / lg 24 / xl 32 / xxl 48

## 4. Border Radius / Geometry
Soft, rounded corners throughout (12-16px on cards, fully rounded on buttons) — deliberately friendly/approachable geometry (Set #25's shape-language principle), matching a fitness-studio brand rather than the sharp/precise geometry used for the earlier premium-agency test.

## 5. Component Specs
All interactive components (booking button, class card, cancel action) get all 8 states per Section 5: default, hover, focus-visible, active, disabled, loading, error, success. The booking button's loading state specifically needs a clear "processing payment, don't close this page" message — a payment flow is exactly where an unlabeled spinner is most costly if it fails silently.

## 6. Section/Page Rhythm Rules
Schedule page: alternating card density (a full week view, then a focused "today" view) — avoid a single unbroken grid of 20 identical class cards, which becomes hard to scan on mobile.

## 7. "Don't" Rules
- Don't use red for anything except genuine errors/warnings (cancellation, payment failure) — never as a decorative accent, so its meaning stays unambiguous.
- Don't animate the booking button's success state with anything elaborate — a simple check-mark transition, nothing that delays the member's confirmation.

## 8. Responsive Behavior Spec
- Mobile (primary): single-column class list, sticky "book" button pattern, bottom-sheet-style booking confirmation
- Tablet/Desktop: schedule shown as a week grid instead of a stacked list — same information, re-prioritized layout per Section 4, not a shrunk mobile view

## 9. Icon & Accessibility Notes
Lucide icons throughout. Every icon-only button (cancel, calendar nav) gets a real `aria-label`.

---
*This file is the single source of truth for visual decisions.*
