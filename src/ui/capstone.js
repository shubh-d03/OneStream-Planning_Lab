import { chapters } from '../../content/curriculum.js';
import {
  architecture, capstoneAssessment, capstoneModes, capstoneTitle, clientRequirements, files, milestones, prerequisites, rubric, validation,
} from '../../content/capstone.js';
import { capstoneStatus, evidenceLimit, reviewerLimit, rubricMaximum, suggestedScore, validCapstoneReview } from '../progress/capstone.js';
<<<<<<< HEAD
import { recordAssessment } from '../progress/store.js';
=======
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
import { href } from '../routes.js';
import { accordion, callout, checklist, dataTable, diagram, knowledgeCheck, logo, pageTitle, panel, progressBar, selectField } from './components.js';
import { button, el } from './dom.js';
import { capstoneReference } from './capstone-reference.js';

const chapterLink = (id, title, section) => el('a', { href: href('chapter/' + id, section) }, title);
const checklistDownload = 'capstone-submission-checklist.txt';
const download = (title, file) => el('a', { href: './resources/' + file, download: true }, title);
const setText = (node, value) => { if (node.textContent !== value) node.textContent = value; };
const scoreText = (result, max) => result ? result.bestScore + ' / ' + max + ' best · ' + result.attempts + (result.attempts === 1 ? ' attempt' : ' attempts') : 'Awaiting attempt';
const reviewScore = (status, review) => status.score === null ? 'Awaiting instructor review' :
  status.score + ' / ' + rubricMaximum + (review.outdated ? ' · earlier evidence, review update needed' :
    status.score >= suggestedScore ? ' · at or above suggested threshold' : ' · below suggested threshold');

function editEvidence(store, change) {
  store.update(state => {
    change(state);
    if (state.capstoneProject.review) state.capstoneProject.review.outdated = true;
  });
}

function taskChecks(store, id, items, ordered = false) {
  return checklist(items, store.state.checklists[id] ?? {}, (key, checked) =>
    editEvidence(store, state => {
      state.checklists[id] ??= {};
      state.checklists[id][key] = checked;
    }), ordered);
}

function note(label, initial, save) {
  const input = el('textarea', { class: 'input', rows: 3, maxlength: evidenceLimit });
  input.value = initial;
  input.addEventListener('input', () => save(input.value));
  return el('label', { class: 'field' }, label, input);
}

function milestoneCard(store, item) {
  const record = store.state.capstoneProject.evidence[item.id] ?? { evidence: '', observations: '' };
  const field = (name, label) => note(label, record[name], value => editEvidence(store, state => {
    state.capstoneProject.evidence[item.id] ??= { evidence: '', observations: '' };
    state.capstoneProject.evidence[item.id][name] = value;
  }));
  const mark = el('small', { class: 'muted' });
  const title = el('summary', {}, el('strong', {}, item.title), mark);
  const details = el('details', { class: 'card capstone-milestone' }, title,
    el('div', { class: 'stack' },
      el('p', { class: 'small muted' }, item.timing),
      taskChecks(store, 'capstone-' + item.id, item.tasks, true),
      el('p', {}, el('strong', {}, 'Deliverable. '), item.deliverable),
      el('p', {}, item.prompt),
      field('evidence', 'Evidence for ' + item.title),
      field('observations', 'Observations for ' + item.title + ' (optional)'),
      accordion('Hint and lesson references', el('p', {}, item.hint),
        el('ul', {}, item.lessons.map(([id, label]) => el('li', {}, chapterLink(id, label)))))));
  const jump = button(item.title, { onClick: () => {
    details.open = true;
    title.focus({ preventScroll: true });
    details.scrollIntoView({ block: 'start' });
  } });
  return { details, jump, mark };
}

function rubricPanel(store) {
  const current = store.state.capstoneProject.review;
  const feedback = el('p', { class: 'small muted', role: 'status' });
  const scores = Object.fromEntries(rubric.map(category => [category.id, el('input', {
    class: 'input', type: 'number', min: 0, max: category.max, step: 1, required: true,
    'aria-label': category.title + ' score', value: current?.scores[category.id],
  })]));
  const reviewer = el('input', { class: 'input', required: true, maxlength: reviewerLimit, value: current?.reviewer });
  const date = el('input', { class: 'input', type: 'date', required: true, value: current?.date });
  const submit = el('button', { class: 'button primary', type: 'submit' }, 'Record instructor review');
  const form = el('form', { class: 'stack', onsubmit: event => {
    event.preventDefault();
    if (!capstoneStatus(store.state).ready) return;
    const review = { reviewer: reviewer.value.trim(), date: date.value, outdated: false,
      scores: Object.fromEntries(rubric.map(({ id }) => [id, scores[id].valueAsNumber])) };
    if (!validCapstoneReview(review)) {
      setText(feedback, 'Enter a reviewer, a valid date and whole points within every category limit.');
      return;
    }
    store.update(state => { state.capstoneProject.review = review; });
    setText(feedback, 'Instructor review recorded for this evidence.');
  } },
  dataTable('Implementation rubric · ' + rubricMaximum + ' points', ['Category', 'Evidence for full credit', 'Maximum', 'Score'],
    rubric.map(row => [row.title, row.evidence, String(row.max), scores[row.id]])),
  el('div', { class: 'two-col' }, el('label', { class: 'field' }, 'Instructor reviewer or reference', reviewer),
    el('label', { class: 'field' }, 'Review date', date)),
  el('div', { class: 'toolbar' }, submit), feedback);
  const blocked = el('p', { class: 'small muted' });
  const element = panel('Instructor assessment rubric',
    el('p', {}, 'The instructor reviews the submitted evidence and records whole points. Award zero for absent evidence, partial credit for incomplete evidence, and full credit when the stated evidence is correct and complete. The suggested score is ' + suggestedScore + ' / ' + rubricMaximum + '.'),
    el('p', {}, 'The score is a local record of a review. The reviewer confirms what was performed, observed or rehearsed. Changes to submitted evidence flag the previous review for an update.'),
    el('p', { class: 'grid-scroll-note small muted' }, 'Scroll the rubric table to enter each score.'),
    form, blocked);
  return { element, update(status) {
    submit.disabled = !status.ready;
    blocked.hidden = status.ready;
    setText(blocked, 'Record all required evidence and the Day 30 assessment attempt to make the submission ready for review.');
  } };
}

