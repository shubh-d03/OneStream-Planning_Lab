import { revenueCell, revenueSlices } from '../../content/revenue-fixture.js';
import { button, el } from '../ui/dom.js';
import { callout, dataTable, selectField } from '../ui/components.js';
import { classificationActivity } from './dimensions.js';
import { revenueSimulation } from './revenue.js';

const decimal = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const scenarioOptions = ['Actual', 'Budget', 'Forecast'];
const choose = (id, label, values) => selectField(id, label, values.map(value => [value, value]));
const panel = (title, lead, interactive, example) => el('section', { class: 'card stack' },
  el('div', { class: 'section-label explore' }, 'Conceptual simulation'),
  el('h3', {}, title), el('p', {}, lead),
  el('div', { class: 'stack no-print' }, interactive), el('p', { class: 'print-only' }, example));

export const planningSimulation = () => [revenueSimulation(), classificationActivity({
  id: 'scenario-classification', title: 'Classify Nova’s financial values',
  choices: { Actual: 'Actual', Budget: 'Budget', Forecast: 'Forecast' },
  examples: [
    ['55,000.00 USD recorded for February Product A', 'Actual', 'February’s recorded revenue is Actual.'],
    ['60,000.00 USD approved for July Product A', 'Budget', 'The approved target is Budget.'],
    ['62,400.00 USD currently expected for July Product A', 'Forecast', 'The updated expectation is Forecast.'],
  ],
  printExample: 'February 55,000.00 USD is Actual. July 60,000.00 USD is Budget and 62,400.00 USD is Forecast.',
})];

export function navigationSimulation() {
  const areas = [
    ['Financial model', 'Application › Cube', 'FinancePlan assigns the dimensions that give a revenue value its context.'],
    ['Data collection', 'Application › Data Collection', 'FT_NovaDrivers is a prepared form template for the planning assumptions.'],
    ['Workflow', 'OnePlace › Workflow', 'WF_NovaUSA organises the assigned July Budget task.'],
    ['Presentation', 'Application › Presentation', 'An author maintains the report layout in the Cube Views design area.'],
    ['Reporting', 'OnePlace › Cube Views', 'Finance reads CV_NovaStatements and compares July Budget with Forecast.'],
  ];
  const result = el('p', { class: 'sim-detail', role: 'status' });
  const controls = areas.map(([label, path, summary]) => button(label, {
    'aria-pressed': 'false', onClick: event => {
      for (const control of controls) control.setAttribute('aria-pressed', String(control === event.currentTarget));
      result.textContent = path + '. ' + summary;
    },
  }));
  controls[0].click();
  return panel('Application-area explorer', 'Follow the July revenue task from model and input definitions through workflow to the reader’s report.',
    [el('div', { class: 'toolbar simulation-choices' }, controls), result,
      button('Reset application areas', { onClick: () => { controls[0].click(); controls[0].focus(); } })],
    'Application includes Cube, Data Collection and Presentation configuration. OnePlace provides assigned Workflow and Cube Views.');
}

