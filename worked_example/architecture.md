# Architecture Document — Ember Studio Booking Site
> WORKED EXAMPLE (fictional client). Fill after `prd.md` — this pins down HOW the PRD gets built, per RULES_MANIFEST.md Section 13 defaults.

## 1. Tech Stack
| Layer | Choice | Reason (deviate from default? say why) |
|---|---|---|
| Frontend | Next.js | Default per manifest; also gives access to Vercel preview deployments for client review during build |
| Styling | Tailwind | Pairs with our default token pipeline |
| Backend/DB | Supabase | Default (Section 13) — Postgres + RLS fits member/booking data model well |
| Hosting | Vercel | **Deviation from default (Cloudflare Pages), stated with reason:** client wants to review live preview links during the build per booking flow, and this is not a commercial-scale project yet — flagged that Vercel's free tier prohibits commercial use (Section 13 ⚠️), so this project moves to a paid Vercel plan or migrates to Cloudflare Pages before go-live, not left on the free tier for a revenue-generating site |
| Payments | Razorpay | Not in our default stack list — added because Razorpay is the dominant, most trusted payment gateway for this client's actual market (India), more appropriate than Stripe here |
| Icons | Lucide | Default |
| Animation | Minimal — CSS transitions only | Deliberately restrained; this is a functional booking utility, not a showcase piece — ties to Hallmark's restraint principle (Section 5), motion should serve a purpose here, not be a differentiator |

## 2. Folder Structure
```
/src
  /components
  /app                 (Next.js App Router)
  /lib
  /styles
tokens.json
prd.md
architecture.md        ← this file
rules.md
phases.md
design.md
memory.md
errors_log.md
env.example
```

## 3. Data Model (high level)
- `members` — linked to Supabase auth user, name, phone, credit balance
- `classes` — class type, instructor, day/time, capacity
- `bookings` — member_id, class_id, status (confirmed/cancelled), payment reference
- `payments` — Razorpay transaction reference, amount, status — **never store raw card data; Razorpay handles PCI compliance, this project only stores transaction references**

## 4. Auth & Permissions
- Members: Supabase Auth, RLS policies scoped to `auth.uid()` — a member can only see/modify their own bookings, never another member's (RULES_MANIFEST Section 1 — direct IDOR-prevention application)
- Owner/staff: a separate `role` column checked server-side on every admin action — never inferred from the frontend (Section 1's "never trust client-side permission checks" rule, applied directly)
- Class capacity enforcement: **server-side only**, checked at the moment of booking confirmation, not just displayed client-side — prevents a race condition where two people could both see "1 spot left" and both book it

## 5. Key Integrations
- Razorpay (payment) — webhook endpoint for payment confirmation, server-side signature verification required (never trust a client-side "payment succeeded" callback alone — direct application of Section 1)
- Supabase Auth (member accounts)

## 6. Deployment & Environments
- Local → Vercel preview deployment per PR (client reviews here) → production
- CI: lint + unit tests + Playwright E2E on the booking flow specifically (the one critical user journey, per Section 12) before merge to main

---
*Once this is complete, move to `rules.md`.*
