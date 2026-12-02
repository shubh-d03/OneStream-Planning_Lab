# Quality assurance log

<<<<<<< HEAD
## Phase 12 · 2026-12-02 · Release v1.0

### Release scope and consistency

- Compared the release with the Phase 11 acceptance record. Retained the six modules, thirty chapters, 150 chapter questions, six module reviews, capstone, progress tools and 29 downloadable training resources. Removed the internal component preview and obsolete lesson placeholders. Shared the quiz recording logic and retained the existing version 1 learner data keys.
- Verified references for all 31 compact, accessible SVG illustrations, the bundled fonts and their licenses. Confirmed the BISP logo is 1057 × 531 and byte-identical to BRAND-01. No separate uploaded logo was available to compare. Original illustration semantics and asset paths are preserved.
- Shipped four standalone guides, the Windows launcher and the dependency-free terminal launcher. The named folder and ZIP contain only release material. Source specifications, QA and test scripts stay in the project.

### Correction and archive verification

The first extracted copy loaded online and passed the main learner tasks. The offline test exposed two omitted font-license files, whose uppercase names were excluded by the packaging filter. The missing files prevented service-worker installation. Corrected the filter, added explicit font-license inclusion checks and an HTTP preflight for the full cache manifest, rebuilt and extracted the ZIP, then reran the complete suite.

The final archive contains 151 files and is 618,400 bytes. The extracted files matched the package allowlist and source bytes. The SHA-256 checksum matches the adjacent checksum file. All 31 automated tests passed with the extracted path enabled.

### Packaged smoke test

- Started the server from the extracted ZIP and checked all 44 learner routes at six Chrome widths from 320 to 1440 px. Verified the original logo, 143 distinct internal links and section targets from the portal, the four guide pages, required assets and 29 exact downloads. The final sweep found no page errors, failed responses or document-level overflow.
- Retested journeys A–J, including search, representative simulations, answer feedback and retries, chapter and module completion, two-tab persistence, export and restore, final assessment, six capstone milestones, instructor rubric and print. Verified offline reload, the Excel download and learner guide after cache activation.
- Verified the Windows launcher on port 8000 and the terminal command on port 8012. Direct opening of `index.html` displayed launch help. The four guides passed reflow checks at 320 and 1440 px. Also verified the packaged chapter and offline guide under a static loopback subpath. No external hosting deployment was performed.

### Release decision

Accept v1.0 for distribution as a browser training and rehearsal lab. The instructor verifies the installed OneStream platform and Add-In, prepared Nova objects and permissions, native metadata extract, January parser and replacement footprint, write scope, independent readbacks and recovery before live exercises. Approved Nova screenshots, screen-reader coverage across browsers and physical-device testing remain open.

=======
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
## Phase 11 · 2026-12-02

### Approach and acceptance

Compared the original syllabus and phase briefs with all 30 structured lesson records, rendered chapters, six module reviews and the capstone. Acceptance for the browser release required complete course coverage, a runnable local journey from Start Here to the completion summary, verified financial anchors, usable desktop and 320 px layouts and an explicit live-delivery decision. The [coverage matrix](CURRICULUM_COVERAGE.md) records the topic, practice time and evidence for each lesson.

### Correction cycles

| Cycle | Severity and observed issue | Correction and retest |
| --- | --- | --- |
| 1 | **P0** An older open tab wrote its entire prior learner record when saving a new field, losing the other tab’s work. **P2** Browser-only practice appeared under a callout instructing learners to switch to OneStream. | Routine writes and exports now read the latest valid saved record first. A two-store regression and two-tab Chrome journey retained both notes through reload. Optional work is collapsed and timed separately. A neutral location callout preserves each exercise’s actual working location and access rules. |
| 2 | **P2** Day 25 overflowed at 320 px. After returning to the base chapter, the contents list could still identify the old subsection as current. **P2** Skip navigation focused a container, and finishing a quiz disabled the focused submit control. | Constrained the field grid and chart labels. Cleared stale section state and sent route focus to the destination heading and submitted-quiz focus to the result. Retested six widths, Back and Forward, direct section links, keyboard operation, quiz feedback and print. |
| 3 | **P1** Several official deep links redirected to the vendor’s sign-in or page-unavailable response. **P2** Day 23 did not consistently direct diagnostics to a separate staging copy. Day 29 offered a new full import within the required 40-minute block. | Updated flagged chapter references to official PDFs or versioned alternatives and kept source-specific instructions scoped. Day 23 now separates the diagnostic and load copies. Day 29 reads prepared January evidence and leaves a fresh run optional. Retested scope and validation simulations, downloads, capstone and local navigation. |

