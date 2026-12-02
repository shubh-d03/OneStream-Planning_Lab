export const capstoneTitle = 'Nova Manufacturing Group — Annual Budget and Rolling Forecast Implementation';
export const capstoneModes = {
  live: 'Live training sandbox',
  observed: 'Instructor demonstration observed',
  rehearsal: 'Browser rehearsal',
};

const item = (id, label) => ({ id, label });

export const prerequisites = {
  id: 'capstone-prerequisites',
  items: [
    item('model', 'I located the prepared NovaPlanning copy or the matching course exhibits and training files.'),
    item('scope', 'I identified the separate January Import and July Forms scopes, the opening values and the expected outputs.'),
    item('access', 'I confirmed the approved role, workflow and restore method for live work, or selected the observed or rehearsal route.'),
  ],
};

export const clientRequirements = [
  ['Company', 'Nova is a fictional manufacturer. Corporate Finance needs a repeatable monthly process for Actuals, Budget, Forecast and management review.'],
  ['Organisation and markets', 'NovaGroup contains NovaUSA (USD), NovaIndia (INR) and NovaEurope (EUR). Sales, Operations and Finance use their assigned departments and cost centers. Sales planning uses ProductA, ProductB and ProductC respectively in the three seeded entities.'],
  ['Monthly planning', 'Load Actuals after the period closes. Maintain an approved monthly Budget and update future Forecast assumptions. Keep the same calendar, entity and reporting grain when comparing measures.'],
  ['Drivers and statements', 'Plan units and selling price, fixed and volume-driven expense, salary and benefits, equipment and depreciation, then reconcile July working capital, cash and the balance sheet.'],
  ['Budget and rolling forecast', 'Use the 2027 monthly Budget as the agreed baseline. For the March close, take Jan–Mar from Actual and Apr–Dec from Forecast once each for the fixed-year estimate. A 12-month forward view runs from April 2027 to March 2028, with clearly labelled 2028 projections in the browser.'],
  ['Workflow and controls', 'Planners submit assigned assumptions in open Forms. Reviewers inspect the assigned unit and its evidence. The instructor manages sandbox setup, run approval and recovery.'],
  ['Actual integration', 'Accept the supplied source extract and the confirmed January delimited format. Reject unmapped, duplicate and out-of-scope rows. Reconcile the staged and loaded values separately.'],
  ['Management reporting', 'Produce local revenue and comparable planning variances. Use USD reporting only after applying the approved currency conversion. Report missing slices as unavailable. Provide dashboard and eligible Excel readback.'],
  ['Delivery and sign-off', 'Provide the design and configuration record, reconciled data and planning models, report evidence, known issues, restore evidence and a brief reviewer handover.'],
];

export const architecture = [
  ['Application and cube', 'NovaPlanning / FinancePlan with the existing monthly calendar and the canonical Scenario, Entity and Account assignments.'],
  ['Metadata', 'NovaGroup and the three Nova leaf entities. Forecast and Budget remain separate. UD1 Department, UD2 Product and UD3 Cost Center. Flow, IC and UD4–UD8 use None in the scoped examples.'],
  ['Collection', 'WF_NovaUSA Actual Import in January uses DS_NovaActuals and TR_NovaActuals. The separate July Budget Forms copy collects drivers through the prepared Forms profile.'],
  ['Planning model', 'CV_NovaDrivers, CV_NovaExpenseInput, CV_NovaWorkforceInput, CV_NovaCapexInput and CV_NovaWorkingCapitalInput feed the prepared scoped calculation.'],
  ['Reporting', 'CV_NovaStatements and CV_NovaVariance present the results. DB_NovaPlanning resolves P_NovaEntity. Use QV_NovaBudget if a compatible Excel Add-In is available.'],
  ['Review and recovery', 'The approved reviewer inspects evidence. Keep January Actual, Budget and Forecast restores separate and verify each affected scope.'],
];

export const files = [
  ['Nova planning assumptions', 'nova-planning-assumptions.csv'],
  ['Q1 Actuals source extract', 'nova-actuals-q1.csv'],
  ['Clean January Actuals batch', 'nova-actuals-usa-jan.csv'],
  ['Source-to-target mapping review', 'nova-data-mapping.csv'],
  ['April–December Forecast drivers', 'nova-forecast-assumptions.csv'],
  ['Module 4 financial reconciliation', 'financial-planning-checkpoint.txt'],
  ['Module 5 integration and forecast checkpoint', 'forecast-integration-checkpoint.txt'],
  ['Learner submission checklist', 'capstone-submission-checklist.txt'],
  ['Expected capstone readbacks', 'nova-capstone-expected.csv'],
];

