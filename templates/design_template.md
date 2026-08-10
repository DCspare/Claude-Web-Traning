# Design System (DESIGN.md)
> Structure based on the 9-section pattern found across real production design systems. This is the closed rule system a coding agent (or human) should read before styling anything.

## 1. Typography
- Primary font: *display face*
- Fallback stack: *system fallbacks*
- Body font (if different from display — should usually be different, see manifest Section 5): *font*
- Type scale: *e.g. Display / H1 / H2 / Body / Label sizes, per breakpoint if they differ*

## 2. Color Tokens
*Named semantic tokens, not raw hex. One anchor hue + one accent (manifest Section 5), accent under ~5% of visual weight.*
| Token | Value | Usage |
|---|---|---|
| `--color-primary` | | |
| `--color-accent` | | |
| `--color-surface` | | |
| `--color-surface-dark` | | |
| `--color-text` | | |
| `--color-error` / `--color-success` | | *semantic status colors — meaning must never flip across screens (manifest Section 8)* |

## 3. Spacing Scale
*Base-unit driven (4px multiples), named steps: xxs / xs / sm / md / lg / xl / xxl / section.*

## 4. Border Radius / Geometry
*Pick one geometry language and state WHY (pill vs. rectangle, sharp vs. rounded — ties to brand personality, manifest Section 9).*

## 5. Component Specs
*Buttons/cards/inputs — exact padding/type/border per variant. Every interactive component needs all 8 states (manifest Section 5): default, hover, focus-visible, active, disabled, loading, error, success.*

## 6. Section/Page Rhythm Rules
*How do sections alternate down a page (e.g. never repeat the same surface color twice in a row)?*

## 7. "Don't" Rules
*Explicit brand guardrails — what should NEVER be done in this project's UI.*

## 8. Responsive Behavior Spec
*Named behavior per breakpoint, not just "it reflows" — reference the six breakpoints from manifest Section 4.*

## 9. Icon & Accessibility Notes
*Which icon library (manifest Section 9/13), any known accessibility trade-offs made deliberately (and why).*

---
*This file is the single source of truth for visual decisions — if code doesn't match this file, the code is wrong, not the other way around.*
