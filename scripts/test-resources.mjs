import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';
import { files } from '../content/capstone.js';
import { course } from '../content/course-settings.js';
import { chapters } from '../content/curriculum.js';
import { lessons } from '../content/lessons.js';
import { moduleReviews } from '../content/module-reviews.js';
import { glossary, troubleshootingCases } from '../content/reference.js';
import { chapterResources, resourceLibrary } from '../content/resources.js';
import { revenueCell, revenueSlices } from '../content/revenue-fixture.js';
import { createStore } from '../src/progress/store.js';
import { searchCourse } from '../src/search/index.js';
import { sourceAccounts, sourceEntities, validateActuals } from '../src/simulations/forecast-calculations.js';
import { capstoneReview, julyFxIllustration } from '../src/simulations/review-calculations.js';

const load = (name, encoding = 'utf8') => readFile(new URL('../' + name, import.meta.url), encoding);
const rows = async name => (await load('resources/' + name + '.csv')).trimEnd().split(/\r?\n/).map(line => line.split(','));
async function data(name, keyFields) {
  const [header, ...records] = await rows(name);
  assert(records.every(row => row.length === header.length), name);
  const result = records.map(row => Object.fromEntries(header.map((field, i) => [field, row[i]])));
  assert.equal(new Set(result.map(row => JSON.stringify(keyFields.map(key => row[key])))).size, result.length, name);
  return result;
}
const inModel = (value, model) => assert(model.includes('`' + value + '`'), value);
const localPeriod = /^(?:202[67]M(?:[1-9]|1[0-2])|FY202[67]|H2_2027)$/;

test('catalog covers every local download, lesson and capstone reference, and offline manifest', async () => {
  const names = await readdir(new URL('../resources/', import.meta.url));
  const cache = await load('sw.js');
  assert.deepEqual(resourceLibrary.map(item => item.file.split('/').at(-1)).sort(), names.sort());
  for (const item of resourceLibrary) {
    const bytes = await load(item.file, null);
    assert(bytes.length > 0 && cache.includes("'" + item.file.slice(2) + "'"), item.file);
    if (item.format === 'XLSX') assert.equal(bytes.subarray(0, 4).toString('hex'), '504b0304');
    assert(item.description && item.use && item.modules.length && item.kind);
  }
  function catalogHas(file, module) {
    const item = resourceLibrary.find(entry => entry.file === file);
    assert(item?.modules.includes(module), file + ' in module ' + module);
  }
  for (const item of chapters) {
    const day = item.day;
    const module = Math.ceil(day / 5);
    const provided = chapterResources.get(day);
    assert(provided?.length >= 2 && provided.every(entry => entry.modules.includes(module)), 'Day ' + day);
    for (const exercise of [lessons.get(item.id).exercise, lessons.get(item.id).challenge].filter(Boolean)) {
      const file = exercise.download?.path ?? (exercise.file ? './resources/planning-readiness.txt' : '');
      if (file) assert(provided.some(entry => entry.file === file), item.id + ' ' + file);
    }
    assert(glossary.some(term => term.days.includes(day)), 'Glossary links for Day ' + day);
  }
  for (const [moduleId, review] of moduleReviews) {
    for (const { file } of review.resources) catalogHas(file, Number(moduleId.slice(1)));
  }
  for (const [, file] of files) catalogHas('./resources/' + file, 7);
  assert.equal(resourceLibrary.filter(entry => entry.kind === 'Configuration-bound import sample').length, 1);
});

test('metadata preparation retains canonical relationships and keeps the Day 6 change scoped', async () => {
  const model = await load('TRAINING_MODEL.md');
  const records = await data('nova-metadata-preparation', ['dimension', 'parent', 'member', 'checkpoint']);
  const canonical = records.filter(row => row.checkpoint === 'Canonical model');
  const roots = canonical.filter(row => row.relationship === 'Top-level');
  const primary = canonical.filter(row => row.relationship === 'Primary');
  for (const row of records) {
    for (const value of [row.dimension, row.member, row.parent].filter(Boolean)) inModel(value, model);
    if (row.parent) assert(roots.some(parent => parent.member === row.parent && parent.dimension === row.dimension));
    assert.notEqual(row.member, row.parent);
  }
  assert.equal(new Set(primary.map(row => row.dimension + '/' + row.member)).size, primary.length);
  const shared = canonical.filter(row => row.relationship === 'Shared');
  assert.deepEqual(shared.map(row => [row.parent, row.member]), [['FocusProducts', 'ProductA'], ['FocusProducts', 'ProductC']]);
  assert(shared.every(row => primary.some(candidate => candidate.dimension === row.dimension && candidate.member === row.member)));
  const scoped = records.filter(row => row.checkpoint !== 'Canonical model');
  assert.deepEqual(scoped.map(row => [row.dimension, row.parent, row.member, row.description]), [
    ['NovaCostCenter', 'AllCostCenters', 'CCTrainingReview', 'Training review'],
    ['NovaCostCenter', 'AllCostCenters', 'CCTrainingReview', 'Bulk metadata practice'],
  ]);
  assert.equal(roots.length, 10);
  assert.equal(primary.length, 40);
});