function submissionSummary(store) {
  const result = el('div', { class: 'stack' });
  const heading = el('h2', { tabindex: '-1' }, 'Final submission and course completion');
  const element = el('section', { class: 'card stack capstone-submission' },
    el('div', { class: 'hero-brand no-print' }, logo(), el('span', { class: 'eyebrow' }, 'BISP Trainings')),
    heading, el('p', { class: 'print-only capstone-print-title' }, capstoneTitle),
    el('p', {}, 'BISP Trainings course record for the work saved in this browser. OneStream certification is issued separately by OneStream.'),
    result,
    el('div', { class: 'toolbar no-print' },
      button('Print submission summary', { iconName: 'printer', onClick: () => window.print() }),
      button('Download submission checklist', { href: './resources/' + checklistDownload, download: true, iconName: 'download' }),
      button('Export learner progress', { href: href('settings'), iconName: 'file' })));
  return {
    element, heading, update(status) {
      const state = store.state;
      const project = state.capstoneProject;
      const total = chapters.filter(chapter => state.completed[chapter.id]).length;
      const completed = total === chapters.length && status.ready;
      const acknowledged = project.review && !project.review.outdated && status.ready;
      const heading = completed ? 'Coursework and capstone submission recorded' : 'Course record in progress';
      const details = milestones.filter(item => project.evidence[item.id]?.evidence.trim() || project.evidence[item.id]?.observations.trim());
      result.replaceChildren(
        callout(heading, completed ? (acknowledged ? 'An instructor review is recorded for this submission.' : 'The capstone submission is ready for instructor review.') :
          'Complete the remaining chapters or capstone items listed below.', completed ? 'success' : ''),
        dataTable('Recorded progress and review', ['Item', 'Record'], [
          ['Chapters completed', total + ' / ' + chapters.length],
          ['Evidence mode', capstoneModes[project.mode] ?? 'Awaiting selection'],
          ['Prerequisites', status.prepDone + ' / ' + prerequisites.items.length],
          ['Milestones with evidence', status.completeCount + ' / ' + milestones.length],
          ['Validation checks', status.validationDone + ' / ' + validation.items.length],
          ['Handover', status.handoverReady ? 'Recorded' : 'Awaiting entry'],
          ['Day 30 final assessment', scoreText(status.finalAssessment, 5)],
          ['Automated capstone knowledge check', scoreText(status.browserAssessment, capstoneAssessment.questions.length)],
          ['Instructor evidence review', reviewScore(status, project.review)],
          ...(project.review ? [['Reviewer', project.review.reviewer], ['Review date', project.review.date]] : []),
        ]),
        project.review && dataTable('Recorded instructor review scores', ['Category', 'Points'],
          rubric.map(row => [row.title, project.review.scores[row.id] + ' / ' + row.max])),
        details.length > 0 && el('div', { class: 'stack capstone-recorded-notes' }, el('h3', {}, 'Milestone evidence'),
          details.map(item => {
            const entry = project.evidence[item.id];
            return el('section', { class: 'stack compact-stack' }, el('h4', {}, item.title),
              entry.evidence.trim() && el('p', {}, entry.evidence),
              entry.observations.trim() && el('p', {}, el('strong', {}, 'Observations. '), entry.observations));
          })),
        status.handoverReady && el('div', { class: 'stack compact-stack capstone-recorded-notes' },
          el('h3', {}, 'Solution handover'), el('p', {}, project.handover)));
    },
  };
}

