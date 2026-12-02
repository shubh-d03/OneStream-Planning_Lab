import { revenueCell, revenueSlices } from '../../content/revenue-fixture.js';
import { dataTable, selectField } from '../ui/components.js';
import { button, el } from '../ui/dom.js';
import { cubeViewSimulation } from './cube-view.js';

const format = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money = value => value === null ? '—' : format.format(value);
const choices = (id, label, options) => selectField(id, label, options);
const controls = (...inputs) => el('div', { class: 'two-col' }, inputs.map(input => input.field));
const status = () => el('p', { class: 'sim-detail', role: 'status' });
const localGrid = (name = '') => el('div', { class: 'revenue-grid planning-grid ' + name });

function simulation(title, intro, interactive, printExample) {
  return el('section', { class: 'card stack' },
    el('p', { class: 'section-label explore' }, 'Conceptual simulation'),
    el('h3', {}, title), el('p', {}, intro),
    el('div', { class: 'stack no-print' }, interactive),
    el('p', { class: 'print-only' }, printExample));
}

const filterExamples = [
  ['A#NetRevenue', ['NetRevenue'], 'A# identifies an Account member.'],
  ['T#2027M1, T#2027M2', ['2027M1', '2027M2'], 'The comma joins two selections on the same axis.'],
  ['A#IncomeStatement.Children', ['NetRevenue', 'COGS', 'DeptOpex', 'SalaryCost', 'BenefitCost', 'Depreciation'], 'Children returns the members immediately below IncomeStatement.'],
];

export function cubeViewFiltersSimulation() {
  const filter = choices('member-filter-preset', 'Member filter example', filterExamples.map(([script], index) => [String(index), script]));
  const detail = status();
  const grid = localGrid();
  function render() {
    const [script, members, explanation] = filterExamples[Number(filter.select.value)];
    grid.replaceChildren(dataTable('Members selected', ['Position', 'Member'],
      members.map((member, index) => [String(index + 1), member])));
    detail.textContent = script + ' returns ' + members.length + (members.length === 1 ? ' member. ' : ' members. ') + explanation;
  }
  filter.select.addEventListener('change', render);
  render();
  return el('div', { class: 'stack' }, cubeViewSimulation(),
    simulation('Member filter preview', 'Pick a documented example to see the members it selects in the Nova model. Member selection and cell data are checked separately.',
      [filter.field, detail, grid],
      'A#NetRevenue selects NetRevenue. The two Time choices return 2027M1 and 2027M2. A#IncomeStatement.Children returns immediate children.'));
}

export function formEligibilitySimulation() {
  const design = choices('eligibility-design', 'View design', [['form', 'Planning input form'], ['report', 'Reporting Cube View']]);
  const role = choices('eligibility-role', 'Training role', [['planner', 'Planner'], ['reviewer', 'Read-only reviewer']]);
  const state = choices('eligibility-state', 'Workflow state', [['open', 'Open'], ['locked', 'Locked']]);
  const scope = choices('eligibility-scope', 'Cell scope', [['assigned', 'Assigned Sales inputs'], ['outside', 'Outside the input scope']]);
  const inputs = [design, role, state, scope];
  const grid = localGrid('eligibility-grid');
  const detail = status();
  function render() {
    const blockers = [
      [design.select.value === 'report', 'The design is read-only.'],
      [role.select.value === 'reviewer', 'The reviewer has read access in this exercise.'],
      [state.select.value === 'locked', 'The workflow is locked.'],
      [scope.select.value === 'outside', 'This selection falls outside the approved input scope.'],
    ].filter(([blocked]) => blocked).map(([, reason]) => reason);
    const access = blockers.length ? 'Read-only' : 'Editable';
    const assigned = scope.select.value === 'assigned';
    const value = account => assigned ? revenueCell('NovaUSA', 'ProductA', 'Budget', 2027, 7, account) : null;
    const units = value('Units');
    grid.replaceChildren(dataTable('NovaUSA · July Budget · local USD', ['Account', 'Example value', 'Entry eligibility'], [
      ['Units', units === null ? '—' : units.toLocaleString('en-US'), access],
      ['UnitPrice', money(value('UnitPrice')), access],
      ['NetRevenue', money(value('NetRevenue')), 'Read-only · protected result'],
    ]));
    detail.textContent = blockers.join(' ') || 'Units and UnitPrice meet the training input checks. NetRevenue is a protected result.';
  }
  for (const input of inputs) input.select.addEventListener('change', render);
  render();
  return simulation('Can this cell be edited?', 'Change one condition at a time. Use the table to explain the status of each cell.',
    [controls(...inputs), detail, grid],
    'The assigned planner can edit Units and UnitPrice in the open input form. NetRevenue remains protected.');
}

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const weights = { even: months.map(() => 1), quarter: months.map((_, index) => Math.floor(index / 3) + 1) };

