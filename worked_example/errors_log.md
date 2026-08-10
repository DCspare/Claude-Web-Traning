# Error Log — Ember Studio Booking Site
> WORKED EXAMPLE (fictional client). Demonstrates the actual format and the promotion-to-lessons-learned flow described in RULES_MANIFEST.md Section 16.

---

**Date:** Week 1, Day 3
**What broke:** RLS policy allowed a logged-in member to query other members' bookings via a direct API call, even though the app UI never displayed this.
**Where:** `bookings` table RLS policy
**Root cause:** the policy checked `member_id = auth.uid()` but `member_id` on the `bookings` table was nullable, and a handful of test-seed rows had it unset — those rows were readable by anyone since the null comparison didn't exclude them the way it was assumed to.
**Fix:** added a `NOT NULL` constraint on `member_id`, backfilled the test data, and added a policy-level check confirming this specifically before trusting any RLS policy on a nullable foreign key again.
**Time lost:** ~2 hours
**Should this become a general rule?** Yes — promoted to `LESSONS_LEARNED_AND_COMMON_ERRORS.md` Section A, since this is a genuinely recurring Supabase gotcha (a nullable ownership column silently bypassing an RLS policy), not specific to this project.

---

**Date:** Week 2, Day 1
**What broke:** Hydration mismatch warning on the schedule page in production, not visible locally.
**Where:** `ScheduleList` component
**Root cause:** the component displayed "X spots left" using a value computed with `Date.now()` to check if a class was still bookable — differed between server render and client hydration by the small time gap between them.
**Fix:** moved the "is this class still bookable" time check into a `useEffect`, so it only runs client-side after hydration, matching the exact pattern already documented in `LESSONS_LEARNED_AND_COMMON_ERRORS.md` Section B.
**Time lost:** ~45 minutes — notably faster than the first RLS issue, specifically because this exact pattern was already documented from a prior project.
**Should this become a general rule?** No new rule needed — this is the existing documented pattern working as intended. Logged here mainly to confirm the lessons-learned file actually saved real time on this project, which is the entire point of maintaining it.

---
*(Entries continue as the project progresses — this worked example stops here, at the current mid-Phase-2 snapshot matching memory.md.)*
