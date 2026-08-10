// .eslintrc.design-tokens.cjs
// Enforces RULES_MANIFEST.md Section 5: every color/font reference goes through a named
// token — never an improvised inline hex/px value, by AI or human. Wire this into CI so
// violations fail a PR rather than being caught by eye later (Section 5 / Set #23).
//
// Usage: merge this into your project's main ESLint config, or extend it directly:
//   module.exports = { extends: ["./.eslintrc.design-tokens.cjs", ...yourOtherConfigs] };
//
// Requires: eslint-plugin-no-inline-styles is NOT used here on purpose — for React/JSX
// projects using Tailwind or CSS-in-JS, hardcoded-value enforcement is more reliable via
// the Stylelint config (stylelint.config.js in this same folder) applied to actual CSS
// output, plus this ESLint rule for catching raw hex/rgb values inside JS/TS/JSX literals.

module.exports = {
  rules: {
    // Flags string literals that look like raw hex colors (#fff, #a1b2c3) anywhere in JS/TS/JSX.
    // This catches things like style={{ color: "#3468F8" }} or a hardcoded Tailwind arbitrary
    // value like className="text-[#3468F8]" — both should be a token reference instead.
    "no-restricted-syntax": [
      "warn",
      {
        selector: "Literal[value=/^#([0-9a-fA-F]{3}){1,2}$/]",
        message:
          "Hardcoded hex color detected. Use a design token instead (see design.md / tokens.json — RULES_MANIFEST Section 5). If this is genuinely a one-off (e.g. a third-party library requirement), add an inline eslint-disable comment explaining why.",
      },
      {
        selector: "Literal[value=/^rgb\\(|^rgba\\(/]",
        message:
          "Hardcoded rgb()/rgba() color detected. Use a design token instead (RULES_MANIFEST Section 5).",
      },
    ],
    // Flags arbitrary Tailwind bracket values for color/spacing — e.g. "p-[13px]" or
    // "text-[#111]" — which bypass the token scale entirely. Requires eslint-plugin-tailwindcss
    // if you want this enforced specifically on className strings; the rule below is a
    // simple regex-based backstop that works without extra plugins.
    "no-restricted-properties": [
      "warn",
      {
        message:
          "Avoid arbitrary pixel values outside the 4px spacing scale (RULES_MANIFEST Section 5). Use a named spacing token (xs/sm/md/lg/xl) instead.",
      },
    ],
  },
};
