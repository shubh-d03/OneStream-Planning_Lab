import { diagnostics } from '../../content/modules/m06/diagnostics.js';
import { revenueSlices } from '../../content/revenue-fixture.js';
import { dataTable, selectField } from '../ui/components.js';
import { button, el } from '../ui/dom.js';
import { capstoneReview, dashboardMetrics, julyFxIllustration } from './review-calculations.js';

const format = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money = value => value === null ? '—' : format.format(value);
const pct = value => value === null ? '—' : money(value) + '%';
const entities = Object.keys(revenueSlices).map(entity => [entity, entity]);
const field = (id, label, options) => selectField('m06-' + id, label, options);
const status = () => el('p', { class: 'sim-detail', role: 'status' });
const results = () => el('div', { class: 'stack' });
const table = (caption, columns, rows) => el('div', { class: 'financial-plan-table' }, dataTable(caption, columns, rows));

function lab(title, instructions, content, print) {
  return el('section', { class: 'card stack' },
    el('p', { class: 'section-label explore' }, 'Conceptual simulation'), el('h3', {}, title), el('p', {}, instructions),
    el('div', { class: 'stack no-print' }, content), el('p', { class: 'print-only' }, print));
}

function resetFields(controls, render, label) {
  for (const { select } of controls) select.addEventListener('change', render);
  render();
  return button(label, { onClick: () => {
    controls.forEach(({ select }) => { select.selectedIndex = 0; });
    render();
    controls[0].select.focus();
  } });
}

export function planningDashboard() {
  const entity = field('dashboard-entity', 'Entity', entities);
  const scenario = field('dashboard-scenario', 'Review context', [['Budget', 'July Budget'], ['Forecast', 'July Forecast'], ['Actual', 'Q1 Actual']]);
  const detail = status();
  const grid = results();
  function render() {
    const name = entity.select.value;
    const view = scenario.select.value;
    const m = dashboardMetrics(name, view);
    const context = name + ' / ' + m.product + ' · ' + m.period + ' ' + view + ' · local ' + m.currency;
    const tiles = [['Revenue', m.revenue], ['Operating costs', m.costs], ['Operating profit (EBIT)', m.profit], [m.comparison + ' minus Budget', m.variance.amount]];
    detail.textContent = context + '. Revenue ' + money(m.revenue) + ' ' + m.currency + '. ' +
      (m.profit === null ? 'Operating costs and profit unavailable in this fixture.' : 'Operating profit ' + money(m.profit) + ' ' + m.currency + '.');
    grid.replaceChildren(el('dl', { class: 'planning-kpis' }, tiles.map(([label, value]) =>
      el('div', { class: 'planning-kpi' }, el('dt', {}, label), el('dd', {}, value === null ? 'Unavailable' : money(value)),
        value !== null && el('span', { class: 'small muted' }, m.currency)))),
    table('Revenue comparison · ' + m.period + ' · local ' + m.currency, ['Measure', 'Value'], [
      [m.comparison, money(m.compare)], ['Budget', money(m.budget)],
      ['Variance', money(m.variance.amount)], ['Variance %', pct(m.variance.percentage)], ['Impact', m.variance.impact],
    ]));
  }
  const reset = resetFields([entity, scenario], render, 'Reset dashboard');
  return lab('Nova planning dashboard', 'Use the review context and entity to read the metrics and the linked revenue comparison. Costs and profit are available for NovaUSA July Budget.',
    [el('div', { class: 'two-col' }, entity.field, scenario.field), detail, grid, reset],
    'NovaUSA July Budget: revenue 60,000.00 USD, operating costs 78,200.00 USD and operating profit −18,200.00 USD. Forecast revenue exceeds Budget by 2,400.00 USD.');
}

export function quickViewGuide() {
  const row = field('quick-view-row', 'Review a worksheet row', [['Units', 'Units'], ['UnitPrice', 'UnitPrice'], ['NetRevenue', 'NetRevenue']]);
  const detail = status();
  const grid = results();
  const explanations = {
    Units: 'Units is the only authorised July probe in the dedicated live workbook. The baseline is 1,200.',
    UnitPrice: 'UnitPrice remains 50.00 USD throughout the authorised Units exercise.',
    NetRevenue: 'NetRevenue is a calculated output. Read it separately at the approved output Origin after processing.',
  };
  function render() {
    const account = row.select.value;
    const { statements } = capstoneReview(50);
    detail.textContent = explanations[account];
    grid.replaceChildren(table('Worksheet example · NovaUSA July Budget · local USD', ['Row', '2027M7 value', 'Exercise scope'],
      [['Units', '1,200', 'Single approved write'], ['UnitPrice', '50.00 USD', 'Keep baseline'],
        ['NetRevenue', money(statements.revenue / 100) + ' USD', 'Read output separately']]
        .map(([name, amount, note]) => [name, amount, name === account ? el('strong', {}, note) : note])));
  }
  const reset = resetFields([row], render, 'Reset worksheet example');
  return lab('Read a worksheet and identify the input', 'This illustration shows the row and column context. It has no live connection, sign-in or submit controls.',
    [row.field, detail, grid, reset], 'The dedicated read-and-submit workbook uses Units 1,200 at NovaUSA July Budget Forms. NetRevenue is a separate processed readback.');
}

