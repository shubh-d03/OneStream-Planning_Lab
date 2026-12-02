import { revenueSlices } from '../../content/revenue-fixture.js';
import { dataTable, selectField } from '../ui/components.js';
import { button, el } from '../ui/dom.js';
import { actualsSample, calculateVariance, forecastAmount, forecastTimeline, revenueComparison, sourceAccounts, sourceEntities, validateActuals } from './forecast-calculations.js';

const currency = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money = value => value === null ? '—' : currency.format(value);
const labels = Object.keys(revenueSlices).map(name => [name, name + ' / ' + revenueSlices[name].product]);
const table = (caption, columns, rows) => el('div', { class: 'financial-plan-table' }, dataTable(caption, columns, rows));
const fieldList = (...fields) => el('div', { class: 'two-col' }, fields.map(field => field.field));
const control = (name, label, options) => selectField('m05-' + name, label, options);
const status = () => el('p', { class: 'sim-detail', role: 'status' });
const grid = () => el('div', { class: 'stack' });

function simulation(title, intro, live, print) {
  return el('section', { class: 'card stack' }, el('p', { class: 'section-label explore' }, 'Conceptual simulation'),
    el('h3', {}, title), el('p', {}, intro), el('div', { class: 'stack no-print' }, live),
    el('p', { class: 'print-only' }, print));
}

function bind(fields, render) {
  for (const { select } of fields) select.addEventListener('change', render);
}

export function rollingForecastSimulation() {
  const close = control('close', 'Last closed Actual month', [['3', 'March 2027'], ['2', 'February 2027'], ['1', 'January 2027'], ['0', 'December 2026']]);
  const horizon = control('horizon', 'Rolling horizon', [12, 9, 6, 3].map(n => [String(n), n + ' forward months']));
  const price = control('july-price', 'July Forecast selling price (USD)', [['52', '52.00 · seeded'], ['53', '53.00 · revised'], ['50', '50.00 · Budget price test']]);
  const detail = status();
  const results = grid();
  const fields = [close, horizon, price];
  function render() {
    const { periods, forward, fixedYearTotal, rollingTotal } = forecastTimeline(Number(close.select.value), Number(horizon.select.value), Number(price.select.value));
    const budget = revenueComparison('NovaUSA', 'Budget', 1, 12);
    const difference = calculateVariance(fixedYearTotal, budget).amount;
    detail.textContent = '2027 latest estimate ' + money(fixedYearTotal) + ' USD. Difference from 2027 Budget ' + money(difference) +
      ' USD. Forward plan ' + money(rollingTotal) + ' USD, ' + forward[0].label + '–' + forward.at(-1).label + '.';
    const timeline = el('ol', { class: 'forecast-periods', 'aria-label': 'Timeline by month and source' },
      periods.map(row => el('li', { class: row.actual ? 'forecast-actual' : 'forecast-future' },
        el('strong', {}, row.label), el('span', {}, row.basis), row.forward && el('small', {}, 'Forward'))));
    const rows = periods.map(row => [row.label, row.basis, row.forward ? 'Included' : '—', money(row.amount)]);
    results.replaceChildren(timeline, table('NovaUSA ProductA · local USD', ['Month', 'Value from', 'Forward plan', 'Revenue'], rows));
  }
  bind(fields, render);
  render();
  return simulation('Compare the fixed year and rolling horizon', 'The fixed-year estimate always ends in December 2027. Forward months start after the selected close. Projection marks revised or unseeded values supplied by the browser assumptions.',
    [fieldList(...fields), detail, results, button('Reset forecast', { onClick: () => {
      fields.forEach(field => { field.select.selectedIndex = 0; });
      render();
      close.select.focus();
    } })], 'March close: 2027 Actual Q1 165,000.00 plus 2027 Forecast Apr–Dec 561,600.00 = latest estimate 726,600.00 USD. The twelve forward months Apr 2027–Mar 2028 total 748,800.00 USD.');
}

export function scenarioCopySimulation() {
  const scope = control('copy-scope', 'Which cells are in the complete Forms scope?', [
    ['clean', 'Only Units and UnitPrice'], ['extra', 'Units, UnitPrice and DeptOpex'],
  ]);
  const detail = status();
  const results = grid();
  const { budget: [sourceUnits, sourcePrice], forecast: [targetUnits, openingPrice] } = revenueSlices.NovaUSA;
  let targetPrice = openingPrice;
  const redraw = () => results.replaceChildren(table('April 2027 · NovaUSA · Forms · current readback', ['Account', 'Budget source', 'Forecast target'], [
    ['Units', sourceUnits.toLocaleString('en-US'), targetUnits.toLocaleString('en-US')],
    ['UnitPrice (USD)', money(sourcePrice), money(targetPrice)],
  ]));
  const showPrompt = () => {
    detail.textContent = 'Check the complete source and target before the copy.';
  };
  scope.select.addEventListener('change', showPrompt);
  showPrompt();
  redraw();
  return simulation('Rehearse a scoped scenario copy', 'Confirm the backup and scope before running a simulation of the one-step sequence. The documented copy acts on the eligible Forms population of the two data units.',
    [scope.field, detail, el('div', { class: 'toolbar' },
      button('Check scope and run', { onClick: () => {
        if (scope.select.value === 'extra') {
          detail.textContent = 'Blocked in the rehearsal. DeptOpex is inside the eligible Forms population.';
          return;
        }
        detail.textContent = targetPrice === sourcePrice
          ? 'Repeat run complete. Forecast remains at 1,200 units and 50.00 USD.'
          : 'Copy complete. Forecast changes from 52.00 to 50.00 USD. Budget remains unchanged.';
        targetPrice = sourcePrice;
        redraw();
      } }),
      button('Restore Forecast', { onClick: () => {
        targetPrice = openingPrice;
        detail.textContent = 'Forecast restored to 1,200 units and 52.00 USD.';
        redraw();
      } })), results], 'A controlled run in the isolated April Forecast copy changes UnitPrice from 52.00 to 50.00 USD. Restore Forecast to its opening 52.00 USD.');
}

