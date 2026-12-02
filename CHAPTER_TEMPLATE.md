# Chapter and exercise template

Use stable lower-case IDs for routes and storage (`d01`, `m01`). Use upper-case day and exercise labels in learner-facing text (`D01`, `EX-D01-01`). Make question and checklist IDs stable and local to their assessment or exercise.

Days 4 and 12 are the approved reference lessons. Extend their existing content modules when building Modules 1 and 3. Keep the identifiers and saved progress attached to those modules.

## Chapter record and presentation order

| Field | Required content |
| --- | --- |
| `id`, `moduleId`, `day`, `title`, `minutes`, `difficulty` | Stable course identity, complete syllabus scope, 60 scheduled minutes and beginner difficulty. |
| `overview`, `pacing`, `objectives`, `prerequisites`, `preparation` | Introduce the outcome and show the scheduled minutes by activity. Prerequisites are stable checklist items. Use `preparation` for an instructor-prepared checkpoint or a bridge from a planned lesson. |
| `sections` | Ordered pairs of stable in-page IDs and labels. The approved sequence is `learn`, `explore`, `implement`, `practice`, `knowledge`, `complete`. |
| `concept`, `businessContext`, `learn`, `technical`, `context` | Explain Nova’s business task and the concept before technical details. Each learning block has a title and explanatory text or a table. Use the technical disclosure for deeper detail and the copyable context for named training objects. |
| `visual`, `additionalVisuals`, `simulation`, `hint` | Provide image source, meaningful alternative and caption, and a readable mobile equivalent. Use a registered simulation with labelled controls, feedback, reset and a print equivalent, followed by a focused hint. Add extra visuals only when they explain a distinct concept. |
| `exercise`, `challenge`, `extension` | Use step and evidence checklists. Set `optional` on independent exercises that sit outside chapter completion. The extension is optional and lives in a disclosure. |
| `assessment`, `summary`, `next`, `references` | Use five questions where practical, finish with a takeaway and preparation for the next day, and link the supporting OneStream sections. Adjacent navigation follows the curriculum even if the next lesson is planned. |

Render overview and goals first. The Phase 02 lessons allocate 5 minutes to objectives, 10 to concepts, 5 to visual demonstration, 25 to guided practice, 10 to independent practice and 5 to the knowledge check and recap. Put verification next to the task. Use the in-page contents, disclosures and notes within a single chapter so learners can work sequentially.

## Exercise record

| Field | Authoring requirement |
| --- | --- |
| `id`, `title`, `minutes`, `optional` | Use the mapped exercise ID and distinguish scheduled work from optional practice. |
| `requirement`, `objective`, `access`, `prerequisites`, `download` | State the business task, expected accomplishment, authorised client and role, and prior work. An exercise-specific download contains a label and a relative file path. |
| `scope`, `navigation`, `rehearsal` | List exact Nova objects and read or write values in a table. Give the documented path and any instructor verification requirements. Provide a browser or notes-based rehearsal for unconfirmed access. |
| `steps`, `snippets` | Use numbered actions with stable `id` and human-readable `text` for each trackable step. Provide verified copyable filter or calculation patterns when needed. Day 1 retains its original textual steps and tracked evidence IDs. |
| `intermediate`, `expected`, `layouts`, `verify` | Give observable milestones, the expected outcome, an example layout if it helps and an independent verification method. Include POV, units and sign convention when relevant. |
| `issues`, `checklist`, `recovery` | Give symptom-to-check pairs, stable evidence items and a scoped recovery path. Use a before-state checkpoint and authorised restore for any live change. |

Use the following flow. Switch to the approved sandbox or choose rehearsal → verify role, application and context → perform or rehearse the steps → compare with expected evidence → restore if needed → record the practice mode. Completion uses the guided and independent step and evidence checks. The checks record learner activity, while the instructor verifies live OneStream work independently.

## Assessment record

Use `assessment.id` and `questions`. Each question has a stable `id`, `kind`, `prompt`, `answer` and `explanation`. The renderer supports `choice` and `number` with equal weights. Choice answers use a zero-based index into `options`. Numeric prompts state the unit and specify `tolerance`. Individual checks give immediate feedback. Check answers records the full attempt and Retry clears the fields while retaining the best score. Keep the suggested 80% threshold advisory. Use keyboard-operable choice fields for classification activities in Explore.

Review assessments revisit dependencies and connect outputs across chapters. The capstone uses the evidence and rubric in [CURRICULUM.md](CURRICULUM.md). Successful browser scoring is recorded separately from instructor-observed performance in OneStream.

## Register a lesson

Add the content module to [content/lessons.js](content/lessons.js). The curriculum derives availability and the progress store derives exercise, checklist and assessment IDs from the registry. If a new simulation is needed, map its key in [src/ui/lesson.js](src/ui/lesson.js). Add imported runtime files and local assets to [sw.js](sw.js) and bump the release cache name. Preserve existing IDs so exported learner records stay readable.

Register completed module reviews in [content/module-reviews.js](content/module-reviews.js). Give each evidence checklist a stable ID, link the recovery resources and use a short case review that prepares learners for the next module.

Register every bundled exercise file and day assignment in [content/resources.js](content/resources.js). The shared Chapter downloads panel links those files. Identify general datasets, preparation templates and configuration-bound import samples in their usage notes. Add new files to the offline cache and run the resource coverage test. Explain version-matched instructor materials in the exercise prerequisites.
