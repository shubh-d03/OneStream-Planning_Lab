export const workflow = ['OneStream Getting Started, Workflow status and tasks', 'https://documentation.onestream.com/docs/Content/PDFs/Getting_Started_with_OneStream_Guide.pdf#page=22'];
export const addin = ['OneStream 9.0.4, Quick Views with screenshots', 'https://documentation.onestream.com/9.0.4/Content/Design%20and%20Reference/Excel%20Add-In/Quick%20Views.html'];
export const ribbon = ['OneStream 9.0.4, Excel Add-In Refresh and Submit', 'https://documentation.onestream.com/9.0.4/Content/Design%20and%20Reference/Excel%20Add-In/OneStream%20Ribbon.html'];
export const security = ['OneStream System Administration Guide, layered data security', 'https://documentation.onestream.com/docs/Content/PDFs/System_Administration_Guide.pdf#page=63'];
export const extraction = ['OneStream Application Tools Guide, Load/Extract Application Artifacts', 'https://documentation.onestream.com/docs/Content/PDFs/Application_Tools_Guide.pdf#page=278'];

export const choice = (id, prompt, options, answer, explanation) => ({ id, kind: 'choice', prompt, options, answer, explanation });
export const number = (id, prompt, answer, explanation) => ({ id, kind: 'number', prompt, answer, tolerance: 0.01, explanation });
export const step = (id, text) => ({ id, text });

export const julyScope = 'FinancePlan / NovaUSA / NovaGroup / Budget / 2027M7 / Periodic / Local USD';
export const inputScope = 'Forms / Sales / ProductA / CCSales. Flow, Intercompany and UD4–UD8 None.';

const sections = [
  ['learn', 'Understand the process'], ['explore', 'Explore the example'], ['implement', 'Guided exercise'],
  ['practice', 'Independent practice'], ['knowledge', 'Knowledge check'], ['complete', 'Review and complete'],
];

export function lesson(day, { questions, ...content }) {
  return {
    id: 'd' + day, moduleId: 'm06', day, difficulty: 'Foundation', minutes: 60, pacing: [5, 10, 5, 25, 10, 5], sections,
    prerequisites: [
      step('handoff', 'Review the Module 5 recovery checkpoint and identify the approved training copy.'),
      step('scope', 'Confirm the expected results and instructor-approved access, or use the browser rehearsal.'),
    ],
    ...content, assessment: { id: 'd' + day + '-knowledge', questions },
  };
}

export function exercise(day, content) {
  return {
    id: 'EX-D' + day + '-01', minutes: 25,
    access: 'Use the assigned role in an instructor-approved training environment.',
    prerequisites: 'Confirm the installed version, allowed scope, relevant reports and recovery path with the instructor.',
    recovery: 'Stop if the result differs or the scope is unclear. Retain the evidence and ask the instructor to restore the recorded training state before retrying.',
    checklist: [step('evidence', 'Recorded the scope, practice mode, expected and observed result, and final handoff or recovery.')],
    ...content,
  };
}

export function practice(day, content) {
  return {
    id: 'EX-D' + day + '-02', minutes: 10, access: 'Use the browser demonstration, supplied references and your notes.',
    prerequisites: 'Complete the main exercise or its rehearsal.', navigation: 'Use the Explore and Learn sections above.',
    rehearsal: 'Record the decision and the evidence you would show in the training environment.',
    recovery: 'Reset the browser example or return to the verified readback before comparing.',
    issues: [['The result differs', 'Check which evidence, version and scope apply to this example.']],
    checklist: [step('evidence', 'Recorded the comparison and explained my next check.')], ...content,
  };
}
