# Repository instructions — Aula Inteligente Demo

Read `DESIGN.md` before changing UI, interactions, animations, or responsive behavior.

## Project constraints
- This is an independent, static HTML/CSS/JavaScript prototype.
- Preserve the no-build, low-dependency approach unless the user explicitly approves a stack change.
- Do not connect real student records, school systems, authentication, storage, or AI services without explicit approval.
- All names, metrics, grades, evidence, and AI outputs must remain clearly illustrative.
- Keep the original `aula-inteligente-web` repository untouched; this repository is the sandbox.

## Implementation rules
- Match the existing code style and edit the smallest necessary surface.
- Use semantic HTML and accessible labels/focus states.
- Follow the motion, mobile, performance, and data-resilience standards in `DESIGN.md`.
- Do not add libraries that duplicate existing functionality. Prefer CSS and browser APIs. The user has explicitly approved a selective motion-library enhancement: Motion's framework-free API is the only approved external animation dependency, loaded progressively with a CSS fallback. Do not add the other listed libraries without a concrete feature requirement.
- Keep external CDN use minimal and provide a graceful fallback when possible.
- Do not claim that a feature works with a backend unless it is actually connected and tested.

## Validation
- Check JavaScript syntax and broken references after edits.
- Verify navigation and every visible interactive control.
- Review responsive behavior at 320px, tablet, and desktop widths.
- Check reduced-motion behavior, keyboard navigation, empty states, and long Spanish text.
- Distinguish code inspection from browser/device verification in the final report.


- Apply the Emil Kowalski design-engineering guidance selectively: tabular numerals for comparable values, precise short interaction feedback, robust long-text wrapping, and synthetic-data stress tests. Do not add the upstream skills repository as a runtime dependency.
- For layout changes, test synthetic edge cases: empty/one/large rosters, very long Spanish names and filenames, large or missing values, and 320px viewport. Do not change grading or attendance behavior to make a visual test pass.


## Lottie welcome accent

The home-panel welcome animation is decorative only. Keep its JSON local, preserve the static SVG fallback, skip player loading when `prefers-reduced-motion: reduce` is active, and never connect animation state to academic logic.
