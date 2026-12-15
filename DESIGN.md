# Design system — Aula Inteligente Demo

This document adapts the design-engineering principles from [emilkowalski/skills](https://github.com/emilkowalski/skills) for this repository. Upstream project is MIT-licensed; see its license and source for the complete skills. This file is project-specific guidance, not a verbatim copy.

## Product direction

- Build a calm, confident teaching workspace: clear hierarchy, high information density without visual noise.
- Prioritize legibility, predictable navigation, accessible controls, and fast feedback over decorative effects.
- Keep the demo self-contained and lightweight. Do not add a framework or animation dependency for a small interaction.
- Label all sample students, metrics, evidence, and AI responses as illustrative. Never imply that demo data is connected to SEP, a school system, or a real AI service.

## Interaction and motion

1. Decide whether motion is useful before implementing it. Valid purposes: feedback, state indication, spatial continuity, preventing abrupt content changes, or explaining a feature.
2. Do not animate frequent or keyboard-triggered actions. Keep common UI transitions subtle and quick.
3. Prefer CSS transitions for simple hover, pressed, and state changes. Use WAAPI or a library only when the interaction genuinely needs programmatic control.
4. Animate `transform` and `opacity` where possible. Avoid animating layout properties such as width, height, margin, and padding.
5. Never use `transition: all`, `scale(0)` entrances, or `ease-in` for UI entrances. Use explicit properties and a responsive ease-out curve.
6. Keep ordinary UI motion under 300ms. Use longer durations only for a clear reason, such as a modal or explanatory sequence.
7. Make interactive motion interruptible. Prefer transitions over keyframes for rapidly toggled controls.
8. Add `prefers-reduced-motion` support to every meaningful motion pattern.
9. Gate hover-only effects with `@media (hover: hover) and (pointer: fine)`.
10. Avoid constant ambient movement, animated counters, and motion that competes with reading lesson plans or assessment data.

Suggested tokens:
```css
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --duration-fast: 140ms;
  --duration-ui: 200ms;
}
```

### Motion enhancement selected

- The demo uses the framework-free JavaScript API from [Motion](https://github.com/motiondivision/motion) only for brief staggered entrances of the active panel's existing cards and summary metrics.
- Motion is loaded as an optional, version-pinned ESM dependency from jsDelivr. If the CDN is unavailable, the module fails safely and the existing CSS transitions remain the fallback.
- Do not use Motion to change application state, grading, navigation logic, form behavior, data, or DOM structure.
- Do not add Anime.js, Shifty, Ola, Lottie, Konva, Two.js, Remotion, Motion Canvas, Manim, Blender, Lume, TweenJS, or gifenc unless a future, specific product requirement justifies that tool.
- Keep the reduced-motion preference authoritative; skip programmatic animation when it is enabled.

## Mobile and responsive behavior

- Include `viewport-fit=cover` when using safe-area insets.
- Use `100dvh` for app-shell layouts; do not rely on `100vh` for bottom-pinned controls.
- Inputs, selects, and textareas must be at least 16px to prevent iOS focus zoom.
- Give touch targets comfortable dimensions and use `touch-action: manipulation` on controls.
- Do not depend on hover to reveal essential actions.
- Account for `env(safe-area-inset-*)` on fixed navigation and bottom actions.
- Test at 320px width, tablet width, desktop width, and with the mobile keyboard open.
- Real-device Safari testing is required before claiming iOS behavior is verified.

## Accessibility

- Use semantic buttons, links, labels, headings, and form controls.
- Preserve visible keyboard focus. Never communicate status by color alone.
- Ensure contrast for text and muted labels; support zoom and text wrapping.
- Announce important dynamic feedback with an appropriate live region.
- Respect reduced motion and do not trap keyboard focus in hidden UI.

## Data resilience

- Test empty states, one-item states, long Spanish names, accents, long group names, large counts, missing optional fields, and lengthy evidence filenames.
- Use `min-width: 0` in flex/grid text columns and `overflow-wrap: anywhere` for unbreakable identifiers.
- Use tabular numerals for comparable metrics.
- Do not truncate grades, dates, counts, or other values users must compare.
- Every truncated value must remain discoverable in a detail view or accessible label.

## Performance budget

- Keep the demo framework-free unless the project requirements change.
- Avoid unnecessary dependencies, large animation bundles, layout thrashing, and repeated DOM reads/writes.
- Prefer native scrolling and CSS scroll-snap over custom drag logic.
- Verify on a mid-range mobile device; desktop smoothness alone is not proof.
- Use `will-change` only after measuring a real compositing issue.

## Review checklist

Before merging a UI change:
- [ ] Does every animation have a user-facing purpose?
- [ ] Are common actions immediate and keyboard interactions unanimated?
- [ ] Are transitions explicit, short, interruptible, and reduced-motion aware?
- [ ] Does the layout work at 320px and at desktop widths?
- [ ] Can long Spanish text, accents, empty data, and large values render safely?
- [ ] Are touch controls usable without hover?
- [ ] Are sample data and simulated features clearly identified as demo-only?
- [ ] Have claims about real-device behavior been verified on hardware?

## Upstream references

- [Emil Kowalski — Skills for Designers and Engineers](https://github.com/emilkowalski/skills)
- [Design engineering](https://aiforui.dev/skills/emil-design-eng)
- [Animate](https://aiforui.dev/skills/animate)
- [Animation performance](https://aiforui.dev/skills/animation-performance)
- [Mobile native](https://aiforui.dev/skills/mobile-native)
- [Break UI](https://aiforui.dev/skills/break-ui)
- [Review animations](https://aiforui.dev/skills/review-animations)


## Data resilience checks (adapted from `break-ui`)

Run these checks on the demo UI before accepting a visual change. Use synthetic data only:
- A student or group name with 80–120 characters, accents, hyphens, and multiple surnames.
- An empty class, one student, and a class with a large roster.
- Very large grade/attendance counts, decimal values, zero values, and missing optional fields.
- A very long uploaded filename and a long evidence excerpt with no spaces.
- Empty activity title/instructions and very long Spanish instructions.
- Narrow viewport (320px), tablet, desktop, keyboard-only navigation, and mobile keyboard open.

Expected result: no horizontal page overflow, clipped critical values, overlapped buttons, broken focus order, or unreadable grade figures. Tables may scroll within their own wrapper; critical grades and dates must remain fully discoverable. These are manual verification cases, not claims that every case has already been browser-tested.

## UI micro-interactions

- Comparable numeric metrics use tabular numerals to prevent visual jitter.
- Buttons use a small pressed response (97% scale) and retain a visible focus ring.
- Text-heavy cards and grid/flex children allow long Spanish values to wrap rather than force page-wide overflow.
- Hover polish is restricted to devices that actually support hover; touch users receive immediate tap feedback.
- These details must remain disabled or effectively instantaneous under reduced-motion preferences.


### Lottie welcome accent

- A small Lottie animation is used only as a decorative accent beside the home-panel introduction.
- The animation JSON is stored locally in `assets/aula-welcome.json`; the optional, version-pinned Lottie player is dynamically imported only when the element exists and reduced motion is not requested.
- The static inline SVG remains visible if the player CDN is unavailable, the device is offline, or reduced motion is enabled.
- Keep the animation compact and non-interactive. Do not use it for grading, attendance, navigation, or status communication.