### Curriculum and beginner experience

- All six modules, 30 chapters, 150 chapter questions and six module reviews passed the structure and timing checks. Every lesson includes visual and textual instruction, a practical exercise, explicit scope, expected results, checks and recovery. Every lesson also has an independent practice task. Optional tasks are outside the hour. Reconciled the 30 chapter titles with the original brief.
- Clarified the terms cube and entity on Day 1, made the source-value checkpoint explicit, and wrote out the direction of each fixed exchange rate on Day 28. Day 29 reuses Day 23 results. Course setup and recovery preparation remain instructor tasks outside the scheduled learner workload.

### OneStream technical verification

- Reviewed the vendor’s documentation for dimensions and alternate relationships, cube and workflow data units, scenarios and cube assignments, profile roles, reporting and form controls, member filters, prompts, substitution variables, scoped copy, import and validation, dynamic formulas, dashboards, Quick Views, cube security, FX and migration. The chapter references and [source register](SOURCES.md) identify the editions and examples reviewed.
- Reference validation supports the taught syntax and concepts. Exact client navigation, effective role, installed parameter binding, lock state, resolved Cube View selections, load footprint, Add-In submission and recovery require the approved Nova sandbox. No live OneStream exercise was executed. The conceptual visuals are original. Approved Nova application screenshots remain pending.
- Checked the lesson references against the vendor documentation. Some versioned HTML URLs still returned a sign-in page under direct access despite exposing indexed content. The course includes official PDF or guide references for the affected areas. The vendor controls those external URLs.

### Browser, accessibility and print

- Chrome exercised 45 page routes at 1440, 1024, 768, 600, 390 and 320 CSS px. Verified 147 distinct local links or section targets and 29 exact downloads. Inspected the dashboard, lesson and capstone views, tables, code, compact navigation and print. Observed no unexpected console errors, failed asset responses, document-level horizontal overflow or external learner requests on the final route sweep.
- Journeys A–J passed. They cover new learner orientation, simulation and passed practical quiz, reopening and resuming, search and browser history, wrong answer and retry, resource download, progress transfer and reset, all six capstone milestones and its rubric, split-screen and narrow mobile layout. Also exercised positive and blocked scenario copy, clean and unmapped staging, clipboard, theme, warm offline and final assessment.
- Checked document headings, form names, text alternatives, visible focus, keyboard activation, dialog focus return, semantic table headers, alert feedback, reduced motion and representative foreground/background contrast in both themes. The original logo SHA-256 still matches [the asset manifest](ASSET_MANIFEST.md). The printed lesson and capstone PDFs retained branding and required content. Private lesson notes and screen-only controls were excluded.
- The accessibility pass targets WCAG 2.2 AA behaviours. It does not establish conformance. Physical-device testing and screen-reader coverage across engines remain open.

### Financial validation and reliability

