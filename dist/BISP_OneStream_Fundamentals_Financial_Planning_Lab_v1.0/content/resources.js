const entry = (file, title, modules, purpose, kind, description, use) => ({
  id: file.slice(0, file.lastIndexOf('.')), file: './resources/' + file, format: file.split('.').at(-1).toUpperCase(),
  title, modules, purpose, kind, description, use,
});

export const resourceLibrary = [
  entry('planning-readiness.txt', 'Training readiness checklist', [1], 'Checklists', 'Job aid', 'Access, permissions and key practice contexts.', 'Complete it with the instructor before using OneStream.'),
  entry('metadata-reference.txt', 'Nova dimensions and metadata', [1, 2], 'Technical references', 'Job aid', 'Member names, addresses and the two product rollups.', 'Compare these names and relationships with the assigned cube.'),
  entry('metadata-recovery-checkpoint.txt', 'Metadata recovery checkpoint', [1, 2], 'Checklists', 'Job aid', 'Scope, before-state, restoration and the Day 6 handoff.', 'Record both relationship lists before making an edit.'),
  entry('nova-metadata-preparation.csv', 'Nova metadata preparation sheet', [1, 2], 'Datasets', 'Illustrative template', 'Dimension, parent and member planning rows, including shared product relationships.', 'Use it to plan and review changes. Obtain the installed release’s native extract from the instructor for an actual import.'),
  entry('scenario-reference.txt', 'Scenario reference', [2, 5], 'Technical references', 'Job aid', 'Actual, Budget and Forecast types, coverage and permissions.', 'Compare calendar display with the periods actually open for input.'),
  entry('planning-configuration-checklist.txt', 'Planning configuration checklist', [2, 3], 'Checklists', 'Job aid', 'Cube assignments, scenarios and workflow dependencies.', 'Confirm effective dimension assignments and the authorised role.'),
  entry('planning-recovery-checkpoint.txt', 'Planning workflow recovery checkpoint', [2, 3], 'Checklists', 'Job aid', 'Before-state, workflow evidence and the Module 3 handoff.', 'Capture the original status and rehearse recovery in the disposable copy.'),
  entry('member-filter-reference.txt', 'Member filter and POV reference', [1, 3], 'Technical references', 'Job aid', 'Single member, direct children and base selection patterns.', 'Preview the returned names before using a filter in a saved report.'),
  entry('cube-view-report-designs.txt', 'Nova Cube View and form designs', [1, 3, 4, 5, 6], 'Technical references', 'Job aid', 'Monthly revenue, July expense, form and entity selection designs.', 'Match each report’s effective POV and readback to its design.'),
  entry('forms-recovery-checkpoint.txt', 'Forms validation and recovery checkpoint', [3, 4], 'Checklists', 'Job aid', 'Editable cell scope, July anchors and restoration.', 'Record write and read Origins and restore the opening inputs.'),
  entry('nova-planning-assumptions.csv', 'Budget drivers and opening balances', [3, 4, 5, 7], 'Datasets', 'General sample data', 'Revenue, expense, workforce, CapEx, balance sheet and cash flow assumptions.', 'Filter by case. Read the unit column carefully, especially percent inputs and opening versus closing balances.'),
  entry('nova-planning-expected.csv', 'Expected financial planning results', [3, 4, 5, 6, 7], 'Expected results', 'General sample data', 'Expected results for the canonical July Budget and the standalone schedules.', 'Compare the same case, period and unit with your readback.'),
  entry('financial-planning-checkpoint.txt', 'Integrated financial planning model and checkpoint', [4, 5, 7], 'Checklists', 'Job aid', 'July statement reconciliation, sign conventions and handoff.', 'Verify the full July balance sheet and cash bridge before proceeding.'),
  entry('nova-actuals-2026.csv', '2026 baseline Actuals', [1, 3, 4, 5], 'Datasets', 'General sample data', '36 monthly revenue source rows across the three entities.', 'Review year-over-year volume and revenue. Keep local currencies separate.'),
  entry('nova-actuals-q1.csv', '2027 Q1 Actuals', [1, 3, 5, 6, 7], 'Datasets', 'General sample data', 'Nine January–March rows with volume, price and revenue in local currencies.', 'Reconcile each entity. Day 23 provides the separate, normalised January batch.'),
  entry('nova-actuals-usa-jan.csv', 'Clean NovaUSA January Actuals batch', [5, 6, 7], 'Datasets', 'Configuration-bound import sample', 'Three headerless rows for the approved January Actual Import parser.', 'Load only after the instructor verifies the exact parser, mappings, January POV and replacement footprint.'),
  entry('nova-actuals-usa-jan-diagnostic.csv', 'January diagnostic staging batch', [5], 'Datasets', 'Staging exercise only', 'One intentional unmapped product code, SKU-X.', 'Use only to diagnose the staging error. Use the clean January batch for the approved load.'),
  entry('nova-data-mapping.csv', 'Source-to-target mapping review sheet', [5, 7], 'Datasets', 'Illustrative template', 'Entity, product, department, cost centre, account, currency and period crosswalk.', 'Compare source codes with the target member names in the Day 23 exercise. Configure mappings in the approved application.'),
  entry('nova-forecast-assumptions.csv', 'April–December 2027 Forecast drivers', [2, 5, 6, 7], 'Datasets', 'General sample data', 'Volume and price by open month and entity, with calculated monthly revenue for comparison.', 'Combine with January–March Actuals for a fixed-year outlook. Keep July’s original price for restoration.'),
  entry('forecast-integration-checkpoint.txt', 'Forecast and integration recovery checkpoint', [5, 6, 7], 'Checklists', 'Job aid', 'Scoped copy, load, calculations and review totals.', 'Verify the January Import and April copy scopes separately and compare the before-state after restoration.'),
  entry('excel-add-in-reference.txt', 'Excel Add-In and Quick Views', [6], 'Technical references', 'Job aid', 'Connection prerequisites, Quick View retrieval, scoped submission and readback.', 'Compare the workbook and application POV before submitting any permitted value.'),
  entry('security-currency-migration.txt', 'Security, currency and migration', [6], 'Technical references', 'Job aid', 'Role checks, fixed translation rates and safe migration lifecycle.', 'Use the read-only role and currency comparisons in Day 28.'),
  entry('nova-exchange-rates.csv', 'Fixed training exchange rates', [6, 7], 'Datasets', 'General sample data', 'Three rates quoted as USD for one unit of local currency.', 'Multiply local amounts by the rate for the browser comparison. Confirm the live quote direction separately.'),
  entry('capstone-readiness.txt', 'Capstone readiness and reviewer handoff', [6, 7], 'Checklists', 'Job aid', 'Prepared scope, the July probe and restoration evidence.', 'Use it before making the scoped Budget edit and when recording recovery.'),
  entry('course-revision-guide.txt', 'Course revision and discussion guide', [6, 7], 'Technical references', 'Job aid', 'A six-module recap, common errors and instructor prompts.', 'Use it to prepare for the course assessment and capstone review.'),
  entry('capstone-submission-checklist.txt', 'Capstone submission checklist', [6, 7], 'Checklists', 'Job aid', 'Evidence, reconciliation, handover and instructor review.', 'Compare the checklist with the submission summary before printing.'),
  entry('nova-capstone-expected.csv', 'Expected capstone readbacks', [6, 7], 'Expected results', 'General sample data', 'January Import results and July opening, probe and restoration values.', 'Check your work against these readbacks after completing each milestone.'),
  entry('technical-reference.txt', 'OneStream and financial planning quick reference', [1, 2, 3, 4, 5, 6, 7], 'Technical references', 'Job aid', 'Thirteen topic sheets covering terminology, reporting, administration and financial calculations.', 'Start with the topic for your day. Follow that chapter’s scope and permissions for practical work.'),
  entry('nova-planning-workbook.xlsx', 'Nova training datasets workbook', [1, 2, 3, 4, 5, 6, 7], 'Datasets', 'General sample data', 'An Excel copy of the reference datasets on separate tabs with numeric values.', 'Use filters or spreadsheet calculations for review. Use the chapter’s explicitly approved file for any live load.'),
];