export const milestones = [
  {
    id: 'design', title: 'Requirements and solution design', timing: 'Reuse Days 1–5',
    tasks: [
      item('requirements', 'Identify Nova’s monthly planning, forecast, reporting and review requirements.'),
      item('dimensions', 'Map the entity, scenario, account, period and product/department/cost center needed for a budget cell.'),
      item('architecture', 'Explain how data collection, cube calculation and management reporting connect.'),
      item('drivers', 'Identify two planning drivers and the decisions or reports they support.'),
    ],
    deliverable: 'Requirements checklist, architecture summary and one dimension and scenario mapping.',
    prompt: 'Record one requirement, the related planning driver or report, and a complete example intersection.',
    hint: 'Use Day 3 to trace a cell and Day 4 to separate the dimensions from their selected members.',
    lessons: [['d01', 'Day 1 · Nova case'], ['d03', 'Day 3 · Cube architecture'], ['d04', 'Day 4 · Dimensions']],
  },
  {
    id: 'configuration', title: 'Metadata and application configuration', timing: 'Reuse Days 6–10',
    tasks: [
      item('metadata', 'Verify required members, base relationships and the cube’s effective dimension assignments.'),
      item('scenario', 'Check Actual, Budget and Forecast coverage and FinancePlan monthly readiness.'),
      item('workflow', 'Review the January Actual Import and separate open July Budget Forms profiles and assigned roles.'),
      item('recover', 'Record the opening state, verified output Origin and approved recovery method before a write.'),
    ],
    deliverable: 'Metadata validation checklist, configuration summary and workflow readiness evidence.',
    prompt: 'Record the verified object names, allowed scopes and how you checked the workflow state.',
    hint: 'The visible workflow month and the permitted input period are separate checks.',
    lessons: [['d06', 'Day 6 · Metadata'], ['d07', 'Day 7 · Scenarios'], ['d08', 'Day 8 · Cube setup'], ['d09', 'Day 9 · Workflow']],
  },
  {
    id: 'planning', title: 'Planning forms and financial models', timing: 'Reuse Days 11–20 · apply on Day 29',
    tasks: [
      item('forms', 'Verify the read/write purpose and bindings of the prepared planning forms.'),
      item('revenue', 'Check the 1,200-unit revenue plan and record the controlled July Budget UnitPrice probe from 50.00 to 51.00 USD.'),
      item('expenses', 'Use the earlier approved expense plan to verify DeptOpex and COGS at their respective product selections.'),
      item('workforce', 'Verify the existing headcount, annual salary, benefits and total personnel cost.'),
      item('asset', 'Verify the prepared Capex, in-service month, useful life and depreciation.'),
      item('cash', 'Verify the supplied working-capital inputs and opening balances.'),
      item('calculate', 'Run or observe the approved scoped processing, or reproduce the result in the browser. Reconcile the integrated July readback.'),
    ],
    deliverable: 'Reused revenue, expense, workforce and capex schedules, plus the July Budget income statement, cash flow and balance sheet.',
    prompt: 'Record the before and after values, the approved calculation evidence and the expected change in cash and AR.',
    hint: 'Only the July Budget price changes. Volume and unit cost are unchanged. The ten employees and equipment convention carry through from Module 4.',
    lessons: [['d11', 'Day 11 · Cube Views'], ['d13', 'Day 13 · Forms'], ['d16', 'Day 16 · Revenue'], ['d17', 'Day 17 · Expenses'],
      ['d18', 'Day 18 · Workforce'], ['d19', 'Day 19 · Capex'], ['d20', 'Day 20 · Cash and statements'], ['d29', 'Day 29 · July probe']],
  },
  {
    id: 'integration', title: 'Integration and forecasting', timing: 'Reuse Days 21–24 · reconcile on Day 29',
    tasks: [
      item('source', 'Prepare the supplied Actuals data and verify the approved January file layout and source maps.'),
      item('load', 'Use the separate January Actual Import evidence from Day 23. Import, Validate and Load only if the instructor has approved a new run.'),
      item('reconcile', 'Reconcile the three January source rows to the readback by account.'),
      item('forecast', 'Use the March cutover and the Day 21 separate July Forecast price revision. Compare the revised annual estimate and retain the restored Forecast baseline.'),
      item('periods', 'Verify the month ranges in the fixed-year estimate and the rolling horizon. Check that Q1 Forecast-only values remain unavailable.'),
    ],
    deliverable: 'Reconciled January Actual readback, forecast revision evidence and a comparable outlook report.',
    prompt: 'Record the source and target, counts and values, the one-month Forecast revision, and the control that prevents double counting.',
    hint: 'Use the clean SKU-A batch, not the diagnostic SKU-X file. The 53.00 Forecast probe in Day 21 and the 51.00 Budget probe are separate.',
    lessons: [['d21', 'Day 21 · Rolling forecasts'], ['d22', 'Day 22 · Scoped copy'], ['d23', 'Day 23 · Actuals integration'], ['d24', 'Day 24 · Calculations']],
  },
  {
    id: 'reporting', title: 'Reporting and review', timing: 'Reuse Days 25–28 · apply on Day 29',
    tasks: [
      item('cube-view', 'Produce or verify the approved read-only financial and variance Cube Views.'),
      item('comparison', 'Use Q1 Actual versus Budget and July Forecast versus Budget at comparable periods. Explain why raw Actual and Forecast do not overlap.'),
      item('interpret', 'Calculate and interpret the money and percentage differences. Identify when a comparison is unavailable.'),
      item('dashboard', 'Verify the dashboard’s resolved entity and displayed currency.'),
      item('excel', 'Record a Quick View readback when the approved Add-In is available, or document why it does not apply.'),
    ],
    deliverable: 'Management report, interpreted variances, dashboard readback and eligible Excel evidence.',
    prompt: 'Record the report name, two comparable scopes and values, and how you verified the resolved selection. Note Add-In availability.',
    hint: 'Confirm currency before comparison. An Actual-to-Outlook result of zero for closed months is expected because the Outlook reuses Actuals.',
    lessons: [['d25', 'Day 25 · Variance'], ['d26', 'Day 26 · Dashboard'], ['d27', 'Day 27 · Quick View'], ['d28', 'Day 28 · Security and currency']],
  },
  {
    id: 'handover', title: 'Validation and handover', timing: 'Day 30',
    tasks: [
      item('config', 'Recheck the verified metadata, cube scope and workflow completion or review status.'),
      item('finance', 'Reconcile the sample results independently and confirm the restored July balances.'),
      item('error', 'Diagnose a representative issue and verify the correction or next approved action.'),
      item('assessment', 'Complete the Day 30 final assessment and review the feedback.'),
      item('handover', 'Log remaining issues, results and recovery, then prepare a concise reviewer handover.'),
    ],
    deliverable: 'Validated results, troubleshooting evidence, Day 30 assessment attempt and a concise solution handover.',
    prompt: 'Record the symptom, earliest mismatch, independent check, corrected or restored readback and any open instructor action.',
    hint: 'Check the active scope and earliest failed stage before changing a report or rerunning a calculation.',
    lessons: [['d10', 'Day 10 · Workflow review'], ['d29', 'Day 29 · Capstone case'], ['d30', 'Day 30 · Final assessment']],
  },
];