- All 29 automated tests passed. The original fixture comparisons and the expanded boundary tests cover revenue and growth, fixed and variable cost, staffing, depreciation, working capital, cash and balance sheet, forecast cutover and horizon, variance and FX. Browser allocation checks covered zero, one cent, grouped and maximum values, invalid precision, negatives and mismatched grouping. Sums reconciled to the cent.
- Independently checked the July Budget baseline of 60,000 USD revenue, 67,000 USD cash and 123,800 USD on both sides of the balance sheet. The 51 USD capstone probe gives 61,200 USD revenue, 67,600 USD cash, 125,000 USD on both sides and +1.96% against the revised Budget. Also checked 726,600 USD at the March fixed-year cutover and 98,838 USD in the USD translation example.
- Runtime assets, content, resources and styles total about 1.06 MB on disk. The final local Chrome retest loaded the dashboard in about 0.63 s on this host. Search indexing now waits for the first query. A local sample measured 25.5 ms for index plus first query and 1.8 ms at the 95th percentile for warm queries. Media dialog images load on demand. Route changes remove view subscriptions. Three dashboard snapshots taken after successive 54-route loops and garbage collection each showed 766 DOM nodes and 37 listeners. Offline verification used the supported loopback launch after service-worker activation.

### Release decision

Accept the HTML lab for browser rehearsal and instructor review. Live delivery is conditional on version, role, native metadata, parser, write, Add-In and recovery verification and approved captures. Hold final packaging for the packaging phase with the live-delivery conditions recorded.

## Phase 10 · 2026-12-02

### Scope and acceptance

Inventoried the 21 existing files referenced by exercises, module reviews, orientation and capstone. Extended the existing shell with an offline catalog, chapter downloads, specific glossary and troubleshooting links, local search previews and progress controls. Acceptance required a working download from each of the 30 chapters, valid version 1 round trips, preserved progress on invalid or cancelled transfers, and reconciliation to the canonical model.

### Datasets, references and workbook

- Ran all 25 automated tests. The resource suite checks catalog and cache coverage, chapter and capstone links, metadata parents and shared relations, member names, business keys, period coverage, mapping pairs, and the clean and diagnostic January batches.
- Reconciled 36 baseline 2026 Actual rows, nine Q1 2027 Actual rows and 27 April–December Forecast rows. Preserved local-currency totals and verified the fixed USD translation totals. Independently matched January revenue, March-close outlook and July cash, liabilities plus equity and the restored balance sheet.
- Reopened all nine Excel tabs and compared all 351 source rows, including numeric types, with the CSVs. Reviewed the rendered sheets. Corrected whole-number display and checked the saved workbook formatting, formula and worksheet structure. The workbook contains review data.
- Reviewed examples against the OneStream sources recorded in [SOURCES.md](SOURCES.md). Verified member expansion patterns and percentage points against versioned documentation. Browser exercises and worksheets were verified locally. Live execution, the installed parser and the D06 metadata artifact still require the instructor’s sandbox.

### Browser, accessibility and learner utilities

- Chrome exercised 30 chapter routes and checked the contents of all 29 downloads byte for byte. Checked XLSX media type, the three combined library filters, a query matching a real exercise step, result previews, glossary deep links and troubleshooting-to-chapter links.
- Tested chapter and exercise completion, bookmark and safe-text notes, quiz feedback and retry, Continue Learning, module review, capstone progress, export, invalid and cancelled restore, reset cancellation and confirmed reset. Reloaded after transfer. Checked that theme survives reset and that learner actions made only same-origin requests.
- Checked warm offline reload and exact CSV and XLSX downloads. Exercised resource, glossary, troubleshooting, progress and Day 23 views at 360, 390, 768, 1024 and 1440 px. Verified keyboard image enlargement and focus restoration using authored course diagrams. Checked the printed Day 4 PDF for branding, glossary and recovery text and verified private notes were excluded.
- Corrected two module assignments flagged by the catalog test, disambiguated page-search labels and removed empty-filter text found in mobile review. Retested the affected routes and confirmed the correction.

## Phase 09 · 2026-12-02

### Project model and assessment