export function capstonePage(store, subscriptions) {
  const mode = selectField('capstone-mode', 'Evidence mode', [['', 'Choose a mode'], ...Object.entries(capstoneModes)]);
  mode.select.value = store.state.capstoneProject.mode;
  mode.select.addEventListener('change', () => editEvidence(store, state => { state.capstoneProject.mode = mode.select.value; }));
  const tracker = progressBar('Milestones with tasks and evidence', 0, milestones.length);
  const trackerStatus = el('p', { role: 'status', class: 'small muted' });
  const cards = milestones.map(item => milestoneCard(store, item));
  const reviewer = rubricPanel(store);
  const submitted = submissionSummary(store);
  const assessStatus = el('p', { class: 'small muted', role: 'status' });
<<<<<<< HEAD
  const check = knowledgeCheck(capstoneAssessment, score => recordAssessment(store, capstoneAssessment.id, score));
=======
  const check = knowledgeCheck(capstoneAssessment, score => store.update(state => {
    const previous = state.assessments[capstoneAssessment.id] ?? { bestScore: 0, attempts: 0 };
    state.assessments[capstoneAssessment.id] = {
      attempts: Math.min(previous.attempts + 1, Number.MAX_SAFE_INTEGER), bestScore: Math.max(previous.bestScore, score),
    };
  }));
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
  function update() {
    const status = capstoneStatus(store.state);
    tracker.value = status.completeCount;
    setText(trackerStatus, status.completeCount + ' of ' + milestones.length + ' milestones with tasks and evidence. Checks and notes save in this browser.');
    for (const [index, stage] of status.stages.entries()) setText(cards[index].mark,
      stage.done + ' of ' + stage.total + ' tasks · ' + (stage.hasEvidence ? 'Evidence recorded' : 'Evidence needed'));
    setText(assessStatus, 'Browser check: ' + scoreText(status.browserAssessment, capstoneAssessment.questions.length) +
      '. Day 30 final assessment: ' + scoreText(status.finalAssessment, 5) + '.');
    reviewer.update(status);
    submitted.update(status);
  }
  update();
  subscriptions.push(store.subscribe(update));
  return el('article', { class: 'stack capstone-workspace' },
    pageTitle(capstoneTitle, 'Act as a junior OneStream financial planning consultant. Connect Nova’s monthly Actuals, Budget and Forecast, then hand over a reconciled July planning decision.', 'BISP Trainings capstone'),
    panel('Project brief',
      el('p', {}, 'Reuse the work from Days 1–28. On Day 29, verify the January Actuals evidence and run or rehearse the controlled July Budget UnitPrice change from 50.00 to 51.00 USD. On Day 30, review the results, validate recovery and finish your handover. Use the separate Day 21 Forecast revision as comparison evidence.'),
      el('div', { class: 'toolbar' },
        button('Open Day 29 case', { href: href('chapter/d29'), iconName: 'flag' }),
        button('Open Day 30 final assessment', { href: href('chapter/d30', 'knowledge'), iconName: 'quiz' }),
        button('Go to submission summary', { onClick: () => {
          submitted.heading.focus({ preventScroll: true });
          submitted.heading.scrollIntoView({ block: 'start' });
        } }))),
    panel('Client requirements',
      dataTable('Nova Manufacturing business requirements', ['Area', 'Requirement'], clientRequirements)),
    panel('Solution architecture and configuration',
      diagram({ title: 'Nova capstone flow', source: './assets/illustrations/nova-capstone-flow.svg',
        description: 'Verified model and Actuals feed a scoped July plan change, its calculation and the reviewer handoff.',
        caption: 'Reuse the prepared NovaPlanning application and its verified input and reporting paths.',
        steps: ['Verify the model, workflows and January Actuals evidence.', 'Change one July driver and run or rehearse approved processing.', 'Reconcile and restore the result before review.'] }),
      accordion('Open configuration reference', dataTable('Prepared solution objects', ['Area', 'Configuration'], architecture))),
    panel('Prerequisites and training files', mode.field,
      el('p', {}, 'For live work, use instructor-approved versions, roles and disposable scopes. Keep January Import, July Budget and the separate Forecast evidence distinct. Record observations or browser work under the appropriate mode.'),
      taskChecks(store, prerequisites.id, prerequisites.items),
      el('ul', {}, files.map(([title, file]) => el('li', {}, download(title, file))))),
    panel('Milestone tracker', tracker, trackerStatus, el('div', { class: 'capstone-milestone-links' }, cards.map(card => card.jump))),
    ...cards.map(card => card.details),
    panel('Validation and handover',
      taskChecks(store, validation.id, validation.items),
      note('Concise solution handover', store.state.capstoneProject.handover, value => editEvidence(store, state => { state.capstoneProject.handover = value; }))),
    panel('Automated checks',
      el('p', {}, 'Use the browser check to test the calculation results. The Day 30 final assessment is a separate course requirement. The instructor review uses submitted implementation evidence.'),
      chapterLink('d30', 'Open Day 30 final assessment', 'knowledge'), assessStatus, check),
    reviewer.element,
    capstoneReference(),
    accordion('Optional extended capstone',
      el('p', {}, 'Outside the scheduled 30 hours, reproduce the July comparison for another seeded entity in its local currency. Then model another rolling horizon across year-end. Submit a separate explanation of what remains unavailable and how you would validate it. Use a separate instructor-approved copy for any extra live work.')),
    submitted.element);
}
