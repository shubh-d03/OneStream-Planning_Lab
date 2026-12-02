# Design system

## Brand and type

Use the bundled [BISP logo](assets/brand/bisp-logo.png) on the dashboard landing, sidebar, completion summary and print header. Keep intrinsic aspect ratio, original colours and pixel content. The mark uses a white surface in both themes. In collapsed navigation the full image is 60 px wide within the home control. Give the control the accessible name “BISP Trainings home”. When the image repeats adjacent BISP text, use empty alternative text.

Use the bundled Inter variable font for interface and reading text and JetBrains Mono for code, financial calculator output and identifiers. Fallbacks are Segoe UI and Consolas. Body text is 16 px at a 1.65 line height, with a reading measure near 68 characters. Page titles are 28–32 px and the dashboard identity is up to 36 px. Section headings are 22–24 px, subheadings 18 px and supporting metadata 12–13 px. Use tabular numerals for progress and finance totals.

## Tokens

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--nav` | `#14253D` | `#14253D` | Course navigation. |
| `--background` / `--surface` | `#F5F7FB` / `#FFFFFF` | `#111B2A` / `#182538` | Workspace and cards. |
| `--heading` / `--text` / `--muted` | `#14253D` / `#334155` / `#56667D` | `#F4F7FF` / `#D8E1EE` / `#B0BFD3` | Headings, primary body text and supporting text. |
| `--primary` / `--link` | `#2563EB` / `#1D4FB5` | `#9BBCFD` / `#A8C8FF` | Primary action, light-surface focus indicator and links. |
| `--explore` / `--implement` | `#6D28D9` / `#08766C` | `#D2B7FF` / `#92E3D7` | Simulation and sandbox-practice accents. |
| `--success` / `--warning` / `--error` | `#14733A` / `#98500B` / `#B91C1C` | `#8EE6A8` / `#FFD38B` / `#FFACAC` | Text and borders with matching tinted surfaces. |
| `--border` / `--control-border` | `#E2E8F0` / `#75849B` | `#34455D` / `#879BB8` | Separators and essential control boundaries. |

<<<<<<< HEAD
Use 8 px as the spacing unit, 4 px for tight spacing, and 8, 12 and 16 px corner radii. The [stylesheet](styles/app.css) defines both palettes and tint values. Review shared controls on their course pages using [the browser audit](scripts/audit-browser.mjs).
=======
Use 8 px as the spacing unit, 4 px for tight spacing, and 8, 12 and 16 px corner radii. The [stylesheet](styles/app.css) defines both palettes and tint values. The direct `#/components` route remains available for internal checks of shared patterns.
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398

## Layout and interaction

- Use a 264 px expanded sidebar at wide sizes, a 236 px sidebar through compact desktop, and a 76 px collapsed rail for split-screen use. At 840 px and below the sidebar becomes a keyboard-contained drawer. At 1200 px and below the chapter contents move into an inline disclosure.
- Use distinct text labels for Learn, Explore and Implement. Label Explore interactions “Conceptual simulation”. The “Where to practise” callout lists the exact browser or instructor-approved OneStream path for that exercise.
- Use native buttons, links, form elements and disclosure. Aim for 44 px touch targets, clearly visible keyboard focus and meaningful landmarks. Give tables captions, headings, explicit currency and a labelled scroll container when needed. Provide accessible summaries for diagrams and keyboard alternatives to drag or hover.
- Use text and iconography alongside colour for success, errors, scoring and favourable or unfavourable variance. Announce saved state and quiz or simulation results without moving focus unnecessarily. Respect reduced-motion preferences.
- Keep ordered exercise steps trackable in place. Give interactive grids local scrolling, named row and column headers, and a text result for any activated cell. Put authored conceptual diagrams in the image enlargement dialog with a readable equivalent in the chapter.
- Print the heading, chapter narrative, exercise steps, figure captions, verification criteria and source references. The Day 1 simulation prints a worked example. On mobile the planning diagram becomes a readable ordered flow, with the full illustration available in the enlargement dialog.
- Target WCAG 2.2 AA. Confirm contrast, focus and assistive technology behaviour on the built views before release.
