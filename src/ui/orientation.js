import { course } from '../../content/course-settings.js';
import { readiness } from '../../content/orientation.js';
import { href } from '../routes.js';
import { accordion, callout, checklist, dataTable, pageTitle, panel, progressBar } from './components.js';
import { button, el } from './dom.js';

const resource = './resources/planning-readiness.txt';

export function startPage(store) {
  const environment = course.environment;
  const unconfirmed = 'Awaiting instructor confirmation';
  const readinessProgress = progressBar('Training readiness', 0, readiness.items.length);
  const readinessStatus = el('p', { class: 'small muted', role: 'status' });
  const updateReadiness = () => {
    const count = readiness.items.filter(item => store.state.checklists[readiness.id]?.[item.id]).length;
    readinessProgress.value = count;
    readinessStatus.textContent = count + ' of ' + readiness.items.length + ' readiness checks complete';
  };
  const readinessList = checklist(readiness.items, store.state.checklists[readiness.id] ?? {}, (id, checked) => {
    store.update(state => {
      state.checklists[readiness.id] ??= {};
      state.checklists[readiness.id][id] = checked;
    });
    updateReadiness();
  });
  updateReadiness();

  return [
    pageTitle('Start Here', 'Set up for the lab, confirm safe access and learn how to work through the Nova exercises.'),
    panel('What the course covers',
      el('p', {}, 'This 30-hour foundation course runs across six weeks. It takes you from the structure of a OneStream application through financial planning, reporting, forecasting and an end-to-end Nova planning exercise.'),
      el('p', {}, 'It is for new planners, finance analysts and technical team members. Be comfortable with basic arithmetic, a simple spreadsheet and month, currency, revenue and expense labels. You can learn the OneStream concepts here without prior product, coding or administration experience.')),
    panel('The Nova Manufacturing case',
      el('p', {}, 'Nova is a fictional manufacturer with entities in the United States, India and Europe. The training application is NovaPlanning and its reporting cube is FinancePlan. Each lesson applies a practical task to the same company, planning year and named objects. Start with local currency when reconciling the example results.')),
    panel('Version and environment',
      dataTable('Training environment configuration', ['Setting', 'Current value'], [
<<<<<<< HEAD
        ['Portal release', 'v' + course.version],
=======
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
        ['Documentation reference edition', environment.referenceEdition],
        ['Approved sandbox label', environment.sandboxLabel ?? unconfirmed],
        ['OneStream platform version', environment.platformVersion ?? unconfirmed],
        ['Authoring or read-only client', environment.client ?? unconfirmed],
        ['Excel Add-In (when needed)', environment.addInVersion ?? unconfirmed],
        ['Last instructor verification', environment.verifiedOn ?? unconfirmed],
      ]),
      el('p', {}, 'The instructor confirms the environment, exact client navigation, assigned role and sandbox contents. The documentation reference edition records the source consulted.'),
      callout('Sandbox and permissions', 'Use only the instructor-approved Nova copy. Verify read rights for demonstrations, scoped metadata maintenance for Day 4 and scoped Cube View authoring for Day 12. The instructor supplies the starting checkpoint and recovery method before any write. Use the rehearsal option if your access is pending.', 'warning')),
    panel('How to work through a chapter',
      el('dl', { class: 'definition-list' },
        el('dt', {}, 'Learn'), el('dd', {}, 'Read the objectives and follow the diagram to understand the business task.'),
        el('dt', {}, 'Explore'), el('dd', {}, 'Try the conceptual browser model. Change one selection at a time and check the result.'),
        el('dt', {}, 'Implement'), el('dd', {}, 'Follow the configuration and steps in the approved sandbox, or open the rehearsal instructions in the same section.')),
      el('ol', {},
        el('li', {}, 'Check the chapter prerequisites and save the starting values or reference view.'),
        el('li', {}, 'Follow the numbered steps. Mark what you completed and record whether you performed, observed or rehearsed the task.'),
        el('li', {}, 'Compare your result with the expected layout or values. Use the hint, troubleshooting and recovery sections if the result differs.'),
        el('li', {}, 'Check each quiz answer for feedback, then submit the full attempt. Aim for at least 80% and retry when you need more practice.'))),
    panel('Progress, interruptions and recovery',
      el('p', {}, 'The lab saves checked steps, best scores, bookmarks and notes in the current browser. After reopening the same address, resume from the dashboard or use the side navigation. Export a JSON backup in Settings before changing browsers or site addresses.'),
      el('p', {}, 'If an exercise is interrupted, record the last verified step and the exact member, view and selection you used. Reopen the same exercise and verify the live state before continuing. Use the documented restore or ask the instructor to reset the assigned copy.'),
      callout('How verification works', 'The portal records self-reported exercise completion. Your instructor independently verifies any work performed in OneStream.'),
<<<<<<< HEAD
      el('p', {}, el('a', { href: './guides/learner.html' }, 'Learner guide'), ' · ',
        el('a', { href: './guides/instructor.html' }, 'Instructor guide'), ' · ',
        el('a', { href: './guides/compatibility.html' }, 'Technical compatibility')),
=======
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
      accordion('Use the portal alongside OneStream',
        el('p', {}, 'Keep the lab and the approved client side by side. Collapse the left navigation for more reading space and use On this page to jump to the exercise. Use the printable chapter or readiness sheet for a small display.')),
      el('div', { class: 'toolbar no-print' }, button('Progress settings', { href: href('settings'), iconName: 'settings' }))),
    panel('Training-readiness checklist', readinessProgress, readinessStatus, readinessList,
      el('div', { class: 'toolbar no-print' },
        button('Download readiness checklist', { href: resource, download: true, iconName: 'download' }),
        button('Open Day 1', { href: href('chapter/d01'), primary: true, iconName: 'book' }),
        button('Open Day 4', { href: href('chapter/d04'), iconName: 'layers' }),
        button('Open Day 12', { href: href('chapter/d12'), iconName: 'grid' }))),
  ];
}
