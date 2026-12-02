# Project specification

**OneStream Fundamentals & Financial Planning Lab** is an independent BISP Trainings educational resource for instructor-led and self-paced foundation training. It provides 30 one-hour sessions across six weeks, with practical exercises and reusable implementation references. Course completion is a BISP learning record and confers no OneStream certification.

## Phase 00 scope

Establish the curriculum, model, architecture, instructional and QA contracts, source register and asset provenance. Phase 01 will introduce the first usable vertical slice. The complete learning content and live sandbox build belong to subsequent phases.

## Learner workspace

| Area | Purpose |
| --- | --- |
| Dashboard and Start Here | Resume a chapter, see course progress, understand the three modes and check sandbox readiness. |
| Six modules and thirty days | Switch among Learn, Explore and Implement. Complete exercises and chapter knowledge checks with accessible feedback. |
| Module reviews and capstone | Revisit key decisions and carry the Nova implementation from assumptions to review and reconciliation. |
| Resources and glossary | Find printable job aids, portable sample data and clear definitions. |
| Troubleshooting | Filter by symptom, likely cause, scope check, fix and recovery. |
| Progress and completion | Review completion, quizzes, checklists, bookmarks and notes, and carry progress between browsers via export and import. |

Use **Learn** for the concept and its business context, **Explore** for visibly labelled HTML simulations and **Implement** for work in the authorised OneStream sandbox. Use the [chapter template](CHAPTER_TEMPLATE.md) for the required learner evidence and feedback.

## Static architecture

| Path | Responsibility |
| --- | --- |
| `index.html` | Semantic document, skip link, navigation, route outlet and fallback launch guidance. |
| `styles/` | Shared tokens, base styles, components, responsive layouts and print styles. |
| `src/app.js`, `src/routes.js` | ES module startup and allowlisted hash routing. Set document title, current navigation state and route focus. |
| `src/ui/`, `src/simulations/` | Chapter rendering, quiz and checklist components, and independent simulations with reset and accessible result summaries. |
| `src/progress/`, `src/search/` | Validate, persist and transfer learner state. Build a local keyword index from bundled chapter, glossary, troubleshooting and resource metadata. |
| `content/` | Course and chapter manifests, one module directory per week with one data module per day, plus glossary, resources and troubleshooting. Render structured content as DOM nodes. |
| `content/course-settings.js` | Training server and client versions, approved client types and environment readiness. Initial values are unconfirmed. No endpoints, credentials or learner data. |
| `assets/`, `resources/` | Original branding and approved visuals, plus versioned downloadable worksheets, CSVs and job aids. |
| `sw.js` | Same-origin offline cache for the released shell, content and resources. |

Use semantic HTML, CSS and native JavaScript with static assets. Serve over loopback HTTP or static HTTPS. Hash routes use relative assets for hosting under a subpath without rewrites. Start with `#/dashboard`, `#/start`, `#/module/m01`, `#/chapter/d01`, `#/capstone`, `#/resources`, `#/glossary`, `#/troubleshooting` and `#/progress`. Unknown hashes have a dashboard fallback. Every curriculum day has a stable route, and routes awaiting content show their plan and module context.

Bundle Inter and JetBrains Mono with their licenses, all runtime assets and the search corpus. The service worker uses a release-specific offline cache. An empty cache needs one successful launch. Bump the cache name in `sw.js` when releasing changes to bundled files and keep its file list current. Activation retires older caches using this app's prefix. Official reference links require connectivity.

## Progress contract

- Use an origin-scoped local storage key `bisp.onestreamLab.progress`. The JSON envelope contains `schemaVersion: 1`, `courseId: "bisp-onestream-foundations"`, and learner state. State contains `lastRoute` as the last active chapter ID, chapter completion timestamps, bookmarked chapter IDs, per-chapter notes, exercise checklist state by item ID, best score and attempts by assessment ID, and capstone rubric state.
- Course recognition reports chapter completion, the final assessment attempt and the capstone submission separately. The optional version 1 `capstoneProject` record stores mode, milestone evidence and observations, handover notes and the entered instructor review. Task IDs, prerequisites and validation checks use the existing checklist map. The reserved legacy `capstone` scores remain readable and do not convert into the new 100-point rubric. Browser checks and instructor review scores remain independent. Keep the suggested threshold advisory and all learning routes available.
- Export the versioned envelope as JSON. Validate supported schema, course ID, known ID format, types and bounded input before proposing a whole-state restore. Keep the prior state if validation, cancellation or persistence fails. Introduce explicit migrations before shipping a breaking schema change.
- Render note and import text without HTML interpolation. If storage is unavailable, allow temporary in-session use, show the persistence status and offer an export. Learner state belongs to that browser origin. The portal sends no data elsewhere.
- Before a routine update or export, read the latest valid saved record so work saved by another tab on the same origin is included. Restore and confirmed reset intentionally replace the saved record. Open views refresh their record when navigating. Edits to the same field use the latest saved edit.
- Confirm reset in Settings before replacing the local learner record with an empty version 1 record. Preserve the active record when cancellation or a storage error prevents reset.

## Release and validation

- **Phase 01** delivers the local and static launch path, design tokens, responsive shell, dashboard, Start Here, a representative Day 1 chapter, local search and progress, and an offline, print and download smoke test.
- **Phase 02** delivers the complete Start Here orientation and Days 4 and 12 as reference lessons, including trackable guided and independent exercises, browser rehearsals and immediate formative feedback.
- **Phase 03** completes Module 1, including all five lessons, metadata resources, a review and a completion record derived from the five chapters and the module checklist.
- **Phase 04** completes Module 2 with five lessons, a role-based workflow rehearsal, persistent module review and a configuration and recovery handoff for Module 3.
- **Phase 08** completes the 30 chapters, adds the representative course assessment and provides a capstone entry point at `#/capstone`.
- **Phase 09** extends the stable route with the six required milestones, learner evidence, optional extension, expandable reference solution, 100-point instructor rubric and printable BISP Trainings completion record.
- **Phase 10** provides the downloadable resource catalog, per-chapter links, glossary and troubleshooting centre, contextual local-search previews and the full learner progress controls. Files that can be used in a live import must name the verified configuration and authorised scope.
<<<<<<< HEAD
- **Phase 12** distributes the v1.0 browser lab with the allowlisted offline assets, four standalone release guides and the loopback launcher. Keep source governance and QA evidence with the project. Verify the ZIP by extracting it and launching its own server.
=======
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
- **Subsequent phases** add instructional modules in batches, fixture exports, reference material and capstone assessment. Check each day against the published syllabus, source scope and numeric model. Extend the two reference lessons in place.
- **Browser acceptance** covers keyboard and focus, narrow and wide layouts, navigation and refresh, search, quizzes, notes, checklists, progress import/export, print, resource downloads and warm offline use.
- **OneStream acceptance** requires instructor evidence from the confirmed sandbox for navigation, metadata, write scope, workflow, calculation, reconciliation, recovery and Add-In operations. This gate applies to release of executable instructions.