test('historical files preserve period coverage, source keys, mapping and independent local-currency totals', async () => {
  const mapping = await data('nova-data-mapping', ['source_field', 'source_value']);
  const target = new Map(mapping.map(row => [row.source_field + '/' + row.source_value, row.target_value]));
  const model = await load('TRAINING_MODEL.md');
  mapping.filter(row => !['Time', 'Entity currency check'].includes(row.target_dimension_or_check)).forEach(row => inModel(row.target_value, model));
  assert.deepEqual(Object.fromEntries(Object.entries(sourceAccounts).map(([key]) => [key, target.get('account_code/' + key)])), sourceAccounts);
  assert.equal(target.has('product_code/SKU-X'), false);
  for (const [name, year, months, sums] of [
    ['nova-actuals-2026', 2026, 12, { USD: 600000, INR: 19200000, EUR: 162000 }],
    ['nova-actuals-q1', 2027, 3, { USD: 165000, INR: 5040000, EUR: 41850 }],
  ]) {
    const records = await data(name, ['entity_code', 'period', 'product_code', 'department_code', 'cost_center_code']);
    const totals = {};
    const periodsByEntity = {};
    for (const row of records) {
      const month = Number(row.period.slice(5));
      assert(row.period.startsWith(year + '-') && month >= 1 && month <= months);
      assert.equal(target.get('period/' + row.period), year + 'M' + month);
      const entity = target.get('entity_code/' + row.entity_code);
      const product = target.get('product_code/' + row.product_code);
      assert.deepEqual(sourceEntities[row.entity_code], { entity, code: row.product_code });
      assert.equal(revenueSlices[entity].product, product);
      assert.equal(revenueSlices[entity].currency, row.currency);
      assert.equal(target.get('currency/' + row.currency), row.currency);
      assert.equal(target.get('department_code/' + row.department_code), 'Sales');
      assert.equal(target.get('cost_center_code/' + row.cost_center_code), 'CCSales');
      assert.equal(+row.units * +row.unit_price, +row.net_revenue);
      for (const [field, account] of [['units', 'Units'], ['unit_price', 'UnitPrice'], ['net_revenue', 'NetRevenue']]) {
        assert.equal(+row[field], revenueCell(entity, product, 'Actual', year, month, account));
      }
      (periodsByEntity[entity] ??= new Set()).add(month);
      totals[row.currency] = (totals[row.currency] ?? 0) + +row.net_revenue;
    }
    assert.equal(records.length, 3 * months);
    assert(Object.values(periodsByEntity).every(periods => periods.size === months));
    assert.deepEqual(totals, sums);
  }
  const scope = { entityCode: 'US01', period: '2027-01', entity: 'NovaUSA', product: 'ProductA' };
  for (const [suffix, shouldPass] of [['', true], ['-diagnostic', false]]) {
    const raw = await rows('nova-actuals-usa-jan' + suffix);
    assert.equal(raw.length, 3);
    assert(raw.every(row => row.length === 8));
    const result = validateActuals(raw.map(row => [...row.slice(0, -1), Number(row.at(-1))]), scope);
    assert.equal(result.issues.length === 0, shouldPass);
    if (shouldPass) assert.equal(result.accepted.get('REV'), 52500);
  }
});

