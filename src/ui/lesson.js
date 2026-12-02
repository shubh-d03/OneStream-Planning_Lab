import { chapters } from '../../content/curriculum.js';
import { chapterResources } from '../../content/resources.js';
import { glossary, troubleshootingCases } from '../../content/reference.js';
import { resourceDownload } from './library.js';
import { lessons, exerciseItems } from '../../content/lessons.js';
import { href } from '../routes.js';
<<<<<<< HEAD
import { recordAssessment } from '../progress/store.js';
=======
import { revenueSimulation } from '../simulations/revenue.js';
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
import { dimensionSimulation } from '../simulations/dimensions.js';
import { cubeViewSimulation } from '../simulations/cube-view.js';
import { planningSimulation, navigationSimulation, intersectionSimulation, sharedHierarchySimulation } from '../simulations/fundamentals.js';
import {
  metadataBatchSimulation, scenarioTimelineSimulation, cubeExtensionSimulation, workflowHierarchySimulation, submissionWorkflowSimulation,
} from '../simulations/planning-configuration.js';
import {
  cubeViewFiltersSimulation, formEligibilitySimulation, monthlyAllocationSimulation, entityParameterSimulation,
} from '../simulations/planning-forms.js';
import {
  revenuePlanSimulation, expensePlanSimulation, workforcePlanSimulation, assetPlanSimulation, workingCapitalSimulation,
} from '../simulations/financial-planning.js';
import {
  rollingForecastSimulation, scenarioCopySimulation, dataMappingSimulation, driverRuleSimulation, varianceSimulation,
} from '../simulations/forecast-integration.js';
import {
  planningDashboard, quickViewGuide, currencyReview, capstoneRehearsal, troubleshootingLab,
} from '../simulations/course-review.js';
import { button, el } from './dom.js';
import {
  accordion, adjacentNavigation, callout, chapterHeader, checklist, codeBlock, completionSummary,
<<<<<<< HEAD
  dataTable, diagram, exercise, knowledgeCheck, objectivePanel, panel, progressBar,
} from './components.js';

const simulations = {
  dimensions: dimensionSimulation, 'cube-view': cubeViewSimulation,
=======
  dataTable, diagram, exercise, knowledgeCheck, objectivePanel, pageTitle, panel, progressBar,
} from './components.js';

const simulations = {
  revenue: revenueSimulation, dimensions: dimensionSimulation, 'cube-view': cubeViewSimulation,
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
  planning: planningSimulation, navigation: navigationSimulation, intersection: intersectionSimulation,
  'shared-hierarchy': sharedHierarchySimulation,
  'metadata-batch': metadataBatchSimulation, 'scenario-timeline': scenarioTimelineSimulation, 'cube-extension': cubeExtensionSimulation,
  'workflow-hierarchy': workflowHierarchySimulation, 'submission-workflow': submissionWorkflowSimulation,
  'cube-view-filters': cubeViewFiltersSimulation, 'form-eligibility': formEligibilitySimulation,
  'monthly-allocation': monthlyAllocationSimulation, 'entity-parameter': entityParameterSimulation,
  'plan-revenue': revenuePlanSimulation, 'plan-expenses': expensePlanSimulation, 'plan-workforce': workforcePlanSimulation,
  'plan-asset': assetPlanSimulation, 'plan-working-capital': workingCapitalSimulation,
  'rolling-forecast': rollingForecastSimulation, 'scenario-copy': scenarioCopySimulation, 'data-mapping': dataMappingSimulation,
  'driver-rule': driverRuleSimulation, 'financial-variance': varianceSimulation,
  'planning-dashboard': planningDashboard, 'quick-view-guide': quickViewGuide, 'currency-review': currencyReview,
  'capstone-rehearsal': capstoneRehearsal, 'troubleshooting-lab': troubleshootingLab,
};
const pacingLabels = ['Introduction and objectives', 'Concept explanation', 'Visual demonstration', 'Guided exercise', 'Independent practice', 'Knowledge check and recap'];
<<<<<<< HEAD
=======
const day01Visual = {
  title: 'Nova’s planning cycle',
  source: './assets/illustrations/planning-cycle.svg',
  description: 'Sales assumptions supply units and price. The monthly plan computes revenue. Finance verifies the result in its reporting context.',
  caption: 'Conceptual diagram of Nova’s revenue planning cycle.',
  steps: ['Sales supplies units and price.', 'The monthly plan computes revenue.', 'Finance verifies the reporting context.'],
};
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398

function toc(items, onSection) {
  return el('nav', { 'aria-label': 'Chapter sections' },
    el('ul', { class: 'link-list' }, items.map(([id, label]) => el('li', {},
      el('button', { class: 'rail-link', 'data-section': id, type: 'button', onclick: () => onSection(id) }, label)))));
}

