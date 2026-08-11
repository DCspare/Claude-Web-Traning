# INDEX — Start Here
> This is the entry point. If you're a fresh AI session, a different AI tool, or a human developer picking this up with zero prior context, read this file first.
> **⚠️ RELIABILITY NOTE (updated):** the sandboxed environment this file may be running in can reset without warning (this has now happened twice). **The GitHub repo is the primary source of truth: https://github.com/DCspare/Claude-Web-Traning** — any sandbox copy is a working copy only. If the sandbox resets, re-clone from GitHub rather than reconstructing from memory or waiting for a re-upload. Push real changes back to the repo regularly so it stays current, not just a snapshot of one past moment.

## File Tree
```
memory/                                          (mirrors github.com/DCspare/Claude-Web-Traning)
├── INDEX.md                                    # Start here — entry point & file map
├── RULES_MANIFEST.md                           # All standing rules, 17 sections
├── project_knowledge_base.md                   # Full research narrative, 38 Training Sets
├── resources_reference_library.md              # Tool/site/repo lookup, 25 sections
├── ROADMAP_AND_PENDING_WORK.md                 # Deferred work + trigger conditions
├── LESSONS_LEARNED_AND_COMMON_ERRORS.md        # Known gotchas + real project postmortems
├── templates/
│   ├── prd_template.md                         # Project Requirements Document
│   ├── architecture_template.md                # Tech stack, folder structure, data model
│   ├── rules_template.md                       # Per-project rules (pulls from manifest)
│   ├── phases_template.md                      # Build phases + pre-launch checklist
│   ├── design_template.md                      # DESIGN.md — tokens, type, components
│   ├── memory_template.md                      # Per-project running memory
│   ├── error_log_template.md                   # Per-project error log
│   ├── env.example                             # Starter environment variable names (no secrets)
│   ├── client_proposal_contract_template.md    # Proposal + terms combined
│   ├── welcome_packet_template.md              # Sent within 24hrs of signing
│   ├── invoice_template.md                     # Itemized by deliverable type
│   ├── goodbye_packet_template.md              # Sent after final payment
│   ├── cold_outreach_template.md               # First contact + 3 timed follow-ups
│   ├── retainer_agreement_template.md          # Ongoing/recurring work, distinct from one-time contract
│   ├── privacy_policy_template.md              # GDPR+CCPA+DPDP skeleton
│   ├── terms_of_service_template.md            # 12-part ToS skeleton
│   └── cookie_policy_template.md               # Consent Mode v2-ready
├── snippets/
│   ├── README.md                               # What's built vs. still pending
│   ├── eslintrc.design-tokens.cjs               # Flags hardcoded hex/rgb in JS/TS/JSX
│   ├── stylelint.config.js                     # Requires tokens over hardcoded CSS values
│   ├── github-actions/
│   │   └── ci.yml                              # Starter CI: lint/test/build + Cloudflare/Vercel deploy
│   └── storybook/
│       ├── main.js                             # Storybook config — Docs/A11y/Viewport/Interactions
│       ├── preview.js                          # Global decorators, real tokens wired in
│       └── Button.stories.example.jsx          # Example: the mandatory 8-state component pattern
├── worked_example/                              # A fully filled-in FICTIONAL project (Ember Studio booking site)
│   ├── README.md
│   ├── prd.md
│   ├── architecture.md
│   ├── rules.md
│   ├── design.md
│   ├── phases.md
│   ├── memory.md
│   └── errors_log.md
└── reference_pdf/
    └── Client_Document_Pack.pdf                # The brand-identity test PDF from the design-system proof-of-concept turn
```


## What This Is
A working knowledge base for Hacky's design/development practice — built from ~26 research sessions covering design, frontend, backend, security, accessibility, legal, client process, and more. The goal: any AI or developer picking this up should be able to work at a senior level on a real project without needing things re-explained.

## The Files, and When to Use Each

| File | Use it for | Read it... |
|---|---|---|
| **`RULES_MANIFEST.md`** | Every non-negotiable standing rule, organized by domain | **First, always** — before writing any code or making any design decision |
| **`ROADMAP_AND_PENDING_WORK.md`** | What's been deliberately deferred and its trigger condition to build | Second — check before assuming something doesn't exist yet |
| **`LESSONS_LEARNED_AND_COMMON_ERRORS.md`** | Known gotchas for our stack + a growing log of real errors | When something breaks, before web-searching from scratch |
| **`templates/`** (folder) | Blank starter files for every project document | At the start of any new project — copy these in, don't start from a blank file |
| **`snippets/`** (folder) | Stack-agnostic boilerplate: ESLint/Stylelint config, GitHub Actions CI starter, Storybook scaffold | Copy into any real project's setup — see `snippets/README.md` for what's built vs. still pending |
| **`worked_example/`** (folder) | A fully filled-in FICTIONAL project (a booking site) showing every template used together correctly | Read when you want to see the system actually applied, not just described — see its README |
| **`reference_pdf/`** (folder) | A real rendered output (Client_Document_Pack.pdf) proving the design-system rules actually produce a coherent visual identity, not just text | Reference when deciding on a real brand identity — this was a proof-of-concept test, not yet finalized (see Hacky's own feedback in project_knowledge_base.md) |
| **`resources_reference_library.md`** | Every tool/site/library/repo we've vetted | When you need "what tool do I use for X" |
| **`project_knowledge_base.md`** | The full reasoning/research/sources behind every rule, in narrative form | Only when you want the "why" — largest file, not required reading day-to-day |

## Starting a New Project — the Actual Workflow
1. Copy the template files from `templates/` into the new project's repo.
2. Fill in `prd.md` first, then `architecture.md`, then `rules.md` (pulling relevant sections from `RULES_MANIFEST.md`), then `design.md`, then `phases.md`.
3. Check `ROADMAP_AND_PENDING_WORK.md` — some deferred items trigger once a real project exists.
4. Build, using `RULES_MANIFEST.md` as the standing constitution and `LESSONS_LEARNED_AND_COMMON_ERRORS.md` when something breaks.
5. Log real errors in the project's own `errors_log.md` as they happen.
6. Before calling anything "done," run the Phase-N pre-launch checklist baked into `phases_template.md`.
7. After the project, promote any genuinely recurring lesson back into `LESSONS_LEARNED_AND_COMMON_ERRORS.md` or a new rule into `RULES_MANIFEST.md`.

## Conflict Priority (if two rules seem to disagree)
1. Legal/security rules always win.
2. The client's explicit brief overrides our defaults.
3. More specific beats more general.

---
*This index itself should be updated if a new top-level file gets added later.*
