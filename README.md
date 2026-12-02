# OneStream Fundamentals & Financial Planning Lab

A 30-day, 30-hour beginner course by BISP Trainings. The lab is an independent educational resource. Course completion is a BISP learning record and confers no OneStream certification.

<<<<<<< HEAD
## Distribution

Release v1.0 is in [dist](dist). Distribute `BISP_OneStream_Fundamentals_Financial_Planning_Lab_v1.0.zip` or its matching folder. The archive contains the lab, local launcher, guides and training files. This source workspace retains the development and QA documents.

Start with [Installation and launch](guides/launch.html), the [learner guide](guides/learner.html), the [instructor guide](guides/instructor.html) or the [compatibility notes](guides/compatibility.html).

=======
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
## Current status

Start Here and all six modules are available. Days 1–30 include practice, chapter assessments, module reviews, completion checklists and offline job aids. Day 30 includes the representative final assessment. The [capstone workspace](http://127.0.0.1:8000/#/capstone) includes six evidence milestones, a separate 100-point instructor rubric and a printable BISP Trainings record. See [project state](PROJECT_STATE.md) and the [QA log](QA_LOG.md).

## Local launch

With Node.js installed, run the bundled static server from the project directory. It uses no packages.

```sh
node scripts/serve.mjs
```

<<<<<<< HEAD
Open [the local lab](http://127.0.0.1:8000/) in a modern browser. Windows users can open `START_LAB.cmd` with Node.js installed. If port 8000 is in use, pass a different port, for example `node scripts/serve.mjs 8080`. For static hosting, serve `index.html`, `sw.js`, `assets/`, `content/`, `guides/`, `src/`, `styles/` and `resources/` over HTTPS with their relative paths preserved. The hash-based routes require no server rewrite. Direct `file://` opening displays launch help.
=======
Open [the local lab](http://127.0.0.1:8000/) in a modern browser. If port 8000 is in use, pass a different port, for example `node scripts/serve.mjs 8080`. For static hosting, serve `index.html`, `sw.js`, `assets/`, `content/`, `src/`, `styles/` and `resources/` over HTTPS with their relative paths preserved. The hash-based routes require no server rewrite. Direct `file://` launch can prevent modules, service workers and storage from working consistently.
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398

## Usage

Start with the orientation. Use Learn for explanations, Explore for the browser simulation and Implement for the instructor-approved exercise or the matching rehearsal. Search from the header or press Ctrl+K. Search reads chapter text, glossary definitions, resource descriptions and troubleshooting cases. Open Chapter downloads for the files used in the lesson, or filter Resources by module, file type and purpose.

The browser keeps the learner record per site address. Settings supports JSON export, validated restore and confirmed reset. Export before switching ports or profiles. Progress lists saved exercises, notes, bookmarks, quiz results, module checks and capstone readiness. Chapter checklists reflect self-reported work. OneStream verification is a separate instructor task.

For offline use, wait until Settings reports that the release is available offline. Live OneStream work and external references require their usual access. The [curriculum](CURRICULUM.md), [canonical model](TRAINING_MODEL.md), [chapter template](CHAPTER_TEMPLATE.md) and [source register](SOURCES.md) guide future chapter work.

## Configure the training environment

An instructor updates the `environment` object in [content/course-settings.js](content/course-settings.js) after checking the sandbox. Set `platformVersion` to the exact build, `client` to the approved authoring or read-only client, `sandboxLabel` to a non-sensitive published label, `addInVersion` when relevant, and `verifiedOn` to the date of that check. Keep `referenceEdition` as the edition used for the supporting documentation. A null entry displays as awaiting instructor confirmation. Serve a new offline release after updating bundled settings.

Record the assigned training role, prebuild, navigation and recovery path with the lesson evidence. Day 4 needs the disposable UD3 training member. Day 12 needs the assigned Cube View group and seeded reference views. See the exercise prerequisites and [training model](TRAINING_MODEL.md). Keep credentials and tenant addresses out of the portal bundle.

Module 2 uses separate disposable source and target copies for the metadata exercise and an isolated July Budget workflow copy. Keep the [planning configuration checklist](resources/planning-configuration-checklist.txt) and [planning recovery checkpoint](resources/planning-recovery-checkpoint.txt) with the instructor’s handoff. Module 3 uses a separate open authoring copy.

Provision the Module 3 read fixtures, role-scoped Forms bindings and the separate twelve-month scratch copy before live work. The [sample report and form designs](resources/cube-view-report-designs.txt) and [Forms validation and recovery checkpoint](resources/forms-recovery-checkpoint.txt) specify readbacks and the restored July scope for Module 4.

For Module 4, confirm the additional workforce, capex and working-capital forms, calculation route and source bindings. Use the [integrated July checkpoint](resources/financial-planning-checkpoint.txt) to reconcile the model and hand off a restored copy for Module 5.

Run the automated financial, resource and progress checks with Node.js 22 or later.

```sh
node --test scripts/test-*.mjs
```

Use the [Module 5 checkpoint](resources/forecast-integration-checkpoint.txt) for the approved Data Management scope, configured Actuals mapping and variance report handoff.

Use the [learner submission checklist](resources/capstone-submission-checklist.txt) to prepare the capstone handover. The workspace saves evidence and the entered review on the same browser origin. Export or restore the complete learner record in Settings. The instructor verifies live tasks, write scope and recovery separately.

See the [Phase 11 coverage matrix](CURRICULUM_COVERAGE.md) for syllabus evidence by day and the [QA log](QA_LOG.md) for browser and calculation results. For a browser retest with Playwright available, run `node scripts/audit-browser.mjs` against the running local server. Set `LAB_PLAYWRIGHT` or `LAB_CHROME` to use an existing installation, and `LAB_URL` to use another launch address. Optional `LAB_QA_OUTPUT` names an existing directory for screenshots and PDFs. The audit uses an isolated browser context.
<<<<<<< HEAD

Build a fresh distribution with PowerShell using `./scripts/package-release.ps1 -Destination <empty-directory>`. The package uses the service worker allowlist, adds the launch files and includes a ZIP checksum beside the archive. Set `LAB_PACKAGE_DIR` to the ZIP-extracted folder for the file comparison test and browser packaging checks.
=======
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