test('financial files reconcile Forecast, FX, capstone readbacks and period keys with course models', async () => {
  const rateRecords = await data('nova-exchange-rates', ['local_currency', 'reporting_currency']);
  const fx = julyFxIllustration();
  const rates = Object.fromEntries(rateRecords.map(row => [row.local_currency, +row.usd_per_local_unit]));
  assert(rateRecords.every(row => row.reporting_currency === 'USD'));
  assert.deepEqual(rates, { USD: 1, INR: 0.012, EUR: 1.1 });
  assert.equal(fx.rows.reduce((total, row) => total + Math.round(row.local * rates[row.currency] * 100), 0), 9883800);
  assert.equal(fx.totalCents, 9883800);
  const forecasts = await data('nova-forecast-assumptions', ['entity', 'product', 'period', 'scenario']);
  assert.equal(forecasts.length, 27);
  for (const row of forecasts) {
    const month = Number(row.period.slice(5));
    assert.equal(row.scenario, 'Forecast');
    assert(row.period.startsWith('2027M') && month >= 4 && month <= 12);
    assert.equal(row.currency, revenueSlices[row.entity].currency);
    assert.equal(+row.expected_net_revenue, +row.units * +row.unit_price);
    assert.equal(+row.units, revenueCell(row.entity, row.product, 'Forecast', 2027, month, 'Units'));
    assert.equal(+row.unit_price, revenueCell(row.entity, row.product, 'Forecast', 2027, month, 'UnitPrice'));
  }
  const sum = forecasts.filter(row => row.entity === 'NovaUSA').reduce((total, row) => total + +row.expected_net_revenue, 0);
  assert.equal(sum, 561600);
  for (const [file, fields] of [
    ['nova-planning-assumptions', ['case', 'entity', 'product', 'period', 'driver']],
    ['nova-planning-expected', ['case', 'period', 'measure']],
  ]) {
    const records = await data(file, fields);
    for (const row of records) {
      assert.match(row.period, localPeriod);
      assert(row.value && Number.isFinite(Number(row.value)));
      if (row.entity) assert(row.product === 'None' || row.product === revenueSlices[row.entity].product);
    }
  }
  const records = await data('nova-capstone-expected', ['case', 'entity', 'period', 'scenario', 'measure']);
  const actual = (scenario, key) => +records.find(row => row.case === scenario && row.measure === key)?.value;
  assert(records.every(row => row.entity === 'NovaUSA' && ['', 'Actual', 'Budget', 'Forecast'].includes(row.scenario)
    && localPeriod.test(row.period) && row.value && Number.isFinite(Number(row.value))));
  assert.deepEqual(['Units', 'UnitPrice', 'NetRevenue'].map(key => actual('January load', key)), [1050, 50, 52500]);
  const measures = {
    NetRevenue: 'revenue', COGS: 'cogs', DeptOpex: 'deptOpex', Depreciation: 'depreciation',
    EBIT: 'ebit', AR: 'ar', AP: 'ap', Inventory: 'inventory', CFO: 'cfo', CFI: 'cfi',
    CashChange: 'cashChange', Cash: 'cash', NetPPE: 'netPpe', Equity: 'equity', TotalAssets: 'assets',
    TotalLiabEquity: 'liabilitiesEquity', BalanceCheck: 'balanceCheck',
  };
  for (const [label, price] of [['July opening', 50], ['July probe', 51], ['July restored', 50]]) {
    const { statements } = capstoneReview(price);
    assert.equal(actual(label, 'UnitPrice'), price);
    assert.equal(actual(label, 'PersonnelCost'), (statements.salaryCost + statements.benefitCost) / 100);
    for (const [member, key] of Object.entries(measures)) assert.equal(actual(label, member), statements[key] / 100, member);
    assert.equal(actual(label, 'TotalAssets'), actual(label, 'Cash') + actual(label, 'AR') + actual(label, 'Inventory') + actual(label, 'NetPPE'));
    assert.equal(actual(label, 'TotalAssets'), actual(label, 'AP') + actual(label, 'Equity'));
  }
  assert.equal(actual('March close Actual plus Forecast', 'NetRevenue'), sum + 165000);
  assert.equal(actual('July comparison', 'NetRevenue'), 62400);
  const amount = 62400 - 61200;
  assert.equal(actual('July Forecast minus revised Budget', 'VarianceAmount'), amount);
  assert.equal(actual('July Forecast minus revised Budget', 'VariancePercent'), Number((amount / 61200 * 100).toFixed(2)));
});

test('search indexes chapter exercise text and opens specific public entries', () => {
  assert.equal(searchCourse('   ').length, 0);
  assert.equal(searchCourse('sample text unavailable anywhere').length, 0);
  const deep = searchCourse('complete eligible source and target').find(result => result.path === 'chapter/d22');
  assert.match(deep.preview, /complete eligible source and target/i);
  assert(searchCourse('certification').some(result => result.path === 'glossary' && result.section === 'certification'));
  assert(searchCourse('read-only form').some(result => result.path === 'troubleshooting' && result.section === 'read-only-form'));
  assert(searchCourse('nova-planning-workbook.xlsx').some(result => result.path === 'resources' && result.section === 'nova-planning-workbook'));
  assert.equal(new Set(glossary.map(term => term.id)).size, glossary.length);
  assert(troubleshootingCases.every(item => item.symptom && item.causes && item.diagnose && item.fix && item.verify));
});

test('progress transfers version 1 plain text and reset preserves the record if storage fails', () => {
  const saved = new Map();
  let fail = false;
  globalThis.localStorage = {
    getItem: key => saved.get(key), setItem(key, value) {
      if (fail) throw new Error('Storage blocked');
      saved.set(key, value);
    },
  };
  const store = createStore();
  const note = '<img src=x onerror=alert(1)>';
  store.update(state => { state.notes.d01 = note; state.bookmarks.push('d01'); });
  const exportData = JSON.parse(store.export());
  assert.equal(exportData.schemaVersion, 1);
  assert.equal(exportData.courseId, course.id);
  assert.equal(createStore().state.notes.d01, note);
  assert.throws(() => store.restore({ ...exportData, schemaVersion: 2 }), /version 1/);
  fail = true;
  assert.throws(() => store.reset(), /could not reset/);
  assert.equal(store.state.notes.d01, note);
  fail = false;
  store.reset();
  assert.deepEqual(createStore().state.notes, {});
  store.restore(exportData);
  assert.equal(createStore().state.notes.d01, note);
  delete globalThis.localStorage;
});
