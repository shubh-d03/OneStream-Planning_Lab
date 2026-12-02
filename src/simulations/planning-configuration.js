import { revenueCell } from '../../content/revenue-fixture.js';
import { dataTable, selectField } from '../ui/components.js';
import { button, el } from '../ui/dom.js';

const number = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const usd = value => value === null ? 'No data' : number.format(value) + ' USD';
const select = (id, label, values) => selectField(id, label, values.map(value => [value, value]));

function learningPanel(title, instructions, activity, printExample) {
  return el('section', { class: 'card stack' },
    el('p', { class: 'section-label explore' }, 'Conceptual simulation'),
    el('h3', {}, title), el('p', {}, instructions),
    el('div', { class: 'stack no-print' }, activity),
    el('p', { class: 'print-only' }, printExample));
}

export function metadataBatchSimulation() {
  const intended = [['Update Default Description', 'CCTrainingReview', 'Bulk metadata practice']];
  const batches = {
    approved: intended,
    extra: [...intended, ['Update Default Description', 'CCOperations', 'Changed description']],
    delete: [...intended, ['Remove relationship', 'AllCostCenters → CCTrainingReview', 'Relationship removal']],
  };
  const selector = selectField('metadata-batch', 'Proposed batch', [
    ['approved', 'Scoped description update'], ['extra', 'Update with an unrelated member'], ['delete', 'Update with an unexpected removal'],
  ]);
  const checkpoint = el('input', { type: 'checkbox' });
  const scope = el('div');
  const result = el('p', { class: 'sim-detail', role: 'status' });
  function render() {
    scope.replaceChildren(dataTable('Simulated change list', ['Operation', 'Scope', 'Value'], batches[selector.select.value]));
    result.textContent = 'Review the operation and the target checkpoint before accepting the batch.';
  }
  const validate = button('Validate batch', { primary: true, onClick: () => {
    const batch = selector.select.value;
    result.textContent = batch !== 'approved' ? 'Reject the batch. The extra change is outside the approved scope.'
      : !checkpoint.checked ? 'Pause. Confirm the tested target restore before accepting the batch.'
        : 'Ready for instructor approval. Only the approved CCTrainingReview description changes.';
  } });
  selector.select.addEventListener('change', render);
  checkpoint.addEventListener('change', render);
  render();
  return learningPanel('Review a proposed metadata batch', 'Practise on the change list. The activity models validation and does not produce an application loader file.',
    [selector.field, scope, el('label', { class: 'check' }, checkpoint, 'The target backup and tested restore are confirmed.'),
      el('div', { class: 'toolbar' }, validate, button('Reset batch', { onClick: () => {
        selector.select.value = 'approved'; checkpoint.checked = false; render(); selector.select.focus();
      } })), result],
    'Accept only the scoped description update after confirming a tested target restore.');
}

export function scenarioTimelineSimulation() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const amounts = el('div');
  const interpretation = el('p', { class: 'sim-detail', role: 'status' });
  const timeline = el('div', { class: 'planning-timeline', role: 'group', 'aria-label': '2027 planning timeline' });
  const buttons = months.map((month, index) => button(month, {
    'aria-pressed': 'false', 'aria-label': month + ' 2027', onClick: () => render(index + 1),
  }));
  timeline.append(...buttons);
  function render(month) {
    const scenarios = ['Actual', 'Budget', 'Forecast'];
    const values = scenarios.map(scenario => revenueCell('NovaUSA', 'ProductA', scenario, 2027, month));
    buttons.forEach((control, index) => control.setAttribute('aria-pressed', String(index + 1 === month)));
    const q1 = month < 4;
    amounts.replaceChildren(dataTable(months[month - 1] + ' 2027 · NovaUSA ProductA · local USD', ['Scenario', 'NetRevenue'], [
      ...scenarios.map((scenario, index) => [scenario, usd(values[index])]),
      ['Outlook from ' + (q1 ? 'Actual' : 'Forecast'), usd(q1 ? values[0] : values[2])],
    ]));
    interpretation.textContent = q1 ? 'The outlook takes this month from Actual. Forecast input is absent.'
      : 'The outlook takes this month from Forecast. The seeded Actual fixture ends in March.';
  }
  render(7);
  return learningPanel('2027 scenario comparison', 'Select a month to compare seeded revenue and see which scenario feeds the full-year outlook.',
    [timeline, amounts, interpretation, button('Reset timeline', { onClick: () => { render(7); buttons[6].focus(); } })],
    'February is 55,000.00 USD Actual and July is 62,400.00 USD Forecast. The outlook reads those months from Actual and Forecast respectively.');
}

