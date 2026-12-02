import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';
import { capstoneAssessment, capstoneChecklists, files, milestones, prerequisites, rubric, validation } from '../content/capstone.js';
import { chapters } from '../content/curriculum.js';
import { course } from '../content/course-settings.js';
import { capstoneStatus, evidenceLimit, newCapstoneProject, rubricMaximum, validCapstoneReview } from '../src/progress/capstone.js';
import { validateProgress } from '../src/progress/store.js';
import { capstoneReview } from '../src/simulations/review-calculations.js';

const legacy = () => ({
  schemaVersion: 1, courseId: course.id,
  state: { lastRoute: 'd30', completed: {}, bookmarks: ['d29'], notes: { d27: 'Earlier note' },
    checklists: {}, assessments: {}, capstone: { scope: 2, variance: 1 } },
});
const awarded = () => Object.fromEntries(rubric.map(({ id, max }) => [id, max]));
const review = () => ({ reviewer: 'Training reviewer', date: '2026-12-02', scores: awarded(), outdated: false });

test('the six milestones, 100-point rubric and offline file paths match the course', async () => {
  assert.equal(milestones.length, 6);
  assert.equal(new Set(capstoneChecklists.map(group => group.id)).size, 8);
  for (const group of capstoneChecklists) assert.equal(new Set(group.items.map(item => item.id)).size, group.items.length);
  const days = new Map(chapters.map(chapter => [chapter.id, chapter.moduleId]));
  assert.equal(new Set(milestones.flatMap(item => item.lessons.map(([id]) => days.get(id)))).size, 6);
  assert(milestones.every(item => item.lessons.every(([id]) => days.has(id))));
  assert.equal(rubricMaximum, 100);
  assert.equal(new Set(rubric.map(category => category.id)).size, 7);
  assert.deepEqual(rubric.map(category => category.max), [10, 15, 15, 25, 15, 10, 10]);
  const cache = await readFile(new URL('../sw.js', import.meta.url), 'utf8');
  for (const [, file] of files) {
    assert(cache.includes("'resources/" + file + "'"));
    await access(new URL('../resources/' + file, import.meta.url));
  }
});

test('version 1 imports preserve earlier course and reserved rubric records', () => {
  const old = legacy();
  const state = validateProgress(old);
  assert.deepEqual(state.capstoneProject, newCapstoneProject());
  assert.deepEqual(state.capstone, old.state.capstone);
  assert.equal(state.notes.d27, 'Earlier note');
  assert.equal(state.lastRoute, 'd30');
  state.capstoneProject = { mode: 'observed', evidence: { design: { evidence: '<tag> plain text', observations: 'Note' } }, handover: 'Handover', review: review() };
  state.assessments[capstoneAssessment.id] = { attempts: 1, bestScore: 2 };
  state.checklists['capstone-design'] = { requirements: true };
  const roundTrip = validateProgress(JSON.parse(JSON.stringify({ ...old, state })));
  assert.deepEqual(roundTrip, state);
});

test('the extended progress contract rejects invalid modes, sources, reviews or assessment scores', () => {
  for (const patch of [
    { mode: 'unknown' },
    { handover: 'a'.repeat(evidenceLimit + 1) },
    { evidence: { unknown: { evidence: 'foreign stage', observations: '' } } },
    { evidence: { design: { evidence: 2, observations: '' } } },
    { review: { ...review(), date: '2027-02-29' } },
    { review: { ...review(), reviewer: '  ' } },
    { review: { ...review(), scores: { ...awarded(), models: 26 } } },
    { review: { ...review(), scores: { ...awarded(), models: -1 } } },
    { review: { ...review(), scores: { ...awarded(), models: 3.5 } } },
  ]) {
    const input = legacy();
    input.state.capstoneProject = { ...newCapstoneProject(), ...patch };
    assert.throws(() => validateProgress(input), /invalid capstone progress/);
  }
  assert(validCapstoneReview({ ...review(), scores: Object.fromEntries(rubric.map(({ id }) => [id, 0])) }));
  const invalid = legacy();
  invalid.state.assessments[capstoneAssessment.id] = { attempts: 1, bestScore: 6 };
  assert.throws(() => validateProgress(invalid), /invalid learner progress/);
  invalid.state.assessments = {};
  invalid.state.checklists[validation.id] = { invalid: true };
  assert.throws(() => validateProgress(invalid), /invalid learner progress/);
});

test('checkboxes alone and automatic answers cannot mark implementation evidence ready', () => {
  const state = validateProgress(legacy());
  for (const group of capstoneChecklists) {
    state.checklists[group.id] = Object.fromEntries(group.items.map(item => [item.id, true]));
  }
  let result = capstoneStatus(state);
  assert.equal(result.prepDone, prerequisites.items.length);
  assert.equal(result.validationDone, validation.items.length);
  assert.equal(result.completeCount, 0);
  assert.equal(result.ready, false);
  state.capstoneProject.mode = 'rehearsal';
  state.capstoneProject.handover = 'Scoped browser exercise.';
  for (const item of milestones) state.capstoneProject.evidence[item.id] = { evidence: 'Recorded', observations: '' };
  state.assessments[capstoneAssessment.id] = { attempts: 1, bestScore: 5 };
  result = capstoneStatus(state);
  assert.equal(result.completeCount, 6);
  assert.equal(result.ready, false);
  state.assessments['d30-knowledge'] = { attempts: 1, bestScore: 2 };
  result = capstoneStatus(state);
  assert.equal(result.ready, true);
  assert.equal(result.score, null);
  state.capstoneProject.review = { ...review(), scores: { ...awarded(), models: 5 } };
  assert.equal(capstoneStatus(state).score, 80);
  state.capstoneProject.evidence.design.evidence = '  ';
  assert.equal(capstoneStatus(state).ready, false);
});

test('the browser assessment probe values match the approved model', () => {
  const answers = Object.fromEntries(capstoneAssessment.questions.map(item => [item.id, item.answer]));
  const probe = capstoneReview(51);
  assert.equal(answers.actuals, 1050 * 50);
  assert.equal(answers.budget, probe.statements.revenue / 100);
  assert.equal(answers.cash, probe.statements.cash / 100);
  assert.equal(answers.estimate, 165000 + 9 * 62400);
  assert.equal(answers.variance, probe.variance.amount);
});
