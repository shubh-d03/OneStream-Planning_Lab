import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';
import { chapters, modules } from '../content/curriculum.js';
import { lessons, exerciseItems } from '../content/lessons.js';
import { moduleReviews } from '../content/module-reviews.js';
import { diagnostics } from '../content/modules/m06/diagnostics.js';
import { readRoute } from '../src/routes.js';
import { capstoneReview, dashboardMetrics, julyFxIllustration } from '../src/simulations/review-calculations.js';
import { planJulyStatements, workingCapitalDefaults } from '../src/simulations/planning-calculations.js';

test('all 30 chapter records, six reviews and the stable capstone route are available', async () => {
  const expectedIds = Array.from({ length: 30 }, (_, index) => 'd' + String(index + 1).padStart(2, '0'));
  assert.deepEqual([...lessons.keys()], expectedIds);
  assert.deepEqual(chapters.map(item => item.id), expectedIds);
  assert.equal(modules.length, 6);
  assert.equal(moduleReviews.size, 6);
  for (const chapter of chapters) {
    assert.equal(chapter.available, true);
    assert.equal(readRoute('#/chapter/' + chapter.id).chapter.id, chapter.id);
    assert.equal(lessons.get(chapter.id).moduleId, chapter.moduleId);
  }
  assert.equal(readRoute('#/capstone').type, 'capstone');
  const model = await readFile(new URL('../TRAINING_MODEL.md', import.meta.url), 'utf8');
  const sw = await readFile(new URL('../sw.js', import.meta.url), 'utf8');
  const paths = [...sw.matchAll(/^\s*'([^']+)',/gm)].map(match => match[1]);
  assert.equal(new Set(paths).size, paths.length);
  await Promise.all(paths.map(path => access(new URL('../' + path, import.meta.url))));
  for (const id of expectedIds.slice(-5)) {
    const chapter = lessons.get(id);
    assert.equal(chapter.title, chapters.find(item => item.id === id).title);
    assert.equal(chapter.minutes, 60);
    assert.equal(chapter.pacing.reduce((total, minutes) => total + minutes), 60);
    assert.equal(chapter.pacing[3], chapter.exercise.minutes);
    assert.equal(chapter.pacing[4], chapter.challenge.optional ? 0 : chapter.challenge.minutes);
    assert.equal(new Set(chapter.assessment.questions.map(question => question.id)).size, 5);
    const objects = [...JSON.stringify(chapter).matchAll(/\b(?:CV|DB|DBC|DS|TR|P|QV|WF|GRP)_Nova\w+\b/g)].map(match => match[0]);
    objects.forEach(object => assert(model.includes(object), object + ' is missing from the model'));
    for (const visual of [chapter.visual, ...(chapter.additionalVisuals ?? [])]) assert(paths.includes(visual.source.slice(2)));
    for (const exercise of [chapter.exercise, chapter.challenge]) {
      const items = exerciseItems(exercise);
      assert.equal(new Set(items.map(item => item.id)).size, items.length);
      assert(exercise.issues.length && exercise.recovery && exercise.verify);
    }
  }
  for (const review of moduleReviews.values()) {
    for (const resource of review.resources) assert(paths.includes(resource.file.slice(2)));
  }
});

test('dashboard matches the canonical local figures and leaves unseeded measures unavailable', () => {
  const july = dashboardMetrics('NovaUSA', 'Budget');
  assert.deepEqual([july.revenue, july.costs, july.profit], [60000, 78200, -18200]);
  assert.equal(july.variance.amount, 2400);
  assert.equal(july.variance.percentage, 4);
  const q1 = dashboardMetrics('NovaUSA', 'Actual');
  assert.deepEqual([q1.revenue, q1.costs, q1.profit, q1.variance.amount], [165000, null, null, -15000]);
  const india = dashboardMetrics('NovaIndia', 'Forecast');
  assert.deepEqual([india.currency, india.revenue, india.profit, india.variance.amount], ['INR', 1932000, null, 87000]);
  const europe = dashboardMetrics('NovaEurope', 'Budget');
  assert.deepEqual([europe.currency, europe.revenue, europe.costs], ['EUR', 15180, null]);
});

test('three July entity values reconcile in USD using the stated rate direction', () => {
  const { rows, totalCents } = julyFxIllustration();
  assert.deepEqual(rows.map(row => row.usdCents), [6000000, 2214000, 1669800]);
  assert.equal(totalCents, 9883800);
  assert.equal(totalCents, Math.round((60000 + 1845000 * 12 / 1000 + 15180 * 110 / 100) * 100));
});

test('the capstone price probe reconciles independently and restores the Day 20 baseline', () => {
  const start = capstoneReview(50);
  const after = capstoneReview(51);
  assert.deepEqual(start.statements, planJulyStatements(workingCapitalDefaults));
  assert.deepEqual(start.variance, { amount: 2400, percentage: 4, impact: 'Favourable' });
  const s = after.statements;
  assert.equal(s.revenue, 6120000);
  assert.equal(s.ebit, -1700000);
  assert.equal(s.ar, 3060000);
  assert.equal(s.cfo, -2040000);
  assert.equal(s.cashChange, -3240000);
  const receipts = 61200 + 25000 - 30600;
  const supplierPayments = 24000 + 10000 - 12000;
  const expectedCash = 100000 + receipts - supplierPayments - 6000 - 48000 - 12000;
  assert.equal(s.cash, expectedCash * 100);
  assert.equal(s.assets, (expectedCash + 30600 + 15000 + 11800) * 100);
  assert.equal(s.liabilitiesEquity, (12000 + 130000 - 17000) * 100);
  assert.equal(s.assets, 12500000);
  assert.equal(s.balanceCheck, 0);
  assert.equal(after.forecast, 62400);
  assert.equal(after.variance.amount, 1200);
  assert.equal(after.variance.percentage.toFixed(2), '1.96');
  assert.deepEqual(capstoneReview(50), start);
});

test('all eight troubleshooting cases have a checked first action and feedback', () => {
  assert.equal(new Set(diagnostics.map(item => item.id)).size, 8);
  for (const item of diagnostics) assert(item.symptom && item.checks[item.answer] && item.action);
});