export function dataMappingSimulation() {
  const entity = control('source-entity', 'Source entity', Object.keys(sourceEntities).map(code => [code, code]));
  const targetEntity = control('target-entity', 'Map Entity to', [['', 'Choose a target'], ...labels]);
  const targetProduct = control('target-product', 'Map Product to', [['', 'Choose a target'], ...Object.values(revenueSlices).map(({ product }) => [product, product])]);
  const fixture = control('mapping-batch', 'Staging case', [
    ['clean', 'Approved January rows'], ['unmapped', 'Unknown product SKU-X'], ['duplicate', 'Duplicate revenue row'],
    ['period', 'Wrong Workflow month'], ['amount', 'Amount reconciliation error'],
  ]);
  const results = grid();
  const detail = status();
  const fields = [entity, targetEntity, targetProduct, fixture];
  function sourceRows() {
    const rows = actualsSample(entity.select.value, fixture.select.value === 'period' ? 2 : 1);
    if (fixture.select.value === 'unmapped') rows[2][2] = 'SKU-X';
    if (fixture.select.value === 'duplicate') rows.push([...rows[2]]);
    if (fixture.select.value === 'amount') rows[2][7] += 1;
    return rows;
  }
  function render() {
    results.replaceChildren(table('Preview staged rows · Workflow January 2027', ['Entity', 'Period', 'Product', 'Currency', 'Account', 'Value'],
      sourceRows().map(([code, period, product, , , currency, account, amount]) => [code, period, product, currency, account, money(amount)])));
    detail.textContent = 'Choose target members and check the staged batch.';
  }
  bind(fields, render);
  render();
  return simulation('Map and validate staged Actuals', 'Map the entity and product codes. The prepared rules prefill Sales, CCSales and the account codes. This activity checks the batch without connecting to a cube.',
    [fieldList(...fields), detail, el('p', { class: 'grid-scroll-note small muted' }, 'Scroll the staged table to read every column.'),
      results, el('div', { class: 'toolbar' }, button('Validate mapping', { primary: true, onClick: () => {
      render();
      const mapping = { entityCode: entity.select.value, period: '2027-01', entity: targetEntity.select.value, product: targetProduct.select.value };
      const { issues, accepted } = validateActuals(sourceRows(), mapping);
      detail.textContent = issues.length ? issues.join(' ') : 'Browser validation passed. Three rows reconcile to ' + money(accepted.get('REV')) + ' ' + revenueSlices[mapping.entity].currency + '. Follow the approved Day 23 workflow for a live load.';
      if (!issues.length) results.append(table('Approved target accounts · Import', ['Account', 'Amount'],
        [...accepted].map(([account, amount]) => [sourceAccounts[account], money(amount)])));
    } }), button('Reset mapping', { onClick: () => {
      fields.forEach(field => { field.select.selectedIndex = 0; });
      render();
      entity.select.focus();
    } }))], 'January US01 / SKU-A maps to NovaUSA / ProductA. 1,050 Units, 50.00 UnitPrice and 52,500.00 USD NetRevenue.');
}

export function driverRuleSimulation() {
  const units = control('rule-units', 'Saved Units', [['1200', '1,200'], ['1240', '1,240'], ['missing', 'No data']]);
  const price = control('rule-price', 'Saved UnitPrice (USD)', [['50', '50.00'], ['52', '52.00'], ['0', '0.00']]);
  let stored = 60000;
  const results = grid();
  const detail = status();
  const current = () => units.select.value === 'missing' ? null : forecastAmount(Number(units.select.value), Number(price.select.value));
  function render() {
    results.replaceChildren(table('July Budget calculation rehearsal · USD', ['Readback', 'NetRevenue'], [
      ['On-demand check', money(current())], ['Last stored result', money(stored)],
    ]));
    detail.textContent = current() === null ? 'Units has no data. The rehearsal leaves the check unavailable.' :
      current() === stored ? 'Both results agree.' : 'The check responds to the inputs. The saved result still reflects the last run.';
  }
  bind([units, price], render);
  render();
  return simulation('Trace input, calculation and readback', 'Change a driver, then compare the dynamic result with the last stored run. The rehearsal blocks processing if Units has no data.',
    [fieldList(units, price), detail, results, el('div', { class: 'toolbar' },
      button('Run stored calculation', { onClick: () => {
        if (current() === null) {
          detail.textContent = 'The run is blocked because Units has no data. The previous stored result is unchanged.';
          return;
        }
        stored = current();
        render();
      } }),
      button('Reset drivers', { onClick: () => {
        units.select.selectedIndex = price.select.selectedIndex = 0;
        stored = 60000;
        render();
        units.select.focus();
      } }))], '1,200 × 50.00 = 60,000.00 USD. Changing Units to 1,240 gives 62,000.00 USD. A stored example requires its authorised run.');
}

