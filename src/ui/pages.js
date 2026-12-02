import { chapters, modules } from '../../content/curriculum.js';
import { course } from '../../content/course-settings.js';
import { exerciseItems, lessons } from '../../content/lessons.js';
import { moduleReviews } from '../../content/module-reviews.js';
import { capstoneStatus } from '../progress/capstone.js';
import { href } from '../routes.js';
import { button, el, icon } from './dom.js';
import {
<<<<<<< HEAD
  accordion, badgeIcon, checklist, completionSummary, logo, pageTitle, panel, pill,
=======
  accordion, badgeIcon, callout, checklist, codeBlock, completionSummary, logo, pageTitle, panel, pill,
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
  printBrand, progressBar, resourceCard,
} from './components.js';

export function chapterStatus(item, state) {
<<<<<<< HEAD
=======
  if (!item.available) return ['Planned', ''];
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
  if (state.completed[item.id]) return ['Completed', 'complete'];
  const lesson = lessons.get(item.id);
  const work = [lesson.exercise, lesson.challenge].filter(Boolean).some(exercise =>
    Object.values(state.checklists[exercise.id] ?? {}).some(Boolean));
  if (state.lastRoute === item.id || state.notes[item.id] || state.assessments[lesson.assessment.id] || work) {
    return ['In progress', 'in-progress'];
  }
  return ['Not started', 'available'];
}

export function statistics(state) {
  const completed = chapters.filter(entry => state.completed[entry.id]).length;
  const moduleCount = modules.filter(module => {
    const review = moduleReviews.get(module.id);
    return module.chapters.every(item => item.available && state.completed[item.id]) &&
      (!review || review.items.every(item => state.checklists[review.id]?.[item.id]));
  }).length;
  const attempts = [...lessons.values()].filter(item => state.assessments[item.assessment.id]);
  const quiz = attempts.length ? Math.round(attempts.reduce((sum, item) =>
    sum + state.assessments[item.assessment.id].bestScore / item.assessment.questions.length * 100, 0) / attempts.length) : null;
  return { completed, moduleCount, quiz, ratio: Math.round(completed / chapters.length * 100) };
}

function stat(title, value, name, detail, bar) {
  return el('div', { class: 'card stat' },
    el('div', { class: 'stat-head' }, icon(name), title),
    el('strong', {}, value), bar ?? el('small', {}, detail));
}

function startPath(state) {
  const resume = chapters.find(item => item.id === state.lastRoute && item.available);
  return resume ? 'chapter/' + resume.id : 'start';
}

export function dashboard(state) {
  const data = statistics(state);
  const modes = [
    ['book', '', 'Learn', 'Understand the planning concepts', 'learn'],
    ['spark', 'explore', 'Explore', 'Try the browser simulation', 'explore'],
    ['target', 'implement', 'Implement', 'Practise in the training sandbox', 'implement'],
  ];
  const hero = el('section', { class: 'hero' },
    el('div', { class: 'hero-copy' },
      el('div', { class: 'hero-brand' }, logo(), el('span', { class: 'eyebrow' }, 'BISP Trainings')),
      el('h1', {}, course.title),
      el('p', {}, 'Learn how a manufacturing business builds, reviews and updates a financial plan in OneStream. Work through one practical session at a time.'),
      el('div', { class: 'toolbar no-print' },
        button('Continue learning', { href: href(startPath(state)), primary: true, iconName: 'book' }),
        button('Browse curriculum', { href: href('module/m01'), iconName: 'layers' })),
      el('div', { class: 'hero-meta' },
        el('span', {}, icon('calendar'), '6 weeks'), el('span', {}, icon('clock'), '30 hours'), el('span', {}, icon('target'), 'Foundation level'))),
    el('div', { class: 'hero-path no-print' }, el('h2', {}, 'How you’ll learn'),
      modes.map(([name, tone, label, detail, section]) =>
        el('a', { class: 'path-item', href: href('chapter/d01', section) },
          badgeIcon(name, tone), el('span', {}, el('strong', {}, label), el('small', {}, detail))))));
  const grid = el('section', { class: 'stack', 'aria-label': 'Course modules' },
    el('div', { class: 'section-heading' }, el('h2', {}, 'Course modules'), el('span', { class: 'small muted' }, '30 chapters · 1 hour per day')),
    el('div', { class: 'modules-grid' }, modules.map(module => {
      const done = module.chapters.filter(item => state.completed[item.id]).length;
      return el('a', { class: 'card card-link module-card', href: href('module/' + module.id) },
        el('div', { class: 'module-meta' }, badgeIcon(module.icon, ['','implement','explore'][(module.week - 1) % 3]), pill('Week ' + module.week)),
        el('h3', {}, module.title), el('p', {}, module.summary),
        el('span', { class: 'small muted' }, done + ' of 5 chapters completed'));
    })));
  return [hero,
    el('section', { class: 'stats', 'aria-label': 'Learning progress' },
      stat('Course progress', data.ratio + '%', 'chart', '', progressBar('Course progress', data.ratio)),
      stat('Chapters completed', data.completed + ' / 30', 'book', 'One hour per chapter'),
      stat('Modules completed', data.moduleCount + ' / 6', 'layers', 'Five chapters per module'),
      stat('Quiz performance', data.quiz === null ? '—' : data.quiz + '%', 'quiz', data.quiz === null ? 'No attempts yet' : 'Average of best scores')),
    grid,
    el('div', { class: 'dashboard-bottom' },
      panel('Capstone project', el('p', {}, 'Carry Nova’s assumptions through a scoped plan change, reconciliation and reviewer handoff.'),
        button('View capstone', { href: href('capstone'), iconName: 'flag' })),
      panel('Learning resources', linkList([
        ['Planning readiness checklist', 'resources?section=planning-readiness', 'file'], ['Glossary', 'glossary', 'book'], ['Troubleshooting', 'troubleshooting', 'help'],
      ])))];
}

