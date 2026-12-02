import { dataTable, selectField } from '../ui/components.js';
import { button, el } from '../ui/dom.js';
import { revenueCell, revenueSlices as slices } from '../../content/revenue-fixture.js';
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const decimal = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money = value => value === null ? '—' : decimal.format(value);

export function cubeViewSimulation() {
  const field = (id, label, values) => selectField('grid-' + id, label, values.map(value => [value, value]));
  const entity = field('entity', 'Entity', Object.keys(slices));
  const scenario = field('scenario', 'Scenario', ['Actual', 'Budget', 'Forecast']);
  const product = field('product', 'Product', ['ProductA', 'ProductB', 'ProductC']);
  const quarter = field('quarter', 'Quarter in 2027', ['Q1', 'Q2', 'Q3', 'Q4']);
  const inputs = [entity, scenario, product, quarter];
  const grid = el('div', { class: 'revenue-grid' });
  const detail = el('p', { class: 'sim-detail', role: 'status' });
  const cell = el('p', { class: 'sim-detail', role: 'status', hidden: true });
  function render() {
    const entityName = entity.select.value;
    const scenarioName = scenario.select.value;
    const productName = product.select.value;
    const slice = slices[entityName];
    const period = quarter.select.value;
    const start = (Number(period[1]) - 1) * 3;
    const columns = months.slice(start, start + 3);
    const values = columns.map((_, index) => revenueCell(entityName, productName, scenarioName, 2027, start + index + 1));
    const total = values.includes(null) ? null : values.reduce((sum, value) => sum + value, 0);
    const caption = entityName + ' · ' + scenarioName + ' · ' + productName + ' · ' + period + ' 2027 · local ' + slice.currency;
    const dataCells = values.map((value, index) => button(money(value), {
      className: 'cell-readout',
      'aria-label': columns[index] + ' NetRevenue ' + (value === null ? 'no data' : money(value) + ' ' + slice.currency),
      onClick: () => {
        cell.hidden = false;
        cell.textContent = 'NetRevenue · 2027M' + (start + index + 1) + ' · ' + entityName + ' · ' + scenarioName + ' · ' + productName +
          ' · Sales · CCSales · Periodic · ' + (value === null ? 'No data.' : money(value) + ' ' + slice.currency + '.');
      },
    }));
    grid.replaceChildren(dataTable(caption, ['Account', ...columns, period + ' total'], [['NetRevenue', ...dataCells, money(total)]]));
    detail.textContent = total === null
      ? 'A dash represents no data. This training grid only totals three available months.'
      : 'Quarter total ' + money(total) + ' ' + slice.currency + '. Select a month value to trace the intersection.';
    cell.hidden = true;
    cell.textContent = '';
  }
  for (const input of inputs) input.select.addEventListener('change', render);
  render();
  return el('section', { class: 'card stack' },
    el('p', { class: 'section-label explore' }, 'Conceptual simulation'), el('h3', {}, 'Monthly revenue grid'),
    el('p', {}, 'Choose an entity, scenario, product and quarter. Each entity has one seeded product. Try another product to see an empty intersection. Forecast shows the seeded April–December input months.'),
    el('div', { class: 'stack no-print' }, el('div', { class: 'two-col' }, inputs.map(input => input.field)),
      detail, el('p', { class: 'grid-scroll-note small muted' }, 'Scroll the table to see all months and the total.'),
      grid, cell, button('Reset grid', { onClick: () => {
        for (const input of inputs) input.select.selectedIndex = 0;
        render();
        entity.select.focus();
      } })),
    el('p', { class: 'print-only' }, 'Worked example: NovaUSA / Actual / ProductA. Jan 52,500.00 USD, Feb 55,000.00 USD, Mar 57,500.00 USD, Q1 total 165,000.00 USD.'));
}
