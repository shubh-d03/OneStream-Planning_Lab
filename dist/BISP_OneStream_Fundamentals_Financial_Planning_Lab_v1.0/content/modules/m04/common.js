const design = {
  id: 'm04',
  navigation: 'In the approved client, open OnePlace › Workflow. Select the NovaUSA Budget workflow and July 2027, then open the assigned form in the Forms task. Use the instructor-tested calculation or refresh action for that scope and reopen the approved readback in OnePlace › Cube Views.',
  access: 'Use the assigned planner in the open disposable copy. The instructor verifies edit rights, the calculation action and the output report for the installed client.',
  checkpoint: 'Start from the restored Module 3 handoff. Record the opening values, the live input scope and the instructor’s tested restore path.',
  scope: [
    ['Application / cube', 'NovaPlanning / FinancePlan'],
    ['Entity / parent', 'NovaUSA / NovaGroup (effective)'],
    ['Scenario / period / view / consolidation', 'Budget / 2027M7 / Periodic / Local USD'],
    ['Origins', 'Forms for input. Use the instructor-confirmed calculation output Origin for readback.'],
    ['Other members', 'Flow, Intercompany and UD4–UD8 use None.'],
  ],
  recovery: 'Use the approved restore path for the captured opening values and no-data states. Run the same scoped processing and reopen the readback. If the scope, access or output differs from the expected values, stop and have the instructor restore or replace the copy.',
  references: [
    ['OneStream Getting Started, Input Forms', 'https://documentation.onestream.com/docs/Content/PDFs/Getting_Started_with_OneStream_Guide.pdf#page=30'],
    ['OneStream, Form Templates', 'https://documentation.onestream.com/docs/Content/PDFs/Data_Collection_Guide.pdf#page=121'],
    ['OneStream Application Tools Guide, Applying Formulas', 'https://documentation.onestream.com/docs/Content/PDFs/Application_Tools_Guide.pdf#page=79'],
  ],
};

export function planningChapter(day, { questions, references = [], ...content }) {
  const id = 'd' + day;
  return {
    id, moduleId: design.id, day, difficulty: 'Foundation', minutes: 60, pacing: [5, 10, 5, 25, 10, 5],
    prerequisites: [
      { id: 'scope', label: 'Confirm the Module 3 handoff and the prepared July scope, or select browser rehearsal.' },
      { id: 'baseline', label: 'Have the baseline inputs and expected readback ready for comparison.' },
    ],
    ...content,
    assessment: { id: id + '-knowledge', questions },
    references: [...design.references, ...references],
  };
}

export function liveExercise(day, { scope, ...content }) {
  return {
    id: 'EX-D' + day + '-01', minutes: 25, access: design.access,
    prerequisites: design.checkpoint, navigation: design.navigation, recovery: design.recovery,
    download: { label: 'Nova driver assumptions (CSV)', path: './resources/nova-planning-assumptions.csv' },
    ...content, scope: [...design.scope, ...scope],
  };
}

export function browserChallenge(day, content) {
  return {
    id: 'EX-D' + day + '-02', minutes: 10, access: 'Use the browser simulation and Personal notes.',
    prerequisites: 'Start from the calculator’s reset values.',
    navigation: 'Stay in the portal and open Explore above.',
    recovery: 'Reset assumptions and confirm the starting result.',
    issues: [['The result disappears', 'Check the values called out below the inputs. Confirm the field limits and decimal precision.']],
    checklist: [{ id: 'evidence', label: 'Recorded the trial assumptions, calculation and readback in my notes.' }],
    ...content,
  };
}