export function intersectionSimulation() {
  const entity = choose('intersection-entity', 'Entity', Object.keys(revenueSlices));
  const scenario = choose('intersection-scenario', 'Scenario', scenarioOptions);
  const month = selectField('intersection-month', 'Month in 2027', [['1', 'January'], ['2', 'February'], ['3', 'March'], ['7', 'July']]);
  const product = choose('intersection-product', 'Product', ['ProductA', 'ProductB', 'ProductC']);
  const account = choose('intersection-account', 'Account', ['NetRevenue', 'Units', 'UnitPrice']);
  const inputs = [entity, scenario, month, product, account];
  const result = el('p', { class: 'sim-detail', role: 'status' });
  const query = el('div', { class: 'stack compact-stack' });
  const comparison = el('p', { class: 'sim-detail', role: 'status' });
  let pinned;
  let key;
  let address;
  let valueLabel;
  function render() {
    const [entityName, scenarioName, monthNumber, productName, accountName] = inputs.map(input => input.select.value);
    key = ['FinancePlan', entityName, 'NovaGroup', 'Local', scenarioName, '2027M' + monthNumber].join(' / ');
    const origin = scenarioName === 'Actual' ? 'Import' : accountName === 'NetRevenue' ? 'approved calculated output' : 'Forms';
    address = [key, 'Periodic', accountName, 'Flow None', origin, 'IC None', 'Sales', productName, 'CCSales', 'UD4–UD8 None'].join(' / ');
    const value = revenueCell(entityName, productName, scenarioName, 2027, Number(monthNumber), accountName);
    valueLabel = value === null ? 'No data for this cell' : accountName === 'Units' ? value.toLocaleString('en-US') + ' units'
      : decimal.format(value) + ' ' + revenueSlices[entityName].currency + (accountName === 'UnitPrice' ? ' per unit' : '');
    result.textContent = valueLabel;
    query.replaceChildren(
      el('div', {}, el('strong', {}, 'Cube data unit'), el('p', {}, el('code', {}, key))),
      el('div', {}, el('strong', {}, 'Individual cell'), el('p', {}, el('code', {}, address))));
    comparison.textContent = !pinned ? 'Pin the current cell, then change a selection to compare.' :
      (pinned.address === address ? 'Same cell.' : pinned.key === key ? 'Different cell in the same cube data unit.' : 'Different cell and cube data unit.') +
      ' Pinned value: ' + pinned.valueLabel + '.';
  }
  for (const input of inputs) input.select.addEventListener('change', render);
  month.select.value = '2';
  render();
  return panel('Intersection explorer', 'Pin the opening February cell. Change the account first, then the month, and see which coordinates stay the same.',
    [el('div', { class: 'two-col' }, inputs.map(input => input.field)), result, query, comparison,
      el('div', { class: 'toolbar' }, button('Pin this cell', { onClick: () => { pinned = { key, address, valueLabel }; render(); } }),
        button('Reset intersection', { onClick: () => {
          for (const input of inputs) input.select.selectedIndex = 0;
          month.select.value = '2'; pinned = null; render(); entity.select.focus();
        } }))],
    'February 2027 Actual ProductA revenue is 55,000.00 USD. Units is 1,100 in the same data unit. Changing to January changes the data unit.');
}

export function sharedHierarchySimulation() {
  const stage = selectField('hierarchy-stage', 'Hierarchy stage', [['before', 'Exercise checkpoint'], ['after', 'Extended hierarchy']]);
  const selected = selectField('hierarchy-rollup', 'Reporting branch', [['primary', 'AllProducts'], ['alternate', 'FocusProducts'], ['overlap', 'Compare both rollups']]);
  const details = el('div', { class: 'stack' });
  const result = el('p', { class: 'sim-detail', role: 'status' });
  function render() {
    const after = stage.select.value === 'after';
    const primary = ['ProductA', 'ProductB', 'ProductC', ...(after ? ['ProductTrainingSpare'] : [])];
    const focus = ['ProductA', ...(after ? ['ProductC'] : [])];
    const actual = product => revenueCell('NovaEurope', product, 'Budget', 2027, 7);
    const format = value => value === null ? 'No data' : decimal.format(value) + ' EUR';
    const sum = entries => {
      const values = entries.map(actual).filter(value => value !== null);
      return values.length ? values.reduce((total, value) => total + value, 0) : null;
    };
    const branch = (id, entries) => dataTable(id, ['Child member', 'July 2027 Budget'], entries.map(member => [member, format(actual(member))]));
    if (selected.select.value === 'overlap') {
      const summary = (parent, children) => [
        el('div', {}, parent, el('small', { class: 'branch-members' }, children.join(', '))),
        format(sum(children)),
      ];
      details.replaceChildren(dataTable('Two reporting branches', ['Branch and children', 'Total'], [
        summary('AllProducts', primary), summary('FocusProducts', focus),
      ]));
      if (after) details.append(callout('Overlapping rollups', 'Adding the two totals gives ' + format(sum(primary) + sum(focus)) + '. ProductC contributes in both paths.', 'warning'));
      result.textContent = 'The primary report stays at ' + format(sum(primary)) + '. Compare the alternate separately.';
    } else {
      const isPrimary = selected.select.value === 'primary';
      const entries = isPrimary ? primary : focus;
      details.replaceChildren(branch(isPrimary ? 'AllProducts' : 'FocusProducts', entries));
      const total = sum(entries);
      result.textContent = total === null ? 'This branch has no contributing data.' : 'Branch total ' + format(total) + '.';
    }
  }
  stage.select.addEventListener('change', render);
  selected.select.addEventListener('change', render);
  render();
  return panel('Primary and alternate hierarchy explorer', 'Explore July Budget for NovaEurope in local EUR. Choose the extended stage to see the effects of the added member and relationship.',
    [el('div', { class: 'two-col' }, stage.field, selected.field), details, result,
      button('Reset hierarchy', { onClick: () => { stage.select.selectedIndex = selected.select.selectedIndex = 0; render(); stage.select.focus(); } })],
    'ProductC already contributes 15,180.00 EUR to AllProducts. Adding it under FocusProducts gives the alternate the same contribution.');
}