- Checked six milestone task groups and lesson links spanning all six modules. Matched the required tasks to prior deliverables, the 40-minute Day 29 implementation and Day 30 review. Kept the extension outside the scheduled 30 hours.
- All 19 automated tests passed. Checked the seven rubric maxima and 100-point total, legacy and extended version 1 imports, bounded evidence, invalid scores and dates, and separation between checklist readiness, automated answers and instructor evidence scoring.
- Reconciled the July price probe to 61,200.00 USD revenue, 67,600.00 USD closing cash, 125,000.00 USD on both sides of the balance sheet and +1.96% Forecast minus Budget. Checked the separate January Actuals and fixed-year Forecast against the existing fixtures.

### Browser, persistence and print

- Chrome verified all 30 chapter routes, six milestone checklists, lesson links and optional hints, the closed reference solution and its readbacks, separate automated and instructor scores, score bounds, the 80-point threshold, and previous-review status after changing evidence.
- Verified persistence after reload, the Settings export and restore, literal text rendering in evidence, completion recognition and all required files online and offline. Tested the workspace at 1440, 1280, 1024, 768, 390 and 320 px. Confirmed the original logo hash.
- Reviewed desktop and mobile captures and rendered both A4 PDF pages from Chrome. The first print review found a rubric continuation overlapping the evidence heading. Changed the print layout to normal block flow, kept small tables together and added page margins. Regenerated and inspected both pages. The final print separates the scored summary and milestone notes without clipping or overlap.

### Acceptance

The local capstone workspace and training completion record passed acceptance. The browser supports recorded learner work, automatic checks and an entered instructor review. Live OneStream and Excel execution, evidence review and recovery still require the instructor’s independent verification.

## Phase 08 · 2026-12-02

### Content, dependencies and financial controls

- Checked all 30 chapter records and stable routes, six module reviews, Days 26–30 pacing and assessment IDs, model object names, linked job aids and cache paths. Verified the Module 6 content and dependency chain against the master brief, curriculum and prior course checkpoints.
- Cross-checked dashboard component and parameter behaviour, Quick View creation and worksheet submission, layered security, FX and application extract scope against [SOURCES.md](SOURCES.md). Linked official Add-In screenshots and labelled the local Quick View illustration.
- All 14 automated tests passed. Verified July Budget operating costs of 78,200.00 USD, EBIT of −18,200.00 USD and fixed-rate translated revenue of 98,838.00 USD. Independently reconciled the capstone probe to 61,200.00 USD revenue, 67,600.00 USD closing cash and 125,000.00 USD on both sides of the balance sheet. Compared the restored result to the Day 20 baseline.

### Browser review and corrections

- Chrome opened all 30 lessons and six module reviews. Verified both capstone entry links, the course search result, all five interactive examples, eight correct and incorrect troubleshooting paths, 25 scored answers, retry, optional exercise gating and completion after reload. Checked legacy version 1 progress, print fallback, earlier July and Q1 results, and all four downloadable guides online and offline.
- Reviewed desktop and mobile images and tested the five lessons and capstone entry at 1440, 1280, 1024, 768 and 390 px. The first structural run identified a duplicate Day 27 evidence ID, which was corrected. The first mobile run exposed Day 30 overflow in the long diagnostic answer menu. Replaced it with wrapping radio options and contained the scenario selector. The final browser run passed, including a 320 px Day 30 check and keyboard selection. No console errors were reported and the original logo hash matched.

### Acceptance and Phase 09 handoff

The local course content and capstone entry point passed acceptance. Live dashboard configuration, effective roles, currency settings, Add-In retrieval and submission, calculation and recovery remain instructor checks. The portal links to vendor screenshots. Authentic captures from the installed Nova version remain pending. Phase 09 extends the stable capstone route with the detailed workspace and rubric scoring.

## Phase 07 · 2026-12-02

### Forecast, mapping and calculations

