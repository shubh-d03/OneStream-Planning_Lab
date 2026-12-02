import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { revenueCell } from '../content/revenue-fixture.js';
import {
  actualsSample, calculateVariance, forecastAmount, forecastTimeline, revenueComparison, sourceAccounts, sourceEntities, validateActuals,
} from '../src/simulations/forecast-calculations.js';

async function rows(file) {
  const text = await readFile(new URL('../resources/' + file, import.meta.url), 'utf8');
  return text.trim().split(/\r?\n/).map(line => line.split(','));
}

test('the March fixed-year and forward windows reconcile independently', () => {
  const opening = forecastTimeline(3, 12, 52);
  assert.equal(opening.fixedYearTotal, 165000 + 9 * 62400);
  assert.equal(opening.rollingTotal, 12 * 62400);
  assert.equal(opening.forward[0].label, 'Apr 2027');
  assert.equal(opening.forward.at(-1).label, 'Mar 2028');
  assert.equal(opening.periods.filter(period => period.actual).length, 3);
  assert.deepEqual(opening.periods.slice(-3).map(period => period.basis), ['Projection', 'Projection', 'Projection']);
  assert.equal(new Set(opening.periods.map(period => period.label)).size, opening.periods.length);
  assert.equal(forecastTimeline(3, 6, 52).rollingTotal, 374400);
  assert.equal(forecastTimeline(3, 6, 52).fixedYearTotal, opening.fixedYearTotal);
  assert.equal(forecastTimeline(2, 12, 52).forward.at(-1).label, 'Feb 2028');
  assert.equal(forecastTimeline(0, 3, 52).periods[0].basis, 'Projection');
  const revised = forecastTimeline(3, 12, 53);
  assert.equal(revised.fixedYearTotal, 727800);
  assert.equal(revised.periods[6].amount, 63600);
  assert.equal(revised.periods[6].basis, 'Projection');
  assert.equal(revised.periods.filter((period, index) => period.amount !== opening.periods[index].amount).length, 1);
});

test('variance respects period coverage, currency, comparator and signed magnitudes', () => {
  const controls = [
    ['NovaUSA', 165000, 720000, 561600, 726600],
    ['NovaIndia', 5040000, 22140000, 17388000, 22428000],
    ['NovaEurope', 41850, 182160, 143820, 185670],
  ];
  for (const [entity, q1Actual, yearBudget, futureForecast, outlook] of controls) {
    assert.equal(revenueComparison(entity, 'Actual', 1, 3), q1Actual);
    assert.equal(revenueComparison(entity, 'Actual', 1, 12), null);
    assert.equal(revenueComparison(entity, 'Forecast', 1, 3), null);
    assert.equal(revenueComparison(entity, 'Forecast', 4, 12), futureForecast);
    assert.equal(revenueComparison(entity, 'Budget', 1, 12), yearBudget);
    assert.equal(revenueComparison(entity, 'Outlook', 1, 12), outlook);
    assert.equal(revenueComparison(entity, 'Outlook', 1, 3), q1Actual);
  }
  assert.deepEqual(calculateVariance(561600, 540000), { amount: 21600, percentage: 4, impact: 'Favourable' });
  assert.equal(calculateVariance(165000, 180000).percentage.toFixed(2), '-8.33');
  assert.equal(calculateVariance(726600, 720000).percentage.toFixed(2), '0.92');
  assert.deepEqual(calculateVariance(165000, null), { amount: null, percentage: null, impact: 'Unavailable' });
  assert.deepEqual(calculateVariance(200, 0), { amount: 200, percentage: null, impact: 'Favourable' });
  assert.deepEqual(calculateVariance(0, 0), { amount: 0, percentage: null, impact: 'On plan' });
  assert.deepEqual(calculateVariance(-90, -100), { amount: 10, percentage: 10, impact: 'Favourable' });
  const expense = calculateVariance(6200, 6000, true);
  assert.equal(expense.amount, 200);
  assert.equal(expense.percentage.toFixed(2), '3.33');
  assert.equal(expense.impact, 'Unfavourable');
});

test('Q1 source extract matches the model and every entity/month normalizes to three unique rows', async () => {
  const [header, ...data] = await rows('nova-actuals-q1.csv');
  assert.equal(header.length, 9);
  assert.equal(data.length, 9);
  assert.equal(new Set(data.map(row => row.slice(0, 5).join(':'))).size, 9);
  const totals = {};
  for (const [code, period, sku, department, center, currency, units, price, revenue] of data) {
    const { entity } = sourceEntities[code];
    const month = Number(period.slice(-2));
    const normalized = actualsSample(code, month);
    assert.deepEqual(normalized, Object.keys(sourceAccounts).map((account, index) =>
      [code, period, sku, department, center, currency, account, Number([units, price, revenue][index])]));
    for (const [,,,,,, account, amount] of normalized) {
      assert.equal(amount, revenueCell(entity, 'Product' + sku.at(-1), 'Actual', 2027, month, sourceAccounts[account]));
    }
    assert.equal(Number(units) * Number(price), Number(revenue));
    totals[currency] = (totals[currency] ?? 0) + Number(revenue);
  }
  assert.deepEqual(totals, { USD: 165000, INR: 5040000, EUR: 41850 });
});

test('the configured January file passes and independent staging faults block the batch', async () => {
  const numeric = raw => raw.map(row => [...row.slice(0, 7), Number(row[7])]);
  const clean = numeric(await rows('nova-actuals-usa-jan.csv'));
  const diagnostic = numeric(await rows('nova-actuals-usa-jan-diagnostic.csv'));
  const mapping = { entityCode: 'US01', period: '2027-01', entity: 'NovaUSA', product: 'ProductA' };
  assert.deepEqual(clean, actualsSample('US01', 1));
  const result = validateActuals(clean, mapping);
  assert.deepEqual(result.issues, []);
  assert.deepEqual([...result.accepted], [['UNIT', 1050], ['PRICE', 50], ['REV', 52500]]);
  assert.match(validateActuals(diagnostic, mapping).issues.join(), /SKU-X/);
  assert.match(validateActuals([...clean, clean[2]], mapping).issues.join(), /Duplicate/);
  assert.match(validateActuals(actualsSample('US01', 2), mapping).issues.join(), /Workflow POV/);
  assert.match(validateActuals(clean, { ...mapping, product: 'ProductB' }).issues.join(), /incorrect mapping/);
  const wrong = structuredClone(clean);
  wrong[2][7] += 1;
  assert.match(validateActuals(wrong, mapping).issues.join(), /Units × UnitPrice/);
  wrong[2][5] = 'EUR';
  assert.match(validateActuals(wrong, mapping).issues.join(), /Invalid currency/);
  assert.equal(forecastAmount(1240, 50), 62000);
  assert.equal(forecastAmount(1200, 0), 0);
});
