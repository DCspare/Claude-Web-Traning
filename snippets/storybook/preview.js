// .storybook/preview.js
// Global decorators/parameters — wires in the project's actual design tokens so every
// story renders using real CSS custom properties, not Storybook's defaults.

import "../src/styles/tokens.css"; // adjust path to wherever Style Dictionary emits your CSS tokens

/** @type {import('@storybook/react').Preview} */
const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // Responsive breakpoints matching RULES_MANIFEST Section 4's test set
    viewport: {
      viewports: {
        smallMobile: { name: "Small Mobile (~375px)", styles: { width: "375px", height: "667px" } },
        largeMobile: { name: "Large Mobile (~430px)", styles: { width: "430px", height: "900px" } },
        tablet: { name: "Tablet (~768px)", styles: { width: "768px", height: "1024px" } },
        laptop: { name: "Small Laptop (~1280px)", styles: { width: "1280px", height: "800px" } },
        desktop: { name: "Desktop (~1440px)", styles: { width: "1440px", height: "900px" } },
      },
    },
    a11y: {
      // Accessibility checks run automatically per story — RULES_MANIFEST Section 2 / Set #22
      config: {},
      options: { checks: { "color-contrast": { options: { noScroll: true } } } },
    },
  },
};
export default preview;
