# Project Rules
> This is where RULES_MANIFEST.md becomes project-specific. Don't just link to the manifest — copy the sections actually relevant to THIS project's stack/scope in below, so an AI coding session re-reads real rules each time rather than assuming it remembers a linked file. Delete manifest sections that don't apply to this project.

## Non-Negotiable (copied from RULES_MANIFEST.md — do not weaken these for this project)
*Paste the relevant sections here: typically Section 1 Security and Section 2 Accessibility apply to every project regardless of scope. Add others as relevant (Section 8 if there's a dashboard, Section 10 if it collects personal data, etc.)*

## This Project's Specific Additions
*Rules unique to this project — a specific client's brand guardrail, a specific library ban, a specific error-handling convention for this codebase.*

## Allowed / Disallowed Libraries
- **Allowed:** *list*
- **Disallowed:** *list, with reason*

## Error Handling Convention
*How does this specific project surface errors to the user vs. log them internally? Reference RULES_MANIFEST Section 7 for the copy tone, this section is about the technical mechanism.*

## Run & Test Commands
*Copy the actual commands here so an AI session doesn't have to guess or search package.json each time:*
- Install: `[e.g. npm install]`
- Run dev server: `[e.g. npm run dev]`
- Run tests: `[e.g. npm run test]`
- Lint: `[e.g. npm run lint]`
- Build: `[e.g. npm run build]`

## Error Log
Every project gets its own `errors_log.md` (see `templates/error_log_template.md`) — log real errors as they happen. Check `LESSONS_LEARNED_AND_COMMON_ERRORS.md` first when hitting a bug — it may already be documented from a prior project or as a known stack gotcha.

## Design Token Reference
*Point to this project's `tokens.json` / `design.md` — restate: "never hardcode a hex/px value, always reference a token" (manifest Section 5).*

---
*This file should be re-read by any AI coding session at the start of every task on this project — treat it as the project's constitution, not a one-time setup step.*
