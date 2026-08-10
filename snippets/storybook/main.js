// .storybook/main.js
// Starter Storybook config per RULES_MANIFEST.md Section 5 / Set #23.
// Install: npx storybook@latest init  (then replace generated main.js/preview.js with these)
// Key addons wired in: Docs (auto-gen from types), Accessibility (ties to Section 2/Set #22),
// Viewport (ties to Section 4 responsiveness), Interactions (behavioral tests in CI).

/** @type {import('@storybook/react-vite').StorybookConfig} */
const config = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|ts|tsx)"],
  addons: [
    "@storybook/addon-essentials",       // includes Docs, Controls, Viewport, Backgrounds
    "@storybook/addon-a11y",             // accessibility checks per story — RULES_MANIFEST Section 2
    "@storybook/addon-interactions",     // behavioral/interaction tests
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  docs: {
    autodocs: "tag",
  },
};
export default config;
