// Button.stories.jsx — EXAMPLE demonstrating the mandatory 8-state pattern from
// RULES_MANIFEST.md Section 5 (Hallmark discipline, Set #10): every interactive component
// needs default, hover, focus-visible, active, disabled, loading, error, and success states
// explicitly authored — not left to "it'll probably look fine."
//
// This is a TEMPLATE/EXAMPLE file — replace the Button import with your actual component,
// and repeat this same 8-story pattern for every interactive component in the project
// (inputs, cards, modals, dropdowns, etc.), not just buttons.

import Button from "../src/components/Button"; // adjust import path

export default {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
};

// 1. Default
export const Default = { args: { children: "Continue" } };

// 2. Hover — Storybook can't force a real :hover pseudo-class in a static story;
// document the intended hover state via a decorator/className override or a visual
// regression snapshot (Chromatic) rather than skipping it.
export const Hover = {
  args: { children: "Continue", className: "force-hover-state" }, // project-specific hook
};

// 3. Focus-visible — same caveat as hover; verify manually via keyboard Tab in the
// Storybook canvas, or via an interaction test (play function) below.
export const FocusVisible = {
  args: { children: "Continue" },
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector("button");
    button?.focus();
  },
};

// 4. Active/Pressed
export const Active = { args: { children: "Continue", className: "force-active-state" } };

// 5. Disabled
export const Disabled = { args: { children: "Continue", disabled: true } };

// 6. Loading — never just a bare spinner with no label (RULES_MANIFEST Section 7 microcopy rule)
export const Loading = { args: { children: "Saving…", loading: true, disabled: true } };

// 7. Error
export const ErrorState = { args: { children: "Try Again", variant: "error" } };

// 8. Success
export const Success = { args: { children: "Saved", variant: "success" } };