const linkList = links => el('ul', { class: 'link-list' },
  links.map(([label, path, name]) => el('li', {}, el('a', { href: href(path) }, name && icon(name), label))));

export function chapterList(entries, state) {
  return el('ul', { class: 'route-list' }, entries.map(item => {
    const [status, tone] = chapterStatus(item, state);
    return el('li', {},
      el('a', { class: 'card card-link list-item', href: href('chapter/' + item.id) },
        el('span', { class: 'list-title' }, el('small', {}, 'Day ' + item.day), el('strong', {}, item.title)),
        pill(status, tone)));
  }));
}

export function modulePage(module, store) {
  const review = moduleReviews.get(module.id);
<<<<<<< HEAD
  const header = pageTitle(module.title, review.outcome, 'Module ' + module.week + ' · Week ' + module.week);
  const days = chapterList(module.chapters, store.state);
=======
  const header = pageTitle(module.title, review?.outcome ?? module.summary, 'Module ' + module.week + ' · Week ' + module.week);
  const days = chapterList(module.chapters, store.state);
  if (!review) {
    return [header, days, panel('Module review', el('p', {}, 'The module review will be added with the complete module. Use the chapter list to see the planned sequence.'))];
  }
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
  const meter = progressBar('Module completion checklist', 0, review.items.length);
  const status = el('p', { class: 'small muted', role: 'status' });
  const chapterCount = module.chapters.length;
  const lastDay = module.chapters.at(-1).day;
  const next = chapters.find(chapter => chapter.day === lastDay + 1);
  const update = () => {
    const count = review.items.filter(item => store.state.checklists[review.id]?.[item.id]).length;
    const complete = module.chapters.filter(item => store.state.completed[item.id]).length;
    meter.value = count;
    const evidence = complete + ' of ' + chapterCount + ' chapters and ' + count + ' of ' + review.items.length + ' review checks complete.';
    status.textContent = complete === chapterCount && count === review.items.length ? 'Module ' + module.week + ' complete. ' + evidence : evidence;
  };
  const checks = checklist(review.items, store.state.checklists[review.id] ?? {}, (item, value) => {
    store.update(state => {
      state.checklists[review.id] ??= {};
      state.checklists[review.id][item] = value;
    });
    update();
  });
  update();
  return [header, days,
    panel('Module review',
      el('p', {}, 'Use the final five minutes of Day ' + lastDay + '. Try each case and expand it to compare your answer.'),
      ...review.cases.map(([question, answer]) => accordion(question, el('p', {}, answer)))),
    panel('Module completion checklist',
      el('p', {}, 'Mark all five chapters complete and check the review evidence below. The lab records self-reported completion.'),
      meter, status, checks, next
        ? button('Continue to Day ' + next.day, { href: href('chapter/' + next.id), iconName: 'book' })
        : button('Open the capstone workspace', { href: href('capstone'), iconName: 'flag' })),
    ...review.resources.map(item => resourceCard(item.title, item.description, item.file, item.action))];
}

