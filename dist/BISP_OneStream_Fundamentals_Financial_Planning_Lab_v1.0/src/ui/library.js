import { chapters } from '../../content/curriculum.js';
import { glossary, troubleshootingCases } from '../../content/reference.js';
import { resourceLibrary } from '../../content/resources.js';
import { href } from '../routes.js';
import { pageTitle, pill, selectField } from './components.js';
import { el } from './dom.js';

function filterResults({ id, label, placeholder, items, matches, render, selected, filters = [], clearTarget }) {
  const initial = items.find(item => item.id === selected);
  const input = el('input', { id, class: 'input', type: 'search', placeholder });
  const count = el('p', { role: 'status', class: 'small muted' });
  const results = el('div', { class: 'stack' });
  const form = el('form', { class: 'card stack no-print', role: 'search', 'aria-label': label.replace(/^Search /, ''),
    onsubmit: event => event.preventDefault() },
    el('label', { class: 'field', for: id }, label, input),
    filters.length ? el('div', { class: 'library-filters' }, filters.map(filter => filter.node)) : null,
    initial && el('a', { href: href(clearTarget) }, 'Show all entries'), count);
  input.value = initial ? (initial.title ?? initial.symptom) : '';

  function update(exact = null) {
    const terms = input.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    const available = exact ? [exact] : items.filter(item => matches(item, terms) &&
      filters.every(filter => filter.accept(item)));
    count.textContent = available.length + (available.length === 1 ? ' result' : ' results');
    results.replaceChildren(...(available.length
      ? available.map(render)
      : [el('p', { class: 'card' }, 'No matches. Try a different word or clear a filter.')]));
  }
  input.addEventListener('input', () => update());
  for (const filter of filters) filter.node.addEventListener('change', () => update());
  update(initial);
  return [form, results];
}

const includes = (terms, ...fields) => {
  const text = fields.flat().join(' ').toLocaleLowerCase();
  return terms.every(term => text.includes(term));
};
const moduleName = number => number === 7 ? 'Capstone' : 'Module ' + number;

function chapterLinks(days, section = 'learn') {
  return el('ul', { class: 'link-list library-links' }, days.map(day => {
    const chapter = chapters[day - 1];
    return el('li', {}, el('a', { href: href('chapter/' + chapter.id, section) }, 'Day ' + day + ' · ' + chapter.title));
  }));
}

export function resourceDownload(item) {
  return el('a', { href: item.file, download: true }, item.title + ' (' + item.format + ')');
}

function resourceCard(item) {
  return el('article', { class: 'card stack compact-stack' },
    el('div', { class: 'label-row' }, pill(item.kind), pill(item.purpose)),
    el('h2', {}, resourceDownload(item)),
    el('p', {}, item.description + ' ' + item.use),
    el('p', { class: 'small muted' }, item.modules.map(moduleName).join(' · ')));
}

export function resourcePage(selected) {
  function filter(id, label, allLabel, options, accepts) {
    const { field, select } = selectField(id, label, [['', allLabel], ...options]);
    return { node: field, accept: item => !select.value || accepts(item, select.value) };
  }
  const values = field => [...new Set(resourceLibrary.map(item => item[field]))].sort().map(value => [value, value]);
  const filters = [
    filter('library-module', 'Module', 'All modules', [1, 2, 3, 4, 5, 6, 7].map(number => [number, moduleName(number)]),
      (item, value) => item.modules.includes(Number(value))),
    filter('library-format', 'File type', 'All file types', values('format'), (item, value) => item.format === value),
    filter('library-purpose', 'Purpose', 'All purposes', values('purpose'), (item, value) => item.purpose === value),
  ];
  return [pageTitle('Resources', 'Download the datasets and job aids used in the chapters and capstone.'),
    el('p', {}, 'Check the usage label before working in OneStream. General sample data and illustrative templates are for review and preparation. The clean January batch requires the approved Day 23 parser and training scope.'),
    ...filterResults({ id: 'resource-search', label: 'Search resources', placeholder: 'Try workforce, metadata or January',
      items: resourceLibrary, selected, filters, clearTarget: 'resources', render: resourceCard,
      matches: (item, terms) => includes(terms, item.title, item.file, item.description, item.use, item.kind,
        item.format, item.purpose, item.modules.map(moduleName)) })];
}

export function glossaryPage(selected) {
  return [pageTitle('Glossary', 'Find plain-language definitions and see where each term is used.'),
    ...filterResults({ id: 'glossary-search', label: 'Search glossary', placeholder: 'Try POV or Data unit',
      items: glossary, selected, clearTarget: 'glossary',
      matches: (item, terms) => includes(terms, item.title, item.definition, item.example),
      render: item => el('article', { class: 'card stack compact-stack' },
        el('h2', {}, item.title), el('p', {}, item.definition), item.example && el('p', {}, item.example),
        chapterLinks(item.days)) })];
}

export function troubleshootingPage(selected) {
  const details = item => [
    ['Likely causes', item.causes], ['Diagnostic steps', item.diagnose],
    ['Suggested correction', item.fix], ['Verification', item.verify],
    ...(item.safety ? [['Safety and permissions', item.safety]] : []),
  ];
  return [pageTitle('Troubleshooting', 'Find a symptom, test likely causes and verify the correction in the authorised scope.'),
    ...filterResults({ id: 'issue-search', label: 'Search troubleshooting', placeholder: 'Try read-only, mapping or blank',
      items: troubleshootingCases, selected, clearTarget: 'troubleshooting',
      matches: (item, terms) => includes(terms, item.topic, item.symptom, details(item)),
      render: item => el('article', { class: 'card stack compact-stack' },
        el('div', {}, pill(item.topic)), el('h2', {}, item.symptom),
        el('dl', { class: 'issue-details' }, details(item).map(([name, text]) =>
          [el('dt', {}, name), el('dd', {}, text)])),
        item.days.length ? chapterLinks(item.days, 'implement') : el('a', { href: href('settings') }, 'Open learner data settings')) })];
}