export const resourceById = new Map(resourceLibrary.map(item => [item.id, item]));
const common = 'technical-reference';
const meta = 'metadata-reference';
const report = 'cube-view-report-designs';
const forms = 'forms-recovery-checkpoint';
const assumptions = 'nova-planning-assumptions';
const expected = 'nova-planning-expected';
const planning = 'planning-configuration-checklist';
const recovery = 'forecast-integration-checkpoint';
const q1 = 'nova-actuals-q1';
const forecast = 'nova-forecast-assumptions';
const clean = 'nova-actuals-usa-jan';
const workbook = 'nova-planning-workbook';
export const chapterResources = new Map([
  [1, ['planning-readiness', 'nova-actuals-2026', q1]], [2, ['planning-readiness', report]],
  [3, [meta, q1]], [4, [meta, 'nova-metadata-preparation']], [5, [meta, 'metadata-recovery-checkpoint', 'nova-metadata-preparation']],
  [6, ['nova-metadata-preparation', 'metadata-recovery-checkpoint', workbook]], [7, ['scenario-reference', forecast]],
  [8, [planning, meta]], [9, [planning, 'scenario-reference']], [10, ['planning-recovery-checkpoint', planning]],
  [11, ['member-filter-reference', q1]], [12, [report, 'member-filter-reference', q1]], [13, [report, forms]],
  [14, [forms, assumptions]], [15, [report, forms]],
  [16, [assumptions, expected, 'nova-actuals-2026', workbook]], [17, [assumptions, expected, workbook]],
  [18, [assumptions, expected, workbook]], [19, [assumptions, expected, workbook]],
  [20, [assumptions, expected, 'financial-planning-checkpoint', workbook]],
  [21, [q1, forecast, 'scenario-reference']], [22, [recovery, forecast, assumptions]],
  [23, [clean, clean + '-diagnostic', q1, 'nova-actuals-2026', 'nova-data-mapping']],
  [24, [assumptions, expected, recovery]], [25, [report, q1, forecast]],
  [26, [report, expected, forecast]], [27, ['excel-add-in-reference', q1]],
  [28, ['security-currency-migration', 'nova-exchange-rates', workbook]],
  [29, ['capstone-readiness', clean, 'nova-capstone-expected']],
  [30, ['course-revision-guide', 'capstone-submission-checklist']],
].map(([day, ids]) => [day, [...ids, common].map(id => resourceById.get(id))]));
