export const moduleTwoReview = {
  id: 'm02-completion',
  outcome: 'Explain how metadata, scenarios, cubes and workflow support a financial planning process.',
  items: [
    { id: 'metadata', label: 'I recorded the approved metadata scope, comparison and recovery evidence.' },
    { id: 'scenarios', label: 'I distinguished Budget and Forecast settings and their input periods.' },
    { id: 'cube', label: 'I checked the FinancePlan assignments, currencies and account properties.' },
    { id: 'workflow', label: 'I verified the Forms binding, selected workflow unit and review dependency or rehearsed those checks.' },
    { id: 'handoff', label: 'I identified the separate open Module 3 copy and recorded what the instructor still needs to verify.' },
  ],
  cases: [
    ['A metadata load failed after the description changed. What comes next?', 'Compare the target with its recorded before-state and have the instructor restore it before a retry.'],
    ['Why is February visible in Forecast workflow but absent as Forecast input?', 'The time display and form scope are separate controls. The Nova design uses Q1 Actual and starts Forecast input in April.'],
    ['Which artifact does the Forms child point to?', 'Input Forms Profile Name points to FP_NovaDrivers. The profile contains FT_NovaDrivers, backed by CV_NovaDrivers.'],
    ['What should be verified before Module 3?', 'Recover or isolate the completed test unit. Provide the open authoring copy, verified module report context, Q1 Actual read fixture and correct planner permissions.'],
  ],
  resources: [
    { title: 'Scenario reference table', description: 'Compare the scenario members, time periods, access scope and expected Nova values.', file: './resources/scenario-reference.txt', action: 'Download scenario reference' },
    { title: 'Planning configuration checklist', description: 'Verify metadata, scenario, cube, Forms and review dependencies before authoring in Module 3.', file: './resources/planning-configuration-checklist.txt', action: 'Download planning checklist' },
    { title: 'Planning recovery checkpoint', description: 'Record before-state, review evidence, recovery and the Module 3 handoff.', file: './resources/planning-recovery-checkpoint.txt', action: 'Download planning recovery checkpoint' },
  ],
};
