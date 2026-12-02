import { modules } from '../../content/curriculum.js';
import { lessons } from '../../content/lessons.js';
import { glossary, troubleshootingCases } from '../../content/reference.js';
import { resourceLibrary } from '../../content/resources.js';

function textFields(value) {
  if (typeof value === 'string') return [value];
  if (!value || typeof value !== 'object') return [];
  return Object.entries(value).flatMap(([key, child]) =>
    ['id', 'source', 'path', 'url', 'optional', 'image'].includes(key) ? [] : textFields(child));
}

const entry = (kind, title, path, section, context, fields) =>
  ({ kind, title, path, section, context, passages: textFields(fields) });
const entries = () => [
  ...[...lessons.values()].map(lesson => entry('Chapter', lesson.title, 'chapter/' + lesson.id, undefined,
    'Day ' + lesson.day, [
      lesson.summary, lesson.overview, lesson.concept, lesson.sections, lesson.objectives, lesson.pacingNote,
      lesson.businessContext, lesson.preparation, lesson.prerequisites,
      lesson.learn, lesson.visual, lesson.additionalVisuals, lesson.technical, lesson.context, lesson.hint,
      lesson.exercise, lesson.challenge, lesson.extension, lesson.assessment.questions.map(q => q.prompt), lesson.next,
    ])),
  ...modules.map(module => entry('Module', module.title, 'module/' + module.id, undefined, 'Module ' + module.week, module.summary)),
  ...glossary.map(item => entry('Glossary', item.title, 'glossary', item.id, 'Glossary', [item.definition, item.example])),
  ...resourceLibrary.map(item => entry('Resource', item.title, 'resources', item.id, item.format, [item.description, item.use, item.kind, item.file])),
  ...troubleshootingCases.map(item => entry('Troubleshooting', item.symptom, 'troubleshooting', item.id, item.topic,
    [item.causes, item.diagnose, item.fix, item.verify, item.safety])),
  entry('Page', 'Start Here', 'start', undefined, 'Orientation', 'Training readiness, sandbox access and getting started'),
  entry('Page', 'Nova planning capstone', 'capstone', undefined, 'Capstone',
    'Project milestones, reconciliation evidence, submission handover and instructor rubric'),
];

const normalize = value => value.normalize('NFKD').replace(/\p{Mark}/gu, '').toLowerCase();
let index;

function preview(passages, body, terms) {
  if (!passages.length) return '';
  const scores = body.map(line => terms.filter(term => line.includes(term)).length);
  const position = scores.indexOf(Math.max(...scores));
  const line = passages[position];
  if (line.length <= 170) return line;
  const hits = terms.map(term => body[position].indexOf(term)).filter(offset => offset >= 0);
  const start = hits.length ? Math.max(Math.min(...hits) - 34, 0) : 0;
  return (start ? '…' : '') + line.slice(start, start + 165).trim() + (start + 165 < line.length ? '…' : '');
}

export function searchCourse(query) {
  const phrase = normalize(query.trim());
  const terms = [...new Set(phrase.split(/\s+/).filter(Boolean))];
  if (!terms.length) return [];
  index ??= entries().map(item => ({
    item, heading: normalize(item.title + ' ' + item.context), body: item.passages.map(normalize),
  }));
  return index.flatMap(({ item, heading, body }) => {
    if (!terms.every(term => heading.includes(term) || body.some(line => line.includes(term)))) return [];
    const titleHits = terms.filter(term => heading.includes(term)).length;
    const score = (heading.includes(phrase) ? 30 : 0) + titleHits * 8 +
      (body.some(line => line.includes(phrase)) ? 5 : 0);
    return [{ ...item, score, preview: preview(item.passages, body, terms) }];
  }).sort((a, b) => b.score - a.score);
}