export function supplementalPage(type, store) {
  switch (type) {
    case 'progress': {
      const state = store.state;
      const { completed, moduleCount, ratio, quiz } = statistics(state);
      const bookmarks = chapters.filter(item => state.bookmarks.includes(item.id));
      const grades = [...lessons.values()].filter(item => state.assessments[item.assessment.id]);
      const notes = chapters.filter(item => state.notes[item.id]?.trim());
      const exercises = [...lessons.values()].flatMap(item => [item.exercise, item.challenge].filter(Boolean));
      const evidenceCount = exercises.filter(item =>
        exerciseItems(item).every(check => state.checklists[item.id]?.[check.id])).length;
      const capstone = capstoneStatus(state);
      return [pageTitle('Learning progress', 'Review chapter completion, your best quiz score and bookmarked chapters.'),
        completionSummary('Completion summary', 'This record reflects your work in this browser. BISP Trainings provides the course as an independent educational resource.',
          progressBar('Overall chapter completion', ratio),
          el('p', {}, completed + ' of 30 chapters · ' + moduleCount + ' of 6 modules · ' + (quiz === null ? 'No quiz attempts yet' : 'Average of best scores ' + quiz + '%')),
          el('p', { class: 'small muted' }, evidenceCount + ' of ' + exercises.length + ' guided and independent exercise checklists recorded locally.'),
          button('Continue learning', { href: href(startPath(state)), primary: true, iconName: 'book' })),
        panel('Modules', el('ul', { class: 'link-list library-links' }, modules.map(module => {
          const review = moduleReviews.get(module.id);
          const daysDone = module.chapters.filter(item => state.completed[item.id]).length;
          const reviewDone = review.items.filter(item => state.checklists[review.id]?.[item.id]).length;
          return el('li', {}, el('a', { href: href('module/' + module.id) }, 'Module ' + module.week + ' · ' + module.title),
            el('small', { class: 'muted' }, daysDone + ' of ' + module.chapters.length + ' chapters · ' + reviewDone +
              ' of ' + review.items.length + ' review checks'));
        }))),
        panel('Capstone submission',
          el('p', {}, capstone.completeCount + ' of ' + capstone.stages.length + ' milestones with tasks and evidence. ' +
            (capstone.ready ? 'Submission evidence recorded.' : 'Submission evidence in progress.')),
          button('Open capstone and completion record', { href: href('capstone'), iconName: 'flag' })),
        panel('Bookmarks', bookmarks.length ? chapterList(bookmarks, state) : el('p', {}, 'Bookmarked chapters will appear here.')),
        notes.length > 0 && panel('Personal notes', el('ul', { class: 'link-list' }, notes.map(item =>
          el('li', {}, el('a', { href: href('chapter/' + item.id, 'complete') }, 'Day ' + item.day + ' · ' + item.title))))),
        grades.length > 0 && panel('Knowledge checks', el('ul', { class: 'link-list' }, grades.map(item => {
          const score = state.assessments[item.assessment.id];
          return el('li', {}, el('a', { href: href('chapter/' + item.id, 'knowledge') },
            'Day ' + item.day + ' · ' + score.bestScore + ' of ' + item.assessment.questions.length + ' correct · ' +
            score.attempts + (score.attempts === 1 ? ' attempt' : ' attempts')));
        }))),
        completed > 0 && panel('Completed chapters', chapterList(chapters.filter(item => state.completed[item.id]), state))];
    }
<<<<<<< HEAD
=======
    case 'components':
      return componentPreview();
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
    default:
      return [pageTitle('Page unavailable', 'This address does not match a page in the learning lab.'),
        button('Return to dashboard', { href: href('dashboard'), primary: true, iconName: 'home' })];
  }
}

<<<<<<< HEAD
=======
function componentPreview() {
  return [pageTitle('Component preview', 'Use these live examples to verify shared controls and compare their appearance in both themes.'),
    panel('Learning components', linkList([
      ['Chapter header, objectives and prerequisites', 'chapter/d01', 'book'],
      ['Key concept, business example, technical disclosure and enlarged diagram', 'chapter/d01?section=learn', 'layers'],
      ['Simulation and hint', 'chapter/d01?section=explore', 'spark'],
      ['Exercise, configuration table, step checklist, warning and troubleshooting', 'chapter/d04?section=implement', 'target'],
      ['Interactive hierarchy and classification', 'chapter/d04?section=explore', 'layers'],
      ['Monthly financial grid', 'chapter/d12?section=explore', 'grid'],
      ['Knowledge check', 'chapter/d01?section=knowledge', 'quiz'],
      ['Completion summary and adjacent navigation', 'chapter/d01?section=complete', 'checkCircle'],
      ['Downloadable resource card', 'resources', 'download'],
    ])),
    panel('Controls and states',
      el('div', { class: 'toolbar' }, pill('Planned'), pill('Not started', 'available'), pill('In progress', 'in-progress'), pill('Completed', 'complete')),
      progressBar('Example progress', 45),
      codeBlock('Copy control', 'FinancePlan / NovaUSA / Budget / 2027M7'),
      callout('Warning', 'Verify the training sandbox before opening a practical exercise.', 'warning'),
      callout('Expected result', '$60,000.00 in the worked July budget example.', 'success'),
      el('a', { class: 'card card-link list-item', href: href('chapter/d01') },
        badgeIcon('search'), el('span', { class: 'list-title' }, el('strong', {}, lessons.get('d01').title),
          el('small', {}, 'Example search result · Day 1')), pill('Chapter')))];
}

>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
export { printBrand };
