# Snippets — Copy-Paste Boilerplate
> These are the stack-agnostic Phase 3 items from `ROADMAP_AND_PENDING_WORK.md` — built now because they don't need a real project to be meaningful, unlike the RLS policy / GTM config / tokens.json items still waiting on one.

| File | What it does | RULES_MANIFEST tie-in |
|---|---|---|
| `eslintrc.design-tokens.cjs` | Flags hardcoded hex/rgb color literals in JS/TS/JSX | Section 5 |
| `stylelint.config.js` | Requires CSS custom properties over hardcoded color/spacing values in actual CSS output | Section 5 |
| `github-actions/ci.yml` | Starter CI pipeline — lint, test, build, with commented-out deploy steps for Cloudflare Pages and Vercel | Section 12/13 |
| `storybook/main.js` + `preview.js` | Storybook config with Docs/A11y/Viewport/Interactions addons wired in | Section 2/4/5 |
| `storybook/Button.stories.example.jsx` | Example demonstrating the mandatory 8-state component pattern — copy this structure for every interactive component, not just buttons | Section 5 |

**Still waiting on a real project (per the roadmap, not built yet):** Supabase RLS policy pattern, GTM + Consent Mode v2 config, project-specific `tokens.json` + Style Dictionary config, Playwright test starter for real user flows.
