import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import test from 'node:test';
import { chapters, modules } from '../content/curriculum.js';
import { exerciseItems, lessons } from '../content/lessons.js';
import { moduleReviews } from '../content/module-reviews.js';
import { createStore } from '../src/progress/store.js';
import { calculateVariance, forecastTimeline } from '../src/simulations/forecast-calculations.js';
import { planAsset, planExpenses, planJulyStatements, planRevenue, planWorkforce } from '../src/simulations/planning-calculations.js';

const local = path => new URL('../' + path, import.meta.url);
const requiredText = (target, fields, label) => fields.forEach(key => assert(target[key]?.trim(), label + ' requires ' + key));

test('every original syllabus day has a complete and timed learning record', async () => {
  assert.equal(modules.length, 6);
  assert.equal(chapters.length, 30);
  const syllabus = await readFile(local('CURRICULUM.md'), 'utf8');
  const listed = [...syllabus.matchAll(/^\| D(\d\d) \| (.*?)\. \|/gm)];
  assert.equal(listed.length, 30);
  let assessmentCount = 0;
  for (const [index, descriptor] of chapters.entries()) {
    const lesson = lessons.get(descriptor.id);
    assert(descriptor.available);
    assert.equal(descriptor.title.replace(/[.\s]+$/, ''), listed[index][2]);
    assert.deepEqual([lesson.id, lesson.moduleId, lesson.day], [descriptor.id, descriptor.moduleId, index + 1]);
    requiredText(lesson, ['overview', 'concept', 'businessContext', 'technical', 'summary', 'next', 'simulation'], lesson.id);
    assert.equal(lesson.minutes, 60);
    assert.equal(lesson.pacing.length, 6);
    assert.equal(lesson.pacing.reduce((total, value) => total + value, 0), lesson.minutes);
    assert(lesson.objectives.length >= 3 && lesson.prerequisites.length >= 2 && lesson.learn.length >= 1, lesson.id);
    assert(lesson.sections.some(([id]) => id === 'knowledge'));
    assert.equal(lesson.assessment.questions.length, 5, lesson.id);
    assessmentCount += lesson.assessment.questions.length;
    const current = [lesson.exercise, lesson.challenge].filter(Boolean);
    assert.equal(lesson.exercise.minutes, lesson.pacing[3], lesson.id);
    assert.equal(lesson.challenge?.optional ? 0 : lesson.challenge?.minutes ?? 0, lesson.pacing[4], lesson.id);
    for (const exercise of current) {
      requiredText(exercise, ['objective','access','prerequisites','navigation','expected','verify','recovery'], exercise.id);
      if (exercise === lesson.exercise) requiredText(exercise, ['rehearsal'], exercise.id);
      assert(exercise.scope.length && exercise.steps.length && exercise.issues.length && exercise.checklist.length, exercise.id);
      const items = exerciseItems(exercise);
      assert.equal(new Set(items.map(item=>item.id)).size, items.length, exercise.id);
    }
    for (const image of [lesson.visual, ...(lesson.additionalVisuals ?? [])]) {
      requiredText(image, ['title', 'source', 'description', 'caption'], lesson.id);
      assert(image.steps?.length >= 2);
      assert((await stat(local(image.source))).size > 0);
    }
    for (const [label, url] of lesson.references) {
      assert(label.trim());
      const link = new URL(url);
      assert.equal(link.protocol,'https:');
      assert(/(^|\.)(onestream\.com|onestreamsoftware\.com)$/.test(link.hostname), url);
    }
  }
  assert.equal(assessmentCount, 150);
  for (const module of modules) {
    assert.equal(module.chapters.length, 5);
    const review = moduleReviews.get(module.id);
    assert(review.cases.length >= 4 && review.items.length >= 3);
  }
});

test('routinely saving from an older open tab preserves changes to distinct fields', () => {
  let storage = null;
  globalThis.localStorage = { getItem: () => storage, setItem: (_, next) => { storage = next; } };
  try {
    const first = createStore();
    const second = createStore();
    first.update(state => { state.notes.d04 = 'Evidence from tab 1'; });
    second.update(state => { state.bookmarks.push('d03'); });
    assert.equal(createStore().state.notes.d04, 'Evidence from tab 1');
    assert.deepEqual(JSON.parse(first.export()).state.bookmarks, ['d03']);
    second.reset();
    first.update(state => { state.lastRoute = 'd04'; });
    assert.deepEqual(createStore().state.notes, {});
    assert.deepEqual(createStore().state.bookmarks, []);
  } finally {
    delete globalThis.localStorage;
  }
});

test('financial boundaries preserve zero values, negative comparisons and explicit unavailable results', () => {
  assert.equal(planRevenue({baseUnits:100,price:50,growth:-100}).annualRevenue,0);
  assert.equal(planRevenue({baseUnits:101,price:0.01,growth:-50}).annualRevenue,612);
  assert.equal(planExpenses({priorCost:0.05,inflation:10,units:0,unitCost:2}).fixed,6);
  assert.equal(planExpenses({priorCost:100,inflation:-100,units:20,unitCost:0}).annualTotal,0);
  const noStaff = {opening:0,hires:0,hireMonth:7,exits:0,exitMonth:7,salary:0.01,benefits:0};
  assert.equal(planWorkforce(noStaff).personMonths,0);
  assert.throws(()=>planWorkforce({...noStaff, exits:1}),/Departures exceed/);
  const asset = planAsset({cost:1,life:3,start:10});
  assert.deepEqual(asset.monthly.slice(9).map(row=>row.depreciation),[34,33,33]);
  assert.equal(asset.ending.netPpe,0);
  const statement = planJulyStatements({arDays:0,apDays:0,inventory:0},0);
  assert.equal(statement.cfo + statement.cfi, statement.cashChange);
  assert.equal(statement.assets, statement.liabilitiesEquity);
  assert.equal(calculateVariance(-80,-100).percentage,20);
  assert.equal(calculateVariance(0,0).percentage,null);
  assert.equal(calculateVariance(null,0).amount,null);
  assert.equal(calculateVariance(0,20).percentage,-100);
});

test('forecast cutover gives the right coverage and totals at all four exposed closes', () => {
  const historical = [52500, 55000, 57500];
  for (let close=0; close <= 3; close++) {
    for (const horizon of [3,6,9,12]) {
      const timeline = forecastTimeline(close,horizon,53);
      const closedRevenue = historical.slice(0,close).reduce((a,b)=>a+b,0);
      assert.equal(timeline.fixedYearTotal,closedRevenue+(12-close)*62400+1200);
      assert.equal(timeline.periods.filter(row=>row.actual).length,close);
      assert.equal(timeline.forward.length,horizon);
      assert(timeline.forward.every(row=>!row.actual));
      assert.equal(timeline.rollingTotal,horizon*62400+((close+horizon>=7)?1200:0));
    }
  }
  assert.equal(forecastTimeline(4,12,52).fixedYearTotal,null);
});