- Verified five 60-minute chapters and 25 questions. Matched named reports, scenarios, approved copy scopes and source-to-target mappings to the model. Checked Copy Data, Stage and import, GetDataCell and variance syntax against [SOURCES.md](SOURCES.md). Retained the live build and parser verification requirements.
- Four Module 5 tests and five Module 4 tests passed. Verified the three like-for-like entity forecast series, the 726,600.00 USD NovaUSA latest estimate, the 748,800.00 USD forward example and the 727,800.00 USD July revision. Checked no-data, zero, negative and expense variance cases.
- Reconciled nine Q1 source records and each three-row normalized set by account and currency. Verified all three CSVs with a spreadsheet reader. The clean January file matches 1,050 Units at 50.00 USD and 52,500.00 USD NetRevenue. The diagnostic SKU-X file, duplicate row, wrong Workflow month, currency mismatch and inconsistent revenue all block staging validation.

### Browser review and retest

- Chrome exercised all five interactions, all 25 answers, retry, completion gating, progress after reload and the module review. All four downloads matched the local files online and offline. Checked chapter and illustration layout at 1440, 1280, 1024, 768 and 390 px. Inspected desktop and mobile captures of the forecast timeline and comparison charts. The final run reported no console errors.
- The initial run found residual horizontal scroll in Day 19’s primary asset table at 390 px. Tightened spacing for that table, added a horizontal-scroll cue to the staging table and retested. Day 19’s net PP&E now fits with the other primary columns at 390 px. Verified Day 12 and Day 20 baseline readbacks and the original logo hash.

### Live OneStream verification

Local acceptance passed. The instructor still verifies the approved copy populations, configured parser and replacement scope, sample formula results, and actual run, readback and restoration evidence in the installed build. The [recovery checkpoint](resources/forecast-integration-checkpoint.txt) carries these controls into Module 6.

## Phase 06 · 2026-12-02

### Financial model and source verification

- Matched five 60-minute chapters, 25 assessments, named Forms views and the July calculation scope to the canonical model. Reviewed standard OnePlace Forms and custom calculation references in [SOURCES.md](SOURCES.md). Confirmed the design uses a single foundation cube.
- Passed the five automated financial suites in [test-planning.mjs](scripts/test-planning.mjs). Checked the three entity revenue fixtures and all standalone schedule cases, half-cent rounding, zeroes, invalid headcount movements and the last depreciation charge. Compared cash and both sides of the balance sheet across 100 combinations of collection days, payment days and inventory.
- Independently recomputed revenue, expense, employer cost, depreciation and both July cash cases with decimal arithmetic. Calculated customer receipts and supplier payments directly to cross-check the cash-flow bridge. The canonical July closes with 67,000.00 USD cash and 123,800.00 USD on each side of the balance sheet. Imported the two CSVs for structure and numeric validation.

### Browser and corrections

- Chrome passed five viewport widths from 390 to 1440 px, all calculator interactions, validation, reset, statement disclosures, image enlargement, all 25 questions, retry, progress after reload and version 1 compatibility. Passed prior-module interactions, navigation, search, theme, print and warmed offline downloads. Checked the 88 cache paths and CSV serving.
- Visual review found net PP&E outside the first mobile view of the asset table. Moved it into the primary schedule, added an expandable gross and accumulated balance table, and tightened mobile cell padding. Restarted the existing preview and verified the CSV response. The follow-up automated Chrome run was blocked by the approval service usage limit. Windows Computer Use also stopped because it could not verify the browser URL. The final mobile layout retest remains open.

### Live OneStream verification

The browser examples and datasets were checked against the canonical inputs. Live verification still requires the instructor to provision the three additional Forms bindings, confirm the calculation scope and processing action, and verify write/readback and restoration in the installed sandbox. Record that evidence in the [integrated model and checkpoint](resources/financial-planning-checkpoint.txt).

## Phase 05 · 2026-12-02

### Content, formulas and dependencies