export function currencyReview() {
  const entity = field('fx-entity', 'Show the calculation for', entities.map(([value]) => [value, value + ' · ' + revenueSlices[value].currency]));
  const detail = status();
  const grid = results();
  const { rows, totalCents } = julyFxIllustration();
  function render() {
    const selected = rows.find(row => row.entity === entity.select.value);
    detail.textContent = money(selected.local) + ' ' + selected.currency + ' × ' + selected.rateLabel + ' USD per ' + selected.currency +
      ' = ' + money(selected.usdCents / 100) + ' USD. The translated group total is ' + money(totalCents / 100) + ' USD.';
    grid.replaceChildren(table('July 2027 Budget · fixed training rates', ['Entity', 'Local amount', 'USD per local unit', 'USD'],
      [...rows.map(row => [row.entity, money(row.local) + ' ' + row.currency, row.rateLabel, money(row.usdCents / 100)]),
        ['Group total', '—', '—', money(totalCents / 100)]]));
  }
  const reset = resetFields([entity], render, 'Reset currency example');
  return lab('Translate local revenue to USD', 'Choose an entity to follow its fixed-rate calculation. The translated totals are comparable across the three entities.',
    [entity.field, detail, el('p', { class: 'grid-scroll-note small muted' }, 'Scroll the table for all amounts and rates.'), grid, reset],
    'July Budget: 60,000.00 USD + 22,140.00 USD translated from INR + 16,698.00 USD translated from EUR = 98,838.00 USD.');
}

const checkpoints = {
  setup: ['Model and workflow', 'Confirm FinancePlan, NovaUSA, ProductA, Sales and CCSales. Check the July Budget Forms period and separate January Actual Import permissions.'],
  actuals: ['Actuals readback', 'The January Actual Import control is 1,050 units, 50.00 USD price and 52,500.00 USD revenue from the clean three-row batch.'],
  change: ['Modelled Budget readback', 'The example switches only July UnitPrice. Compare revenue, AR, cash and both balance sheet totals after the approved calculation.'],
  handoff: ['Review and recovery', 'Record scope, before-and-after figures, reconciliation and variance. Restore 50.00 USD, rerun and verify July baseline before handoff.'],
};

export function capstoneRehearsal() {
  const stage = field('capstone-stage', 'Checkpoint to inspect', Object.entries(checkpoints).map(([id, [name]]) => [id, name]));
  const price = field('capstone-price', 'July Budget UnitPrice', [['50', '50.00 USD · baseline'], ['51', '51.00 USD · probe']]);
  const detail = status();
  const grid = results();
  function render() {
    detail.textContent = checkpoints[stage.select.value][1];
    const r = capstoneReview(Number(price.select.value));
    const s = r.statements;
    grid.replaceChildren(table('Modelled July Budget evidence · local USD', ['Measure', 'Value'], [
      ['NetRevenue', money(s.revenue / 100)], ['EBIT', money(s.ebit / 100)], ['Closing AR', money(s.ar / 100)],
      ['Operating cash flow', money(s.cfo / 100)], ['Investing cash flow', money(s.cfi / 100)],
      ['Cash movement', money(s.cashChange / 100)], ['Ending cash', money(s.cash / 100)], ['Assets', money(s.assets / 100)],
      ['Liabilities plus equity', money(s.liabilitiesEquity / 100)], ['Balance check', money(s.balanceCheck / 100)],
      ['July Forecast revenue', money(r.forecast)], ['Forecast minus Budget', money(r.variance.amount)], ['Variance %', pct(r.variance.percentage)],
    ]));
  }
  const reset = resetFields([stage, price], render, 'Reset capstone rehearsal');
  return lab('Inspect evidence across the planning cycle', 'Choose a checkpoint and compare the baseline with the approved price probe. Record how the selected outcome would be verified in the training application.',
    [el('div', { class: 'two-col' }, stage.field, price.field), detail, grid, reset],
    'July Budget at 51.00 USD: revenue 61,200.00 USD, ending cash 67,600.00 USD and both sides of the balance sheet 125,000.00 USD. Restore 50.00 USD.');
}

export function troubleshootingLab() {
  const scenario = field('diagnostic-scenario', 'Troubleshooting case', diagnostics.map(item => [item.id, item.label]));
  scenario.field.classList.add('diagnostic-scenario');
  const detail = status();
  const symptom = el('p', {});
  const choices = results();
  let answers;
  function render() {
    const item = diagnostics.find(record => record.id === scenario.select.value);
    symptom.textContent = item.symptom;
    answers = item.checks.map((_, index) => el('input', { type: 'radio', name: 'm06-diagnostic-answer', value: String(index),
      onchange: () => { detail.textContent = ''; } }));
    choices.replaceChildren(el('fieldset', { class: 'diagnostic-choices stack' },
      el('legend', {}, 'What would you check first?'),
      item.checks.map((label, index) => el('label', { class: 'check' }, answers[index], el('span', {}, label)))));
    detail.textContent = '';
  }
  const reset = resetFields([scenario], render, 'Reset troubleshooting');
  const check = button('Check diagnosis', { primary: true, onClick: () => {
    const item = diagnostics.find(record => record.id === scenario.select.value);
    const selected = answers.findIndex(answer => answer.checked);
    if (selected < 0) {
      detail.textContent = 'Choose a first check.';
      answers[0].focus();
      return;
    }
    detail.textContent = selected === item.answer ? 'Correct. ' + item.action :
      'Review the evidence. First check: ' + item.checks[item.answer] + '. ' + item.action;
  } });
  return lab('Diagnose a failed checkpoint', 'Select a symptom, choose a first check and compare your reasoning with the approved next step.',
    [scenario.field, symptom, choices, el('div', { class: 'toolbar' }, check, reset), detail],
    'When January Actual is reconciled but a report shows January Forecast, correct the scenario and check the intended Import Origin before changing any data.');
}