export function cubeExtensionSimulation() {
  const comparison = selectField('cube-comparison', 'Dimension design', [
    ['shared', 'FinancePlan shared design'], ['extended', 'Conceptual extension example'],
  ]);
  const details = el('div');
  const result = el('p', { class: 'sim-detail', role: 'status' });
  function render() {
    const extended = comparison.select.value === 'extended';
    details.replaceChildren(dataTable('Effective dimension roles', ['Dimension', 'Actual', 'Budget and Forecast'], [
      ['Entity / Scenario', 'NovaEntity / NovaScenario at Default', 'Same Default assignments'],
      ['Account', 'Common reporting accounts', extended ? 'Inherits common reporting accounts and adds planning detail' : 'NovaAccount, same reporting chart'],
      ['UD1 / UD2 / UD3', 'NovaDepartment / NovaProduct / NovaCostCenter', 'Same effective assignments'],
    ]));
    result.textContent = extended ? 'The teaching example adds detail beneath shared reporting. The canonical FinancePlan still uses shared assignments.'
      : 'FinancePlan keeps comparable reporting accounts and user defined assignments across its scenarios.';
  }
  comparison.select.addEventListener('change', render);
  render();
  return learningPanel('Shared design and an extension', 'Compare the shipped course design with a conceptual example of extending an inherited reporting chart.',
    [comparison.field, details, result, button('Reset comparison', { onClick: () => {
      comparison.select.value = 'shared'; render(); comparison.select.focus();
    } })], 'In the course, FinancePlan shares effective assignments. An extension example inherits the reporting structure and adds approved planning detail.');
}

export function workflowHierarchySimulation() {
  const profile = select('workflow-profile', 'Workflow profile', ['FinancePlan', 'WF_NovaUSA', 'WF_NovaIndia', 'WF_NovaEurope', 'WF_NovaCorporate']);
  const scenario = select('workflow-scenario', 'Workflow scenario', ['Budget', 'Forecast', 'Actual']);
  const period = select('workflow-period', 'Workflow period', ['2027M7', '2027M2']);
  const details = el('p', { class: 'sim-detail', role: 'status' });
  const nodes = el('ul', { class: 'dimension-tree' }, el('li', {}, el('strong', {}, 'FinancePlan · Cube Root'),
    el('ul', {}, ['WF_NovaUSA', 'WF_NovaIndia', 'WF_NovaEurope', 'WF_NovaCorporate'].map(name =>
      el('li', {}, button(name, { 'aria-pressed': 'false', onClick: () => { profile.select.value = name; render(); } }))))));
  const assigned = { WF_NovaUSA: 'NovaUSA', WF_NovaIndia: 'NovaIndia', WF_NovaEurope: 'NovaEurope' };
  function render() {
    const name = profile.select.value;
    const plan = scenario.select.value;
    const time = period.select.value;
    for (const control of nodes.querySelectorAll('button')) control.setAttribute('aria-pressed', String(control.textContent === name));
    let support;
    if (name === 'FinancePlan') support = 'Cube Root organising the regional Base Input profiles and the corporate Review profile.';
    else if (name === 'WF_NovaCorporate') support = plan === 'Budget'
      ? 'Review profile. The approved exercise uses Process, Certify. Confirm the WF_NovaUSA dependency and assigned reviewer for this unit.'
      : 'Review profile. The instructor verifies tasks and dependencies for this scenario.';
    else if (plan === 'Actual') support = 'Base Input for ' + assigned[name] + '. The seeded Actual channel uses Import.';
    else if (plan === 'Forecast' && time === '2027M2') support = 'Base Input for ' + assigned[name] + '. February is outside the Forecast input window.';
    else support = 'Base Input for ' + assigned[name] + '. Check its Forms child. The WF_NovaUSA Budget practice uses FP_NovaDrivers and FT_NovaDrivers.';
    details.textContent = [name, plan, time].join(' · ') + '. ' + support;
  }
  for (const control of [profile, scenario, period]) control.select.addEventListener('change', render);
  render();
  return learningPanel('Workflow hierarchy explorer', 'Select a tree node, scenario and period. Identify the profile that owns the next task.',
    [nodes, el('div', { class: 'two-col' }, profile.field, scenario.field, period.field), details,
      button('Reset hierarchy', { onClick: () => {
        for (const control of [profile, scenario, period]) control.select.selectedIndex = 0;
        render(); profile.select.focus();
      } })],
    'The course root is FinancePlan. The US Budget Forms path is under WF_NovaUSA. WF_NovaCorporate supplies the prepared review.');
}

