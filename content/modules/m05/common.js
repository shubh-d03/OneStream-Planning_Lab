export const cubeViewReference = ['OneStream, Cube View column and row calculations', 'https://documentation.onestream.com/docs/Content/Design%20and%20Reference/Cube%20Views/Create%20CVC%20and%20CVR%20Calculations.html'];
export const workflowReference = ['OneStream Getting Started, Workflow status and tasks', 'https://documentation.onestream.com/docs/Content/PDFs/Getting_Started_with_OneStream_Guide.pdf#page=22'];

export const context = [['Application / cube', 'NovaPlanning / FinancePlan'], ['Entity / effective parent', 'NovaUSA / NovaGroup'],
  ['View / consolidation', 'Periodic / Local USD'], ['Sales scope', 'Sales / ProductA / CCSales. Flow, IC and UD4–UD8 None.']];

const sections = [['learn', 'Understand the process'], ['explore', 'Explore the example'], ['implement', 'Guided sandbox exercise'],
  ['practice', 'Independent practice'], ['knowledge', 'Knowledge check'], ['complete', 'Review and complete']];

export function lesson(day, { questions, ...content }) {
  return {
    id: 'd' + day, moduleId: 'm05', day, difficulty: 'Foundation', minutes: 60, pacing: [5, 10, 5, 25, 10, 5], sections,
    prerequisites: [
      { id: 'handoff', label: 'Review the Module 4 checkpoint and identify the approved practice copy, or use the browser rehearsal.' },
      { id: 'scope', label: 'Identify the source data, expected values and any write boundaries listed below.' },
    ],
    ...content,
    assessment: { id: 'd' + day + '-knowledge', questions },
  };
}

export function exercise(day, { scope, ...content }) {
  return {
    id: 'EX-D' + day + '-01', minutes: 25,
    access: 'Use the assigned role in an instructor-approved training copy. Ask the instructor to execute any control outside your role.',
    prerequisites: 'Record the opening context and before-state. Confirm the instructor’s version-specific procedure and tested recovery path.',
    recovery: 'Stop if scope or results differ. Keep the task and before-state evidence. Restore the confirmed training inputs or replace the disposable copy, then reopen and reconcile.',
    checklist: [{ id: 'evidence', label: 'Recorded scope, practice mode, expected and observed results and recovery evidence.' }],
    ...content, scope: [...context, ...scope],
  };
}

export function practice(day, content) {
  return {
    id: 'EX-D' + day + '-02', minutes: 10, access: 'Use the browser simulation and Personal notes.',
    prerequisites: 'Start from the original example.', navigation: 'Use Explore above.',
    rehearsal: 'Record the comparison and explain your evidence in Personal notes.',
    recovery: 'Reset the scenario example before continuing.',
    issues: [['The result differs', 'Review the selected context, opening assumptions and comparison periods.']],
    checklist: [{ id: 'evidence', label: 'Recorded the result and explained the change.' }],
    ...content,
  };
}

export const choice = (id, prompt, options, answer, explanation) => ({ id, kind: 'choice', prompt, options, answer, explanation });
export const number = (id, prompt, answer, explanation) => ({ id, kind: 'number', prompt, answer, tolerance: 0.01, explanation });
