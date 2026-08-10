# Lessons Learned & Common Errors (Q&A Format)
> **Purpose:** the experience layer our other files don't have. `RULES_MANIFEST.md` says what to do; this file is where "here's a real error, here's why it happened, here's how it got fixed" accumulates over time.
> **Two kinds of entries:** (1) pre-seeded, well-documented common errors for our actual stack (Sections A-D) — real, known gotchas, not fabricated; (2) entries from our own real projects (Section E) — empty until we actually build something, and that's honest, not a gap to hide.
> **Audience:** usable standalone by Claude, another AI tool, or a human developer.
> **⚠️ RELIABILITY NOTE:** this file lives in a sandboxed environment that can reset between sessions. Keep real, durable copies downloaded and/or pushed to a real GitHub repo.

---

## A. Supabase / RLS Common Errors
**Q: My RLS policy is enabled but queries still return empty results even for data the user should see.**
A: The most common cause is a policy using `auth.uid()` compared against the wrong column, or a column that's null for existing rows. Check: does every row have the ownership column populated? Does the policy's comparison column match the actual foreign key to the user?

**Q: A join-based query fails/returns nothing even though the base table's policy looks correct.**
A: This is the "policy on Table A joins to Table B, but B has its own separate (and stricter) policy" problem — RLS is enforced per-table, so a joined table needs its own compatible policy.

**Q: Frontend gets a 401/403 even though the user is clearly logged in.**
A: Check whether the Supabase client is attaching the session's JWT (common cause: using the anonymous client instance instead of the authenticated session client after a page refresh, before the session rehydrates).

## B. Next.js / React Common Errors
**Q: "Hydration failed because the server rendered HTML didn't match the client."**
A: Usually something differing between server/client render — `Date.now()`, `Math.random()`, `window`/`localStorage` access during initial render. Fix: move non-deterministic/browser-only logic into `useEffect` so it only runs client-side.

**Q: A GSAP ScrollTrigger animation breaks or duplicates after navigating between pages in an SPA.**
A: ScrollTrigger instances aren't auto-cleaned on route change — explicitly call `.kill()` in a cleanup function on unmount.

**Q: Images look correct in dev but cause a layout shift in production.**
A: Almost always a missing explicit `width`/`height` or `aspect-ratio` on an async-loaded image — the single most common real-world CLS cause, easy to miss in dev because local cache hides the delay.

## C. Deployment / Hosting Common Errors
**Q: Site works locally but environment variables seem missing/undefined in production.**
A: Client-side-accessible env vars usually need an explicit prefix (`NEXT_PUBLIC_`, `VITE_`) to reach the browser bundle — without it, silently `undefined` client-side even if set correctly in the hosting dashboard.

**Q: Preview deployment works but production 404s on any route except the homepage.**
A: Common on static hosts with client-side routing (SPA) — the host needs a rewrite rule sending all paths to `index.html` so the client-side router can take over.

## D. Security-Specific Common Errors
**Q: An API route was rate-limited per-user, but a bill/abuse spike happened anyway.**
A: Classic gap — per-user limits are meaningless if the expensive route is reachable before login or account creation is free/instant. Check whether the abused route actually requires authentication first.

**Q: A file upload feature was fine in testing, but a security scan flagged the storage bucket.**
A: Individual file URLs working correctly does not mean the bucket itself is private — check bucket-level LIST permission separately from individual object GET permission.

---

## E. Our Own Real Project Entries (starts empty — add here as we build)
*Format for each entry:*
> **Project:** [name] **Date:** [date]
> **What broke:** [the error/symptom]
> **Root cause:** [why it actually happened]
> **Fix:** [what resolved it]
> **Lesson for future projects:** [the generalizable takeaway — does this need to become a new RULES_MANIFEST rule?]

*(No entries yet — this section becomes real once we're building.)*

---
*When a new pre-seeded entry is added to Sections A-D, keep it in this Q&A format and cite the RULES_MANIFEST section it reinforces where relevant.*
