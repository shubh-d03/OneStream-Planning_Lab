import { button, el } from '../ui/dom.js';

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export function revenueSimulation() {
  const units = el('input', { type: 'number', min: '0', max: '10000000', step: '1', value: '1200', id: 'revenue-units' });
  const price = el('input', { type: 'number', min: '0', max: '1000000', step: '.01', value: '50', id: 'revenue-price' });
  const result = el('output', { for: 'revenue-units revenue-price', role: 'status' });
  const recalculate = () => {
    const valid = [units, price].every(input => input.value !== '' && input.validity.valid);
    result.textContent = valid ? currency.format(units.valueAsNumber * price.valueAsNumber) : 'Enter valid inputs.';
  };
  for (const field of [units, price]) field.addEventListener('input', recalculate);
  recalculate();
  const reset = button('Reset example', { onClick: () => {
    units.value = '1200';
    price.value = '50';
    recalculate();
    units.focus();
  } });
  return el('div', { class: 'card stack' },
    el('p', { class: 'section-label explore' }, 'Conceptual simulation'),
    el('h3', {}, 'Revenue = units × price'),
    el('p', {}, 'Change one driver at a time. Consider which team owns the change and which Budget result Finance would review.'),
    el('div', { class: 'two-col no-print' }, el('label', { class: 'field' }, 'Units', units), el('label', { class: 'field' }, 'Unit price (USD)', price)),
    el('div', { class: 'sim-output no-print' }, el('span', { class: 'small' }, 'Planned revenue (USD)'), result),
    el('p', { class: 'print-only' }, 'Worked example: 1,200 units × $50.00 = $60,000.00.'),
    el('div', { class: 'no-print' }, reset));
}
