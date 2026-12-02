import { course } from '../../content/course-settings.js';
import { button, el, icon, iconButton } from './dom.js';

export const logo = () => el('span', { class: 'logo-frame' },
  el('img', { src: course.logo, alt: '', width: 1057, height: 531 }));
export const printBrand = () => el('div', { class: 'print-only' },
  el('div', { class: 'print-brand' }, logo(), el('strong', {}, course.provider)));
export const badgeIcon = (name, tone = '') => el('span', { class: 'badge-icon ' + tone }, icon(name));
export const pill = (label, tone = '') => el('span', { class: 'pill ' + tone }, label);
export const progressBar = (label, value, max = 100) =>
  el('progress', { class: 'progress', value, max, 'aria-label': label }, String(value) + ' / ' + max);
export const panel = (title, ...body) => el('section', { class: 'card stack' }, el('h2', {}, title), body);
export const callout = (title, description, tone = '') =>
  el('div', { class: 'callout ' + tone }, el('strong', {}, title), el('p', {}, description));
export const accordion = (title, ...body) => el('details', { class: 'hint' }, el('summary', {}, title), body);
export const pageTitle = (title, description, pretitle) => el('header', { class: 'page-title' },
  pretitle && el('div', { class: 'eyebrow' }, pretitle), el('h1', {}, title), description && el('p', {}, description));
export const objectivePanel = objectives => panel('Learning objectives',
  el('ul', {}, objectives.map(value => el('li', {}, value))));

export function chapterHeader(chapter, actions) {
  return el('header', { class: 'chapter-header' },
    el('div', { class: 'eyebrow' }, 'Day ' + chapter.day + ' · Module ' + Number(chapter.moduleId.slice(1))),
    el('h1', {}, chapter.title),
    el('p', {}, chapter.overview),
    el('div', { class: 'chapter-meta' }, pill(chapter.minutes + ' minutes'), pill(chapter.difficulty), actions));
}

export function checklist(items, selected, change, ordered = false) {
  return el(ordered ? 'ol' : 'div', { class: ordered ? 'checklist exercise-steps' : 'checklist' }, items.map(item => {
    const label = el('label', { class: 'check' }, el('input', {
      type: 'checkbox', value: item.id, checked: selected[item.id] === true,
      onchange: event => change(item.id, event.target.checked),
    }), el('span', {}, item.label));
    return ordered ? el('li', {}, label) : label;
  }));
}

export function selectField(id, label, options, attrs = {}) {
  const select = el('select', { class: 'input', id, 'aria-labelledby': id + '-label', ...attrs },
    options.map(([value, name]) => el('option', { value }, name)));
  return { select, field: el('label', { class: 'field', for: id },
    el('span', { id: id + '-label' }, label), select) };
}

export function dataTable(caption, columns, rows) {
  return el('div', { class: 'table-wrap', tabindex: '0', role: 'region', 'aria-label': caption },
    el('table', {}, el('caption', {}, caption),
      el('thead', {}, el('tr', {}, columns.map(label => el('th', { scope: 'col' }, label)))),
      el('tbody', {}, rows.map(row => el('tr', {}, row.map((cell, index) =>
        index === 0 ? el('th', { scope: 'row' }, cell) : el('td', {}, cell)))))));
}

export function codeBlock(label, text) {
  const result = el('span', { class: 'small muted', role: 'status' });
  const copy = button('Copy', { iconName: 'copy', onClick: async () => {
    try {
      await navigator.clipboard.writeText(text);
      result.textContent = 'Copied.';
    } catch {
      result.textContent = 'Clipboard unavailable. Select the text to copy it.';
    }
  } });
  return el('div', { class: 'code-block' },
    el('div', { class: 'section-heading' }, el('strong', {}, label), el('div', { class: 'toolbar no-print' }, copy, result)),
    el('pre', {}, el('code', {}, text)));
}

export function diagram({ title, source, description, caption, steps }) {
  const image = el('img', { src: source, alt: description, decoding: 'async' });
  const largeImage = el('img', { alt: description, decoding: 'async' });
  const dialog = el('dialog', { class: 'media-dialog', 'aria-label': title });
  const close = iconButton('Close enlargement', 'close', () => dialog.close());
  dialog.append(el('div', { class: 'dialog-head' }, el('h2', {}, title), close),
    el('figure', {}, el('div', { class: 'media-scroll', tabindex: '0', role: 'region', 'aria-label': title }, largeImage),
      el('figcaption', {}, caption)));
  const enlarge = button('Enlarge image', {
    iconName: 'expand', className: 'no-print', onClick: () => {
      if (!largeImage.hasAttribute('src')) largeImage.src = source;
      dialog.showModal();
    },
  });
  enlarge.setAttribute('aria-haspopup', 'dialog');
  enlarge.setAttribute('aria-label', 'Enlarge image: ' + title);
  dialog.addEventListener('close', () => enlarge.focus());
  return el('div', { class: 'stack' },
    el('figure', { class: 'diagram' + (steps ? ' diagram-alternate' : '') }, image,
      steps && el('ol', { class: 'diagram-steps' }, steps.map(step => el('li', {}, step))),
      el('figcaption', {}, caption), enlarge), dialog);
}

export const troubleshooting = issues => el('div', { class: 'stack' },
  issues.map(([symptom, fix]) => accordion(symptom, el('p', {}, fix))));

