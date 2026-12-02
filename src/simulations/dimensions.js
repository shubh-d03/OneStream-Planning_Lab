import { button, el } from '../ui/dom.js';
import { selectField } from '../ui/components.js';

const trees = {
  Entity: { name: 'NovaEntity', branches: [['NovaGroup', ['NovaUSA', 'NovaIndia', 'NovaEurope']]] },
  UD1: { name: 'NovaDepartment', branches: [['AllDepartments', ['Sales', 'Operations', 'Finance']]] },
  UD2: { name: 'NovaProduct', branches: [['AllProducts', ['ProductA', 'ProductB', 'ProductC']], ['FocusProducts', ['ProductA', 'ProductC']]] },
  UD3: { name: 'NovaCostCenter', branches: [['AllCostCenters', ['CCSales', 'CCOperations', 'CCFinance']]] },
};
const labels = {
  Entity: 'Entity',
  UD1: 'UD1 · Department',
  UD2: 'UD2 · Product',
  UD3: 'UD3 · Cost Center',
  unused: 'UD4–UD8 · Unused',
};

function explorer() {
  const { select: selection, field } = selectField('dimension-selection', 'Dimension', Object.entries(labels));
  selection.value = 'UD2';
  const hierarchy = el('div', { class: 'stack' });
  const detail = el('p', { class: 'sim-detail', role: 'status' });
  const selectMember = (member, kind, parent) => event => {
    for (const control of hierarchy.querySelectorAll('button[aria-pressed]')) {
      control.setAttribute('aria-pressed', String(control === event.currentTarget));
    }
    const placements = Object.values(trees[selection.value]?.branches ?? []).filter(([, children]) => children.includes(member));
    detail.textContent = member + ' · ' + kind + (parent ? ' · parent ' + parent : '') +
      (placements.length > 1 ? '. This same member also appears under ' + placements.filter(([branch]) => branch !== parent).map(([branch]) => branch).join(', ') + '.' : '.');
  };
  const control = (member, type, parent) => button(member, {
    'aria-label': parent ? member + ' under ' + parent : member,
    'aria-pressed': 'false', onClick: selectMember(member, type, parent),
  });
  function render() {
    const tree = trees[selection.value];
    if (!tree) {
      hierarchy.replaceChildren(el('p', {}, 'UD4, UD5, UD6, UD7 and UD8 each use None.'));
      detail.textContent = 'None is the effective choice for each unused slot.';
      return;
    }
    hierarchy.replaceChildren(el('strong', {}, tree.name),
      el('ul', { class: 'dimension-tree' }, tree.branches.map(([parent, children]) =>
        el('li', {}, control(parent, 'parent member'), el('ul', {}, children.map(child =>
          el('li', {}, control(child, 'base member', parent))))))));
    detail.textContent = 'Select a member to identify its role and relationship.';
  }
  selection.addEventListener('change', render);
  render();
  return el('section', { class: 'card stack' },
    el('p', { class: 'section-label explore' }, 'Conceptual simulation'),
    el('h3', {}, 'Dimension hierarchy explorer'),
    el('p', {}, 'Pick a dimension, then select its parent or a child. Compare ProductA under AllProducts and FocusProducts.'),
    el('div', { class: 'stack no-print' }, field, hierarchy, detail),
    el('p', { class: 'print-only' }, 'Example: NovaProduct contains AllProducts → ProductA, ProductB and ProductC. FocusProducts references the same ProductA and ProductC.'),
    button('Reset explorer', { className: 'no-print', onClick: () => { selection.value = 'UD2'; render(); selection.focus(); } }));
}

export function classificationActivity({ id, title, choices, examples, printExample }) {
  const entries = examples.map(([term, answer, explanation], index) => {
    const { select: input, field } = selectField(id + '-' + index, term,
      [['', 'Choose a classification'], ...Object.entries(choices)], { required: true });
    const response = el('p', { class: 'small sim-detail', role: 'status' });
    input.addEventListener('change', () => { response.textContent = ''; });
    return { input, answer, explanation, response, row: el('div', { class: 'choice-activity' }, field, response) };
  });
  const form = el('form', { class: 'stack no-print', onsubmit: event => {
    event.preventDefault();
    for (const { input, answer, explanation, response } of entries) {
      response.textContent = (input.value === answer ? 'Correct. ' : 'Try again. ') + explanation;
    }
  } }, entries.map(entry => entry.row),
  el('div', { class: 'toolbar' },
    el('button', { class: 'button primary', type: 'submit' }, 'Check classifications'),
    button('Reset classifications', { onClick: () => {
      form.reset();
      for (const entry of entries) entry.response.textContent = '';
      entries[0].input.focus();
    } })));
  return el('section', { class: 'card stack' }, el('h3', {}, title), form,
    el('p', { class: 'print-only' }, printExample));
}

export const dimensionSimulation = () => [explorer(), classificationActivity({
  id: 'classification', title: 'Classify each example',
  choices: { standard: 'Standard dimension', user: 'User Defined dimension', base: 'Base member', parent: 'Parent member' },
  examples: [
    ['Scenario', 'standard', 'Scenario answers which version of the numbers to read.'],
    ['UD3 (NovaCostCenter)', 'user', 'Nova uses its third User Defined slot for cost centers.'],
    ['CCSales', 'base', 'CCSales has no children in the course hierarchy.'],
    ['AllProducts', 'parent', 'AllProducts has ProductA, ProductB and ProductC as children.'],
  ],
  printExample: 'Scenario is standard. NovaCostCenter uses UD3. CCSales is a base member and AllProducts is a parent.',
})];