export const validation = {
  id: 'capstone-validation',
  items: [
    item('scope', 'The intended entity, scenario, period, Origin, View and units are recorded.'),
    item('actuals', 'The approved January batch reconciles by account and the stage and cube evidence agree.'),
    item('financials', 'The price probe reconciles to revenue, the cash bridge and both sides of the balance sheet.'),
    item('variance', 'The comparison uses like-for-like periods, signed variances and a stated denominator.'),
    item('restore', 'Budget and Forecast restore evidence or documented rehearsal is attached to the handover.'),
  ],
};

export const rubric = [
  { id: 'requirements', title: 'Business requirements and solution understanding', max: 10, evidence: 'Trace business needs to scope, drivers and a coherent solution design.' },
  { id: 'configuration', title: 'Metadata and application configuration', max: 15, evidence: 'Verify dimensions, cube, scenarios, permissions and workflow assignments.' },
  { id: 'forms', title: 'Cube Views and planning forms', max: 15, evidence: 'Show working scoped layouts and approved form bindings with verified input restrictions.' },
  { id: 'models', title: 'Financial planning models', max: 25, evidence: 'Reconcile the driver schedules, the controlled July change, cash and the full balance sheet.' },
  { id: 'integration', title: 'Data integration and forecasting', max: 15, evidence: 'Reconcile the load by account and explain the cutover, revised forecast and restored inputs.' },
  { id: 'reporting', title: 'Reporting and analysis', max: 10, evidence: 'Produce a readable comparable report and interpret variance and dashboard selections.' },
  { id: 'handover', title: 'Validation, troubleshooting and handover', max: 10, evidence: 'Document checks, a verified diagnosis, scope, restore and reviewer handoff.' },
];

const numeric = (id, prompt, answer, explanation) => ({ id, kind: 'number', prompt, answer, tolerance: 0.01, explanation });
export const capstoneAssessment = { id: 'capstone-knowledge', questions: [
  numeric('actuals', 'Enter NovaUSA January Actual NetRevenue in USD for 1,050 units at 50.00.', 52500, '1,050 × 50.00 equals 52,500.00 USD.'),
  numeric('budget', 'Enter revised July Budget revenue in USD after 1,200 units are priced at 51.00.', 61200, '1,200 × 51.00 equals 61,200.00 USD.'),
  numeric('cash', 'Enter closing cash in USD after the July Budget price probe.', 67600, 'Opening cash of 100,000.00 plus CFO of −20,400.00 and CFI of −12,000.00 gives 67,600.00.'),
  numeric('estimate', 'Enter the March-close fixed 2027 latest estimate in USD using 165,000.00 Actual and 561,600.00 Forecast.', 726600, 'Add the two nonoverlapping ranges once.'),
  numeric('variance', 'Enter July Forecast minus revised Budget in USD using 62,400.00 and 61,200.00.', 1200, 'The signed revenue difference is +1,200.00 USD.'),
] };

export const capstoneChecklists = [
  prerequisites,
  ...milestones.map(milestone => ({ id: 'capstone-' + milestone.id, items: milestone.tasks })),
  validation,
];
