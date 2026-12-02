# Development rules

- Read [PROJECT_STATE.md](PROJECT_STATE.md) and the specifications relevant to the assigned phase before making changes. Inspect the existing implementation and record a concise plan and acceptance criteria.
- Follow inspect → plan → implement → test → review → fix → re-test → document. Use up to three focused correction passes when needed. Record what ran, what passed, and what remains in [QA_LOG.md](QA_LOG.md). Inspect the browser when there is a renderable build and browser access is available.
- Keep work within the requested phase. Preserve stable chapter, exercise, question and checklist IDs and migrate saved progress when changing its schema.
- Use [CURRICULUM.md](CURRICULUM.md) for topic coverage, [TRAINING_MODEL.md](TRAINING_MODEL.md) for Nova object names and numbers, [CHAPTER_TEMPLATE.md](CHAPTER_TEMPLATE.md) for instructional structure, and [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) for UI rules. Change the governing document before propagating model or schema changes.
- Extend the existing Day 4 and Day 12 reference modules in place during full module development. Preserve their routes, configuration scope and learner record IDs.
- Verify OneStream specifics against official versioned documentation and record supporting sections in [SOURCES.md](SOURCES.md). Keep literature verification, browser testing and exercise execution in OneStream distinct in the QA record.
- Give unresolved menus, fields, statuses, filters, APIs, XML, migration procedures and Add-In behaviour a visible instructor verification note. Live changes require an authorised training sandbox, scoped access, verification and recovery steps.
- Identify browser simulations as conceptual illustrations. Add only authentic, approved screenshots to the live-exercise materials. Track provenance, rights and status in [ASSET_MANIFEST.md](ASSET_MANIFEST.md). Preserve the BISP mark byte for byte.
- Keep the portal static, accessible, usable offline and free of credentials, analytics and external runtime dependencies. Treat notes and imported progress as plain data.
- Finish each assigned phase with a short report covering changes, tests, corrections, open issues, acceptance and next phase. Update [PROJECT_STATE.md](PROJECT_STATE.md), [QA_LOG.md](QA_LOG.md) and [CHANGELOG.md](CHANGELOG.md).
