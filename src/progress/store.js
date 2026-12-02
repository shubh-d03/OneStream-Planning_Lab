import { chapters } from '../../content/curriculum.js';
import { course } from '../../content/course-settings.js';
import { lessons, exerciseItems } from '../../content/lessons.js';
import { readiness } from '../../content/orientation.js';
import { moduleReviews } from '../../content/module-reviews.js';
import { capstoneAssessment, capstoneChecklists } from '../../content/capstone.js';
import { newCapstoneProject, validateCapstoneProject } from './capstone.js';

const key = 'bisp.onestreamLab.progress';
const chapterIds = new Set(chapters.map(item => item.id));
const checklistIds = new Map([
  [readiness.id, new Set(readiness.items.map(item => item.id))],
  ...[...moduleReviews.values()].map(review => [review.id, new Set(review.items.map(item => item.id))]),
  ...capstoneChecklists.map(group => [group.id, new Set(group.items.map(item => item.id))]),
]);
const scoreLimit = new Map([[capstoneAssessment.id, capstoneAssessment.questions.length]]);
for (const chapter of lessons.values()) {
  checklistIds.set(chapter.id + '-prerequisites', new Set(chapter.prerequisites.map(item => item.id)));
  for (const exercise of [chapter.exercise, chapter.challenge].filter(Boolean)) {
    checklistIds.set(exercise.id, new Set(exerciseItems(exercise).map(item => item.id)));
  }
  scoreLimit.set(chapter.assessment.id, chapter.assessment.questions.length);
}
const capstoneIds = new Set(['scope', 'change', 'reconciliation', 'variance', 'handoff']);
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const all = (map, validate) => object(map) && Object.entries(map).every(([id, value]) => validate(id, value));
const integer = (value, min, max) => Number.isInteger(value) && value >= min && value <= max;
const timestamp = value => typeof value === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(value) && Number.isFinite(Date.parse(value));
const empty = () => ({
  lastRoute: null, completed: {}, bookmarks: [], notes: {}, checklists: {}, assessments: {}, capstone: {}, capstoneProject: newCapstoneProject(),
});
const envelope = state => ({ schemaVersion: 1, courseId: course.id, state });

export function validateProgress(data) {
  const s = data?.state;
  if (data?.schemaVersion !== 1 || data.courseId !== course.id || !object(s)) {
    throw new Error('Choose a version 1 progress file for this course.');
  }
  if (!(s.lastRoute === null || chapterIds.has(s.lastRoute))
    || !Array.isArray(s.bookmarks) || new Set(s.bookmarks).size !== s.bookmarks.length || !s.bookmarks.every(id => chapterIds.has(id))
    || !all(s.completed, (id, value) => chapterIds.has(id) && timestamp(value))
    || !all(s.notes, (id, value) => chapterIds.has(id) && typeof value === 'string' && value.length <= 4000)
    || !all(s.checklists, (id, items) => all(items, (item, value) => checklistIds.get(id)?.has(item) && typeof value === 'boolean') && checklistIds.has(id))
    || !all(s.assessments, (id, score) => object(score) && scoreLimit.has(id)
      && integer(score.bestScore, 0, scoreLimit.get(id)) && integer(score.attempts, 1, Number.MAX_SAFE_INTEGER))
    || !all(s.capstone, (id, score) => capstoneIds.has(id) && integer(score, 0, 2))) {
    throw new Error('This file contains invalid learner progress.');
  }
  return {
    lastRoute: s.lastRoute, completed: s.completed, bookmarks: s.bookmarks, notes: s.notes,
    checklists: s.checklists,
    assessments: Object.fromEntries(Object.entries(s.assessments).map(([id, score]) => [
      id, { bestScore: score.bestScore, attempts: score.attempts },
    ])),
    capstone: s.capstone,
    capstoneProject: validateCapstoneProject(s.capstoneProject),
  };
}

<<<<<<< HEAD
export function recordAssessment(store, id, score) {
  store.update(state => {
    const previous = state.assessments[id] ?? { bestScore: 0, attempts: 0 };
    state.assessments[id] = {
      bestScore: Math.max(previous.bestScore, score),
      attempts: Math.min(previous.attempts + 1, Number.MAX_SAFE_INTEGER),
    };
  });
}

=======
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
export function createStore() {
  let state = empty();
  let savedRaw;
  let persistent = true;
  let warning = '';
  try {
    savedRaw = localStorage.getItem(key);
    if (savedRaw) {
      try { state = validateProgress(JSON.parse(savedRaw)); }
      catch { warning = 'The saved progress could not be read. This session starts with an empty record.'; }
    }
  } catch {
    persistent = false;
  }
  const listeners = new Set();
  const notify = () => listeners.forEach(listener => listener());
  function refresh() {
    try {
      const raw = localStorage.getItem(key);
      if (raw === savedRaw) return;
      state = raw ? validateProgress(JSON.parse(raw)) : empty();
      savedRaw = raw;
      warning = '';
      persistent = true;
    } catch {
      // Preserve the current in-memory session if the new record cannot be read.
    }
  }
  function write(next, failureMessage) {
    try {
      const raw = JSON.stringify(envelope(next));
      localStorage.setItem(key, raw);
      savedRaw = raw;
      persistent = true;
      warning = '';
    } catch {
      persistent = false;
      if (failureMessage) {
        notify();
        throw new Error(failureMessage);
      }
    }
    state = next;
    notify();
  }
  return {
    get state() { return state; },
    get status() { return warning || (persistent ? '' : 'Browser storage is unavailable. Export to keep this session’s progress.'); },
    refresh,
    update(change) {
      refresh();
      const next = structuredClone(state);
      change(next);
      write(next);
    },
    restore(data) {
      write(validateProgress(data), 'The browser could not save the restored record. Your previous progress is still active.');
    },
    reset() {
      write(empty(), 'The browser could not reset the record. Your previous progress is still active.');
    },
    export() {
      refresh();
      return JSON.stringify(envelope(state), null, 2);
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