export function exercise(record, evidence, steps) {
  const download = record.download ?? (record.file ? { path: './resources/planning-readiness.txt', label: record.file } : null);
  return el('section', { class: 'card stack' },
    el('div', { class: 'label-row' }, el('h3', {}, record.title), pill(record.id), pill(record.minutes + ' min'), record.optional && pill('Optional')),
    el('p', {}, record.requirement), el('p', {}, el('strong', {}, 'Objective. '), record.objective),
    callout('Where to practise', record.navigation),
    el('p', {}, el('strong', {}, 'Access. '), record.access),
    el('p', {}, el('strong', {}, 'Preparation. '), record.prerequisites,
      download && [' Download the ', el('a', { href: download.path, download: true }, download.label), '.']),
    record.rehearsal && accordion('Rehearse without sandbox access', el('p', {}, record.rehearsal)),
    dataTable('Configuration values', ['Planning context', 'Training value'], record.scope),
    record.snippets && accordion('Member filters and expressions',
      record.snippets.map(([label, value]) => codeBlock(label, value))),
    el('h4', {}, steps ? 'Exercise steps' : 'Procedure'),
    steps ?? el('ol', {}, record.steps.map(step => el('li', {}, step))),
    callout('Intermediate result', record.intermediate),
    callout('Expected result', record.expected, 'success'),
    record.layouts?.map(layout => dataTable(layout.caption, layout.columns, layout.rows)),
    el('p', {}, el('strong', {}, 'Verify. '), record.verify),
    accordion('Common mistakes, troubleshooting and recovery',
      troubleshooting(record.issues), el('p', {}, record.recovery)),
    el('h4', {}, 'Evidence checklist'), evidence);
}

export function knowledgeCheck(assessment, onSubmit) {
  const questions = assessment.questions.map(question => {
    const feedback = el('div', { class: 'feedback', role: 'status' });
    const controls = question.kind === 'number'
      ? [el('input', { class: 'input', type: 'number', step: 'any', required: true, 'aria-label': question.prompt })]
      : question.options.map((option, index) => el('input', {
        type: 'radio', value: index, name: assessment.id + '-' + question.id, required: index === 0,
      }));
    const valid = () => question.kind === 'number'
      ? Math.abs(controls[0].valueAsNumber - question.answer) <= question.tolerance
      : controls[question.answer].checked;
    const review = () => {
      const correct = valid();
      feedback.replaceChildren(callout(correct ? 'Correct' : 'Review this answer', question.explanation, correct ? 'success' : 'error'));
      return correct;
    };
    const check = button('Check answer', {
      'aria-label': 'Check answer: ' + question.prompt,
      onClick: () => { if (controls[0].reportValidity()) review(); },
    });
    for (const control of controls) control.addEventListener('input', () => feedback.replaceChildren());
    const fieldset = el('fieldset', {}, el('legend', {}, question.prompt),
      question.kind === 'number' ? controls : controls.map((control, index) => el('label', { class: 'check' }, control, question.options[index])),
      el('div', { class: 'question-actions' }, check), feedback);
    return { controls, feedback, fieldset, review };
  });
  const scoreStatus = el('p', { class: 'small', role: 'status', tabindex: '-1' });
  const retry = button('Retry', { onClick: () => {
    form.reset();
    for (const item of questions) {
      item.feedback.replaceChildren();
      item.fieldset.disabled = false;
    }
    submit.disabled = false;
    retry.disabled = true;
    scoreStatus.textContent = 'New attempt. Your best score is saved.';
    questions[0].controls[0].focus();
  } });
  retry.disabled = true;
  const submit = el('button', { class: 'button primary', type: 'submit' }, 'Check answers');
  const form = el('form', { class: 'assessment stack no-print', onsubmit: event => {
    event.preventDefault();
    let correct = 0;
    for (const { fieldset, review } of questions) {
      if (review()) correct++;
      fieldset.disabled = true;
    }
    onSubmit(correct);
    submit.disabled = true;
    retry.disabled = false;
    scoreStatus.textContent = correct + ' of ' + questions.length + ' correct (' +
      Math.round(correct / questions.length * 100) + '%). Review the feedback or try again.';
    scoreStatus.focus();
  } }, el('p', { class: 'muted' }, 'Check each answer as you go. Use Check answers to record the full attempt. Aim for 80%. Retry as often as you need.'),
  questions.map(item => item.fieldset), el('div', { class: 'toolbar' }, submit, retry), scoreStatus);
  return form;
}

export function resourceCard(title, description, file, action = 'Download checklist') {
  return el('article', { class: 'resource card' }, badgeIcon('file'), el('h3', {}, title), el('p', {}, description),
    el('div', { class: 'toolbar' }, button(action, { iconName: 'download', href: file, download: true })));
}

export const completionSummary = (title, description, ...content) => el('section', { class: 'card stack' },
  el('div', { class: 'hero-brand' }, logo(), el('span', { class: 'eyebrow' }, course.provider)),
  el('h2', {}, title), el('p', {}, description), content);

export function adjacentNavigation(previous, next) {
  const item = (entry, label) => entry && el('a', { class: 'card card-link', href: entry.href },
    el('span', { class: 'small muted' }, label), el('strong', {}, entry.title));
  return el('nav', { class: 'chapter-nav no-print', 'aria-label': 'Adjacent chapters' },
    item(previous, 'Previous'), item(next, 'Next'));
}