const comparisons = {
  ab: ['Actual', 'Budget'], af: ['Actual', 'Forecast'], ao: ['Actual', 'Outlook'],
  fb: ['Forecast', 'Budget'], ob: ['Outlook', 'Budget'],
};

export function varianceSimulation() {
  const entity = control('variance-entity', 'Entity and product', labels);
  const period = control('variance-period', 'Matching period', [
    ['q1', 'January–March'], ['rest', 'April–December'], ['july', 'July'], ['year', 'Full 2027'],
  ]);
  const comparison = control('variance-comparison', 'Comparison minus comparator',
    Object.entries(comparisons).map(([id, pair]) => [id, pair.join(' minus ')]));
  const account = control('variance-account', 'Measure', [
    ['revenue', 'NetRevenue · canonical'], ['expense', 'DeptOpex · illustrative July'], ['zero', 'Zero comparator · example'],
    ['prior', 'Q1 prior forecast snapshot · example'],
  ]);
  const results = grid();
  const detail = status();
  const fields = [entity, period, comparison, account];
  function render() {
    const type = account.select.value;
    const illustrative = type !== 'revenue';
    for (const { select } of [entity, period, comparison]) select.disabled = illustrative;
    const name = entity.select.value;
    const { currency, product } = revenueSlices[name];
    const [first, last] = { q1: [1, 3], rest: [4, 12], july: [7, 7], year: [1, 12] }[period.select.value];
    const examples = {
      expense: { labels: ['Forecast example', 'Budget'], amounts: [6200, 6000], scope: 'July Operations illustration' },
      zero: { labels: ['Comparison example', 'Zero base'], amounts: [200, 0], scope: 'Zero-base illustration' },
      prior: { labels: ['Actual', 'Prior forecast snapshot'], amounts: [revenueComparison('NovaUSA', 'Actual', 1, 3), 171000], scope: 'Q1 NovaUSA forecast accuracy example' },
    };
    const example = examples[type];
    const [comparisonLabel, comparatorLabel] = example?.labels ?? comparisons[comparison.select.value];
    const [value, comparator] = example?.amounts
      ?? [comparisonLabel, comparatorLabel].map(source => revenueComparison(name, source, first, last));
    const unit = illustrative ? 'USD' : currency;
    const { amount, percentage, impact } = calculateVariance(value, comparator, type === 'expense');
    const basis = example?.scope ?? name + ' / ' + product;
    detail.textContent = amount === null ? 'Comparison unavailable. At least one scenario is missing a month in this range.' :
      'Amount variance ' + money(amount) + ' ' + unit + '. ' + (percentage === null ? 'Percentage unavailable because the comparator is zero.' :
        'Percentage variance ' + money(percentage) + '%.') + ' ' + impact + '.';
    const figures = table(basis + ' · ' + unit, ['Measure', 'Result'], [
      [comparisonLabel, money(value)], [comparatorLabel, money(comparator)],
      ['Amount variance', money(amount)], ['Percentage variance', percentage === null ? '—' : money(percentage) + '%'],
      ['Business impact', impact],
    ]);
    const pairs = [[comparisonLabel, value], [comparatorLabel, comparator]];
    const max = Math.max(...pairs.map(([, total]) => total ?? 0), 1);
    const bars = el('figure', { class: 'variance-bars', 'aria-hidden': 'true' },
      el('figcaption', {}, 'Scenario amounts · ' + unit + ' · bars start at zero'),
      pairs.map(([label, total]) => el('div', { class: 'stack compact-stack' },
        el('span', {}, label + ' · ' + money(total)),
        total !== null && el('div', { class: 'variance-track' }, el('span', { style: 'width:' + (total / max * 100) + '%' })))));
    results.replaceChildren(figures, bars);
  }
  bind(fields, render);
  render();
  return simulation('Compare financial results', 'Compare matching months and local currency. Raw Forecast has no Q1 input. Outlook uses Q1 Actuals and Apr–Dec Forecast once each. The prior snapshot, expense and zero-base examples use browser assumptions.',
    [fieldList(account, entity, period, comparison), detail, results, button('Reset comparison', { onClick: () => {
      fields.forEach(field => { field.select.selectedIndex = 0; });
      render();
      account.select.focus();
    } })], 'NovaUSA Q1 Actual minus Budget: 165,000.00 − 180,000.00 = −15,000.00 USD or −8.33%, unfavourable. July example expense: 6,200.00 − 6,000.00 = +200.00 USD, unfavourable.');
}