- Checked all five 60-minute chapter records, 25 assessment questions, form and Cube View object names, practice scopes and recovery requirements against the canonical model. Retained Day 12's chapter, exercise, step and assessment IDs.
- Checked the designer, member filters, row and column calculations, formatting, Forms binding and editability, Fill, parameters and runtime variables against [SOURCES.md](SOURCES.md). Corrected the Form Templates path to Application › Data Collection and documented version-matched confirmation of the Entity prompt.
- Verified Q1 NovaUSA revenue at 165,000.00 USD Actual and 180,000.00 USD Budget, July operating expenses at 54,000.00 USD and the three local-currency revenue results for July Budget. Verified the 74,400.00 USD annual test reconciles to 6,200.00 USD per month using the flat method. The cent-rounded even and quarter-weighted browser methods reconcile at zero, single-cent, fractional and maximum inputs.

### Browser and visual checks

- First browser run exposed missing troubleshooting data in independent practice records. Added specific recovery cues and retested the chapter routes. Reviewed mobile and desktop captures, aligned numeric columns and headings, highlighted the allocation total and added support for conventionally grouped amounts. Retested valid and malformed inputs.
- Chrome retest passed all five chapter layouts at 1440, 1280, 1024, 768 and 390 px. Verified POV, filter previews, cell trace, both formula copy controls, form access gates, allocation, three entity outputs, image enlargement and focus return, hints, all 25 quiz answers, retry, completion gating and reload persistence. Verified version 1 Day 12 progress compatibility, Module 3 completion and the Day 16 link.
- Regression-tested the Day 4 hierarchy, Day 10 workflow route, orientation, dashboard, previous module reviews, resources, settings and progress. Tested search, theme persistence and print fallback. Verified all 72 service-worker paths and the three Module 3 downloads online and after a warmed offline reload. The final run reported no console errors. Confirmed the local preview serves the updated module and the BISP asset hash still matches the manifest.

### Acceptance and live validation

Module 3 passed local portal acceptance. The live training build, exact parameter binding, effective role access, Forms write/readback, Fill availability and recovery evidence remain instructor checks. Use the [Forms validation and recovery checkpoint](resources/forms-recovery-checkpoint.txt) to verify and restore the July input scope before live Module 4 work.

## Phase 04 · 2026-12-02

### Content, dependencies and sources

- Reviewed five 60-minute schedules, all 25 questions, canonical object names and the exercises’ dependencies from D06 through D10. Verified the target description change, the forms profile/template/Cube View chain and the separate authoring copy for Module 3.
- Checked the documented metadata extract/load method and partial-application risk, Scenario and Cube settings, Workflow Profile properties, and Forms and Review tasks against [SOURCES.md](SOURCES.md). The D06 preparation table and simulation model intent. An administrator must provide the OneStream-generated, version-matched extract.
- Recomputed 60,000.00 USD July Budget, 62,400.00 USD July Forecast, 726,600.00 USD full-year outlook and the D10 exercise result of 62,500.00 USD. Checked Q1 Forecast input has no fixture data. The canonical before-state is 1,200 units and 60,000.00 USD.

### Browser, responsive layout and progress

- Tested backup and scope validation, including unexpected deletes and unrelated metadata edits. Verified timeline cutover, cube comparison, workflow context changes, invalid units, ordered role permissions, reconciliation before certification and the simulation reset.
- Tested all 25 answer keys and retries, exercise progress after reload, module review and completion, dashboard summaries and the Day 11 handoff link. Verified Module 1, Day 4 and Day 12 regressions, browser search, mobile navigation, dark mode, print, version 1 progress import/export, offline reload and all three new offline downloads. The final browser run had no console errors or failed asset responses.
- Tested 1440, 1280, 1024, 768 and 390 px. Reviewed desktop and mobile captures, compacted the timeline to fit its values on smaller screens, and moved keyboard focus forward between permitted workflow tasks. Reran the affected interactions and checked the original BISP logo hash.

### Acceptance and live validation

Module 2 passed local content and browser acceptance. This phase tested the portal and the canonical fixture. Live metadata loading, actual workflow edits and certification, effective locking and restoration remain instructor verification points in the approved sandbox.

## Phase 03 · 2026-12-02