export function chapterPage(route, store, onSection, subscriptions) {
  const item = route.chapter;
  const before = chapters[item.day - 2];
  const after = chapters[item.day];
  const adjacent = adjacentNavigation(
    before ? { title: before.title, href: href('chapter/' + before.id) } : { title: 'Start Here', href: href('start') },
    after && { title: after.title, href: href('chapter/' + after.id) });
  const chapter = lessons.get(item.id);
<<<<<<< HEAD
=======
  if (!chapter) {
    return [pageTitle(item.title, 'This chapter is planned for a later release.', 'Day ' + item.day + ' · Module ' + route.module.week),
      panel('Planned practice', el('p', {}, item.practice), button('View module', { href: href('module/' + item.moduleId) })),
      adjacent];
  }
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398

  const required = [chapter.exercise, chapter.challenge].filter(record => record && !record.optional);
  const total = required.reduce((sum, record) => sum + exerciseItems(record).length, 0);
  const checked = state => required.reduce((sum, record) =>
    sum + exerciseItems(record).filter(entry => state.checklists[record.id]?.[entry.id]).length, 0);
  const progress = progressBar('Exercise checklist progress', 0, total);
  const compactProgress = progressBar('Exercise progress', 0, total);
  const checkLabel = el('p', { class: 'small muted' });
  const localCheckLabel = el('p', { class: 'small muted', role: 'status' });
  const completionStatus = el('p', { role: 'status', class: 'small muted' });

  const checks = (id, entries, ordered = false) => checklist(entries, store.state.checklists[id] ?? {}, (entry, checked) =>
    store.update(state => {
      state.checklists[id] ??= {};
      state.checklists[id][entry] = checked;
      if (!checked && required.some(record => record.id === id)) delete state.completed[chapter.id];
    }), ordered);
  const practice = record => exercise(record, checks(record.id, record.checklist),
    typeof record.steps[0] === 'object'
      ? checks(record.id, record.steps.map(step => ({ id: step.id, label: step.text })), true)
      : null);

  const bookmark = button('Bookmark', { iconName: 'bookmark', className: 'no-print', onClick: () => store.update(state => {
    const index = state.bookmarks.indexOf(chapter.id);
    if (index >= 0) state.bookmarks.splice(index, 1);
    else state.bookmarks.push(chapter.id);
  }) });
  const completion = button('Mark chapter complete', { iconName: 'check', primary: true, className: 'no-print', onClick: () => {
    if (checked(store.state) !== total) return;
    store.update(state => { state.completed[chapter.id] = new Date().toISOString(); });
  } });
  const notes = el('textarea', { rows: 4, maxlength: 4000 });
  notes.value = store.state.notes[chapter.id] ?? '';
  notes.addEventListener('input', () => store.update(state => { state.notes[chapter.id] = notes.value; }));

  const update = () => {
    const marked = store.state.bookmarks.includes(chapter.id);
    const done = checked(store.state);
    const completed = Boolean(store.state.completed[chapter.id]);
    bookmark.setAttribute('aria-pressed', String(marked));
    bookmark.lastChild.textContent = marked ? 'Bookmarked' : 'Bookmark';
    completion.disabled = completed || done < total;
    completion.lastChild.textContent = completed ? 'Chapter completed' : 'Mark chapter complete';
    const message = completed ? 'Self-reported chapter completion saved.' : 'Finish the practice checks to record chapter completion.';
    if (completionStatus.textContent !== message) completionStatus.textContent = message;
    progress.value = compactProgress.value = done;
    const text = done + ' of ' + total + ' practice checks complete';
    if (checkLabel.textContent !== text) checkLabel.textContent = localCheckLabel.textContent = text;
  };
  subscriptions.push(store.subscribe(update));
  update();

  const labels = new Map(chapter.sections);
  function section(id, tone, ...content) {
    return el('section', { class: 'chapter-section', id },
      el('header', { class: 'stack' }, tone && el('span', { class: 'section-label ' + tone.toLowerCase() }, tone),
        el('h2', { tabindex: '-1' }, labels.get(id))), content);
  }
  const contents = chapter.sections;
  const resources = chapterResources.get(chapter.day);
  const terms = glossary.filter(item => item.days.includes(chapter.day));
  const relatedIssues = troubleshootingCases.filter(item => item.days.includes(chapter.day));
  const notesLink = el('button', { class: 'rail-link', type: 'button', onclick: () => {
    onSection('complete');
    notes.focus();
  } }, 'Open personal notes');
  const guide = el('div', { class: 'stack' },
    callout('Practice record', 'Check steps you performed, observed or rehearsed. Record your practice mode in Personal notes. A checked step is self-reported. Instructors verify live OneStream work separately.'),
    el('div', { class: 'toolbar no-print' }, notesLink));

  const body = el('article', { class: 'chapter-body' },
    chapterHeader(chapter, el('div', { class: 'toolbar no-print' }, bookmark,
      button('Print', { iconName: 'printer', onClick: () => window.print() }))),
    el('div', { class: 'inline-toc no-print' }, accordion('On this page', toc(contents, onSection))),
    objectivePanel(chapter.objectives),
    chapter.pacing && accordion('60-minute session plan',
      dataTable('Scheduled activities', ['Activity', 'Minutes'], pacingLabels.flatMap((label, index) =>
        chapter.pacing[index] ? [[label, String(chapter.pacing[index])]] : [])),
      chapter.pacingNote && el('p', {}, chapter.pacingNote)),
    panel('Prerequisites', chapter.preparation && callout('Instructor-prepared checkpoint', chapter.preparation, 'warning'),
      checks(chapter.id + '-prerequisites', chapter.prerequisites)),
    panel('Chapter downloads',
      el('ul', { class: 'link-list library-links' }, resources.map(resource =>
        el('li', {}, resourceDownload(resource), el('small', { class: 'muted' }, resource.kind))))),
    section('learn', 'Learn', callout('Key concept', chapter.concept),
      panel('Nova business example', el('p', {}, chapter.businessContext)),
      chapter.learn?.map(block => panel(block.title, block.text && el('p', {}, block.text),
        block.rows && dataTable(block.title, block.columns, block.rows))),
<<<<<<< HEAD
      diagram(chapter.visual),
=======
      diagram(chapter.visual ?? day01Visual),
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
      chapter.additionalVisuals?.map(visual => diagram(visual)),
      terms.length ? accordion('Glossary for this chapter', el('ul', { class: 'link-list library-links' },
        terms.map(item => el('li', {}, el('a', { href: href('glossary', item.id) }, item.title))))) : null,
      accordion('Technical explanation', el('p', {}, chapter.technical),
        codeBlock('Example reporting context', chapter.context ?? 'FinancePlan / NovaUSA / Budget / 2027M7 / ProductA'))),
<<<<<<< HEAD
    section('explore', 'Explore', simulations[chapter.simulation](),
=======
    section('explore', 'Explore', simulations[chapter.simulation ?? 'revenue'](),
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
      accordion('Hint', el('p', {}, chapter.hint ?? 'Hold price at $50 and increase units by 100. Revenue should increase by $5,000.'))),
    section('implement', 'Implement', guide, practice(chapter.exercise),
      relatedIssues.length ? accordion('Related troubleshooting', el('ul', { class: 'link-list' },
        relatedIssues.map(item => el('li', {}, el('a', { href: href('troubleshooting', item.id) }, item.symptom))))) : null),
    chapter.challenge && section('practice', 'Implement',
      chapter.challenge.optional
        ? accordion('Optional practice · ' + chapter.challenge.minutes + ' minutes outside the session', practice(chapter.challenge))
        : practice(chapter.challenge),
      chapter.extension && accordion('Optional extension', el('p', {}, chapter.extension))),
    section('knowledge', '', el('p', { class: 'print-only' }, 'Use the interactive chapter to answer and review the knowledge check.'),
<<<<<<< HEAD
      knowledgeCheck(chapter.assessment, score => recordAssessment(store, chapter.assessment.id, score))),
=======
      knowledgeCheck(chapter.assessment, score => store.update(state => {
        const old = state.assessments[chapter.assessment.id] ?? { attempts: 0, bestScore: 0 };
        state.assessments[chapter.assessment.id] = {
          attempts: Math.min(old.attempts + 1, Number.MAX_SAFE_INTEGER), bestScore: Math.max(old.bestScore, score),
        };
      }))),
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
    section('complete', '',
      completionSummary('Chapter summary', chapter.summary, el('p', {}, chapter.next),
        chapter.followUp && button(chapter.followUp.label, { href: href(chapter.followUp.path), iconName: 'quiz' }),
        el('div', { class: 'stack compact-stack no-print' }, compactProgress, localCheckLabel, completion, completionStatus)),
      panel('Technical references', el('ul', {}, chapter.references.map(([label, url]) => el('li', {}, el('a', { href: url }, label))))),
      el('section', { class: 'card stack no-print' }, el('h2', {}, 'Personal notes'),
        el('label', { class: 'field' }, 'Day ' + chapter.day + ' notes (saved on this device)', notes))),
    adjacent);

  return el('div', { class: 'chapter-layout' }, body,
    el('aside', { class: 'chapter-rail', 'aria-label': 'Chapter reference' },
      el('section', { class: 'card rail-card' }, el('h2', {}, 'On this page'), toc(contents, onSection)),
      el('section', { class: 'card rail-card stack' }, el('h2', {}, 'Chapter progress'), progress, checkLabel),
      el('section', { class: 'card rail-card' }, el('h2', {}, 'Quick references'),
        el('ul', { class: 'link-list' },
          el('li', {}, el('a', { href: href('glossary') }, 'Glossary')),
          el('li', {}, el('a', { href: href('start') }, 'Training readiness'))))));
}