function allocateCents(cents, monthlyWeights) {
  const totalWeight = monthlyWeights.reduce((sum, weight) => sum + weight, 0);
  const numerators = monthlyWeights.map(weight => cents * weight);
  const allocations = numerators.map(value => Math.floor(value / totalWeight));
  const remaining = cents - allocations.reduce((sum, value) => sum + value, 0);
  const byRemainder = numerators.map((value, index) => ({ index, remainder: value % totalWeight }))
    .sort((first, second) => second.remainder - first.remainder || first.index - second.index);
  for (const { index } of byRemainder.slice(0, remaining)) allocations[index] += 1;
  return allocations;
}

export function monthlyAllocationSimulation() {
  const startingAmount = '74400.00';
  const amount = el('input', { class: 'input', id: 'allocation-amount', type: 'text', inputmode: 'decimal', value: startingAmount, 'aria-describedby': 'allocation-result' });
  const amountField = el('div', { class: 'field' }, el('label', { for: amount.id }, 'Annual target (USD)'), amount);
  const method = choices('allocation-method', 'Browser allocation method', [['even', 'Even across months'], ['quarter', 'Quarter-weighted (1, 2, 3, 4)']]);
  const detail = status();
  detail.id = 'allocation-result';
  const grid = localGrid('allocation-grid');
  function render() {
    const value = amount.value.trim();
    // The accepted range fits comfortably in exact integer arithmetic after conversion to cents.
    if (!/^(?:\d{1,9}|\d{1,3}(?:,\d{3}){1,2})(?:\.\d{1,2})?$/.test(value)) {
      amount.setAttribute('aria-invalid', 'true');
      grid.replaceChildren();
      detail.textContent = 'Enter an amount from 0 to 999,999,999.99, such as 74400 or 74,400.00.';
      return;
    }
    amount.removeAttribute('aria-invalid');
    const [whole, fraction = ''] = value.replaceAll(',', '').split('.');
    const targetCents = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
    const monthly = allocateCents(targetCents, weights[method.select.value]);
    const total = monthly.reduce((sum, cents) => sum + cents, 0);
    grid.replaceChildren(dataTable('2027 DeptOpex allocation · local USD', ['Period', 'Quarter', 'Amount (USD)'],
      [...monthly.map((cents, index) => [months[index], 'Q' + (Math.floor(index / 3) + 1), money(cents / 100)]),
        ['Annual total', 'All 12 months', money(total / 100)]]));
    detail.textContent = 'Allocated ' + money(total / 100) + ' USD. Difference from target ' + money((targetCents - total) / 100) + ' USD.';
  }
  amount.addEventListener('input', render);
  method.select.addEventListener('change', render);
  render();
  return simulation('Monthly allocation grid', 'Both browser methods reconcile to the cent. Extra cents go to months with the largest fractional shares, starting with the earliest month when shares tie. The live lab uses the documented Fill action or manual monthly entry.',
    [el('div', { class: 'two-col' }, amountField, method.field), detail, grid, button('Reset allocation', { onClick: () => {
      amount.value = startingAmount;
      method.select.value = 'even';
      render();
      amount.focus();
    } })],
    '74,400.00 USD across twelve even periods yields 6,200.00 USD per month.');
}

export function entityParameterSimulation() {
  const mode = choices('parameter-mode', 'Entity selection mode', [['prompt', 'Prompt · P_NovaEntity'], ['fixed', 'Fixed · NovaUSA']]);
  const entities = Object.keys(revenueSlices);
  const entity = choices('parameter-entity', 'Entity prompt value', entities.map(name => [name, name]));
  const grid = localGrid('entity-revenue-grid');
  const detail = status();
  function render() {
    const fixed = mode.select.value === 'fixed';
    entity.select.disabled = fixed;
    const name = fixed ? 'NovaUSA' : entity.select.value;
    const { product, currency } = revenueSlices[name];
    grid.replaceChildren(dataTable(name + ' · July Budget · local ' + currency, ['Product', 'NetRevenue (' + currency + ')'],
      Object.values(revenueSlices).map(slice => [slice.product, money(revenueCell(name, slice.product, 'Budget', 2027, 7))])));
    detail.textContent = (fixed ? 'The fixed design resolves to ' : 'P_NovaEntity resolves to ') + name +
      '. The seeded ' + product + ' row is shown in local ' + currency + '. A dash indicates no data.';
  }
  mode.select.addEventListener('change', render);
  entity.select.addEventListener('change', render);
  render();
  return simulation('July revenue by entity', 'Use the prompt to change Entity while Budget, July and NetRevenue stay fixed. Switch to a fixed view to see how its selection differs.',
    [controls(mode, entity), detail, grid, button('Reset entity report', { onClick: () => {
      mode.select.value = 'prompt';
      entity.select.value = 'NovaUSA';
      render();
      entity.select.focus();
    } })],
    'July Budget: NovaUSA ProductA 60,000.00 USD, NovaIndia ProductB 1,845,000.00 INR, NovaEurope ProductC 15,180.00 EUR.');
}