export function submissionWorkflowSimulation() {
  const role = select('submission-role', 'Practice role', ['Planner', 'Reviewer']);
  const units = el('input', { type: 'number', min: 0, max: 10000000, step: 1, required: true, value: '1200' });
  const readout = el('p', { class: 'sim-detail', role: 'status', tabindex: '-1' });
  const actionReason = el('p', { class: 'small muted' });
  const reconciled = el('input', { type: 'checkbox' });
  const evidence = el('label', { class: 'check', hidden: true }, reconciled, 'I reconciled Units × 50.00 USD with the reviewed revenue.');
  const labels = ['Draft', 'Saved', 'Form complete', 'Forms workflow complete', 'Processed', 'Certified'];
  const actionRoles = ['Planner', 'Planner', 'Planner', 'Reviewer', 'Reviewer'];
  let stage = 0;
  let savedUnits = 1200;
  const actions = ['Save', 'Complete Form', 'Complete Workflow', 'Process', 'Certify'].map((label, index) =>
    button(label, { onClick: () => {
      if (index !== stage || role.select.value !== actionRoles[stage] || (stage === 4 && !reconciled.checked)) return;
      if (stage === 0) {
        if (!units.reportValidity()) return;
        savedUnits = units.valueAsNumber;
      }
      stage++;
      render();
      if (stage === labels.length - 1) readout.focus();
      else if (role.select.value !== actionRoles[stage]) role.select.focus();
      else if (stage === 4) reconciled.focus();
      else actions[stage].focus();
    } }));
  function render() {
    actions.forEach((control, index) => {
      control.disabled = index !== stage || role.select.value !== actionRoles[stage] || (index === 4 && !reconciled.checked);
    });
    evidence.hidden = stage !== 4 || role.select.value !== 'Reviewer';
    units.disabled = stage > 0 || role.select.value !== 'Planner';
    readout.textContent = labels[stage] + '. ' + (stage ? 'Saved Units ' + savedUnits.toLocaleString('en-US') + '. ' : 'Opening Units 1,200. ') +
      (stage >= 4 ? 'Reviewed revenue ' + usd(savedUnits * 50) + '.' : 'Opening report checkpoint 60,000.00 USD.');
    actionReason.textContent = stage === 5
      ? 'The rehearsal now blocks further edits. The instructor verifies actual lock behaviour and recovery in OneStream.'
      : stage === 4 && !reconciled.checked ? 'Next task is Certify. The reviewer verifies the processed result first.'
        : 'Next task: ' + actions[stage].textContent + ' · Required role: ' + actionRoles[stage] + '.';
  }
  role.select.addEventListener('change', render);
  reconciled.addEventListener('change', render);
  render();
  return learningPanel('Planning workflow rehearsal', 'Use the isolated NovaUSA July Budget example. Set Units to 1,250 at the fixed price of 50.00 USD. Change roles at handoff.',
    [el('div', { class: 'two-col' }, role.field, el('label', { class: 'field' }, 'Units', units)),
      readout, actionReason, evidence, el('div', { class: 'toolbar' }, actions),
      button('Reset workflow rehearsal', { onClick: () => {
        role.select.selectedIndex = 0; units.value = '1200'; reconciled.checked = false; stage = 0; savedUnits = 1200;
        render(); units.focus();
      } })],
    'The planner saves 1,250 units and completes the form and Forms workflow. The reviewer processes 62,500.00 USD and certifies after verifying the approved scope.');
}