### Content and source validation

- Checked the five lesson records, 60-minute pacing, 25 scored questions, canonical object names, exercise prerequisites and recovery steps. Reviewed how the authoring scopes carry into Day 6.
- Checked OnePlace report and Workflow navigation, the Cube Dimensions tab, Cell POV Information and relationship maintenance against the official references in [SOURCES.md](SOURCES.md). Distinguished the six-coordinate cube data unit from the workflow data unit and the individual cell.
- Recomputed February’s 55,000.00 USD Actual revenue, the 2,400.00 USD July Forecast difference and the 15,180.00 EUR ProductC amount. Confirmed that the practice member has no fixture data and that combining both extended rollups duplicates the ProductC contribution to yield 30,360.00 EUR.

### Chrome, persistence and visual review

- Exercised all five days, diagram enlargement, classifications, the area explorer, the pinned cube data unit comparison, and before-and-after hierarchy values. Completed and retried each of the 25 questions, checked exercise persistence, and confirmed that module completion appears and clears when checklist evidence changes.
- Tested the module and lessons at 1440, 1280, 1024, 768 and 390 px. Inspected Chrome captures of the module review, intersection explorer and mobile hierarchy. Reflowed the mobile hierarchy comparison to keep both totals visible, clarified the pin-first instruction, then reran the suite.
- Verified the Day 4 hierarchy and Day 12 monthly grid and copy control, search, mobile navigation, dark theme, print, progress export and restore, offline reload and both offline metadata downloads. Structural checks verified version 1 progress compatibility, 30 curriculum routes and the cached runtime file paths. No console errors or failed asset responses were observed in the final run.

### Acceptance and live validation

Module 1 passed browser and content acceptance. Official documentation and the canonical fixture support the instructions and expected results. Live navigation, sandbox permissions, edit and restore results, and the version-matched extract still require instructor verification.

## Phase 02 · 2026-12-02

### Instructional and technical review

Reviewed the 60-minute schedules, objectives, prerequisite bridges, trainer roles, scope values, learner steps, expected results and recovery from a beginner's perspective. Checked the Day 4 member maintenance workflow and Day 12 Cube View navigation, CVC and CVR expressions, monthly filters and N2 formatting against the official sources in [SOURCES.md](SOURCES.md). Reconciled the Q1 Actual monthly revenue values to 165,000.00 USD and July Budget expenses to 54,000.00 USD.

In review, added a clear practice-mode prompt, a distinct self-reported completion message, a precise explanation of Forecast input periods and a mobile table scrolling cue. Authoring uses the disposable scope and instructor checkpoints in [TRAINING_MODEL.md](TRAINING_MODEL.md). The authoring team did not execute changes in a live OneStream sandbox.

### Browser verification and corrections

- Checked Start Here setup, readiness tracking and download. Verified the Day 4 hierarchy, classification feedback, expandable hint, image enlargement and keyboard focus return. Verified Day 12 POV selectors, the traced cell, missing periods, forecast and local currency values, the copy control and the expected expense output.
- Exercised completed steps, reload persistence, a reopened checklist, completion, five-question feedback and retry, personal notes, next-day navigation and the dashboard aggregate. Checked export, restore and warm offline reload of Start Here and both prototype chapters. The compatibility test loaded a Phase 01 export using its original IDs.
- Retested five viewport widths (1440, 1280, 1024, 768 and 390 px), the mobile drawer, desktop sidebar, Day 1 simulation, search, dark theme and print. Reviewed actual Chrome captures of the Day 4 activity and Day 12 mobile diagram and contained grid. Verified the enlargement component with authored diagrams. Approved OneStream screenshot assets remain pending.
- Corrected ambiguous select control names with explicit associations. Constrained the Day 12 grid so overflow scrolls inside the table at 390 px. Re-ran the browser suite and checked for console errors and failed asset responses.

### Acceptance

