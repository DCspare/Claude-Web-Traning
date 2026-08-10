/* stylelint.config.js
 * Enforces RULES_MANIFEST.md Section 5: every color/spacing value must come from a token
 * (CSS custom property), never an improvised hardcoded value. This is the primary enforcement
 * layer for actual CSS output — pair with eslintrc.design-tokens.cjs for JS/JSX literals.
 *
 * Requires: npm install -D stylelint stylelint-declaration-strict-value
 * (a real, generic, non-brand-specific plugin — see resources_reference_library.md Section 6/10)
 *
 * Usage: place at project root, run `npx stylelint "**\/*.css"` (wire into CI per Section 12/23)
 */
module.exports = {
  plugins: ["stylelint-declaration-strict-value"],
  rules: {
    // Require CSS custom properties (var(--token-name)) for these properties instead of
    // hardcoded literal values. Extend this list as your token system covers more properties.
    "scale-unlimited/declaration-strict-value": [
      ["color", "background-color", "border-color", "fill", "stroke"],
      {
        ignoreValues: ["transparent", "inherit", "currentColor", "none"],
        message:
          "Use a design token (var(--color-*)) instead of a hardcoded color value — RULES_MANIFEST Section 5.",
      },
    ],
    // Flag arbitrary pixel spacing values that aren't multiples of the 4px scale.
    "unit-disallowed-list": [
      ["px"],
      {
        ignoreProperties: {
          px: ["/^border/", "/^outline/", "font-size", "line-height"], // borders/outlines/type sizes are commonly px-exact by design
        },
        message: "Prefer spacing tokens (var(--space-*)) over raw px values for layout spacing — RULES_MANIFEST Section 5.",
      },
    ],
    // Animate only transform/opacity — never top/left/margin/width/height (RULES_MANIFEST
    // Section 3 CWV rule). This is a soft reminder rule; full enforcement needs a custom
    // plugin, but flagging transition-property misuse catches the most common mistake.
    "declaration-property-value-disallowed-list": {
      "transition-property": ["/^(top|left|right|bottom|margin|width|height)$/"],
    },
  },
};