The two reference lessons and orientation passed browser acceptance. Both lessons are ready to extend in their full modules. Instructor verification of the live sandbox, scoped roles, prebuild, exact client paths and successful exercise output remains open.

## Phase 01 · 2026-12-02

### Responsive rendering and branding

Used Chrome via Playwright on a loopback server. Visually reviewed real desktop and mobile screenshots for logo quality, typography, alignment, navigation and empty and active states. Checked the dashboard and Day 1 for horizontal overflow at 1440, 1280, 1024, 768 and 390 px. Verified both local fonts loaded, the logo retained its original 1057 × 531 pixels and SHA-256, and the right contents rail moved into inline navigation at smaller widths. Measured 19 key text and control colour pairs per theme.

### Navigation and learner controls

Exercised the desktop compact sidebar, mobile drawer, Escape and focus recovery, expanding modules, chapter deep links, active route states, Back and Forward, scroll restoration and search including an empty result. Checked the initial learner metrics, Day 1 simulation and reset, image enlargement, code copy, checklist completion, quiz score and retry, bookmark and note persistence, theme persistence, valid export and restore, invalid input and cancellation. Checked the accessible names used to interact with tested controls. Observed no browser console errors or failed asset responses in the final run.

### Print, offline and corrections

Generated a Chrome print PDF and checked the print-only BISP header and worked example and the absence of main navigation in print media. Confirmed that offline chapter reload and resource download work after installing the service worker online. Fixed a first-pass offline reload failure by matching the shell path without the fragment. Replaced undersized mobile diagram labels with a step list, hid the mobile close control on desktop, and made quiz retry explicitly start a new attempt. Re-ran the browser checks successfully.

### Acceptance and remaining validation

Phase 01 shell acceptance passed. Tests used Chrome on Windows and covered the delivered routes and controls. Assistive technology across browsers and the live OneStream sandbox were outside this verification run. The Day 1 live procedure remains flagged for instructor verification. Further lessons and authentic captures are planned.

## Phase 00 · 2026-12-02

Phase 00 covers documentary and model validation. A renderable HTML build, downloadable course resources and a OneStream sandbox are planned for later validation.

### Workspace and logo

Inspected the lab folder, supplied attachment directory and related OneStream project path. Found the BISP logo in neighbouring BISP projects and visually inspected the local PNG. Verified its 1057 × 531 dimensions, byte equality with the two local copies and the manifest SHA-256. Recorded the source and comparison with BISP's publication in [ASSET_MANIFEST.md](ASSET_MANIFEST.md).

### Curriculum and financial model

Compared all 30 titles with the supplied brief and checked the module counts, exercise IDs, earlier-day dependencies and four 60-minute session patterns. The first pass flagged the D01 orientation as a same-day prerequisite and a chart introduction that counted five groups where the table lists four. Clarified that orientation occurs within the session and corrected the account-group count. Both checks passed on re-run.

Recomputed 36 baseline and nine partial-year Actual source records from the fixture ranges, Q1 and full-year revenue variances, July USD revenue translation, July profit and cash flow, and the balanced July balance sheet. All expected checkpoints matched. See [CURRICULUM.md](CURRICULUM.md) and [TRAINING_MODEL.md](TRAINING_MODEL.md).

### Project files and visual specifications

Verified the presence of all 12 required Markdown files and 34 project-relative links. Measured eight planned foreground/background token pairs against their text or non-text contrast ratios. These checks apply to the specifications. A rendered interface will require keyboard, focus, layout, contrast and print testing during Phase 01.

### Official references and live execution

Reviewed official OneStream documentation for the training design and captured version and section details in [SOURCES.md](SOURCES.md). Several older deep links redirect, so the register uses accessible official references where available and flags the indexed Presentation Guide sections. Live exercise execution, platform compatibility and browser validation are pending their respective environments.

### Acceptance

Phase 00 documentary, model and asset checks passed. The project can enter Phase 01. Executable OneStream procedures and authentic captures remain subject to instructor and sandbox verification.
