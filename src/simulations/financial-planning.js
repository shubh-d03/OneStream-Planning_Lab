import { revenueSlices } from '../../content/revenue-fixture.js';
import { accordion, dataTable, selectField } from '../ui/components.js';
import { button, el } from '../ui/dom.js';
import {
  months, expenseDefaults, workforceDefaults, assetDefaults, workingCapitalDefaults, juneOpening,
  planRevenue, planExpenses, planWorkforce, planAsset, planJulyStatements,
} from './planning-calculations.js';

const whole = new Intl.NumberFormat('en-US');
const decimal = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const number = value => whole.format(value);
const money = cents => decimal.format(cents === 0 ? 0 : cents / 100);
const table = (caption, columns, rows, style = '') =>
  el('div', { class: 'financial-plan-table ' + style }, dataTable(caption, columns, rows));

function numeric(name, label, initial, { min = 0, max, step = 1 }) {
  const input = el('input', { id: 'plan-' + name, class: 'input', type: 'number', min, max, step, required: true, value: initial });
  return { name, label, input, initial, field: el('label', { class: 'field', for: input.id }, label, input) };
}

function period(name, label, initial, first = 1) {
  const { select: input, field } = selectField('plan-' + name, label, months.slice(first - 1).map((month, i) => [i + first, month]));
  input.value = String(initial);
  return { name, label, input, initial, field };
}

function calculator({ title, intro, fields, calculate, print, selector, reset }) {
  const form = el('div', { class: 'two-col' }, selector?.field, fields.map(field => field.field));
  const status = el('p', { class: 'sim-detail', role: 'status' });
  const results = el('div', { class: 'stack' });
  function render() {
    const invalid = fields.filter(({ input }) => !input.validity.valid);
    for (const { input } of fields) {
      if (input.validity.valid) input.removeAttribute('aria-invalid');
      else input.setAttribute('aria-invalid', 'true');
    }
    if (invalid.length) {
      results.replaceChildren();
      status.textContent = 'Check the value and precision for ' + invalid.map(field => field.label).join(', ') + '.';
      return;
    }
    const values = Object.fromEntries(fields.map(({ name, input }) => [name, Number(input.value)]));
    try {
      const [summary, detail] = calculate(values);
      status.textContent = summary;
      const disclosures = [...results.querySelectorAll('details')].map(node => node.open);
      results.replaceChildren(...detail);
      results.querySelectorAll('details').forEach((node, index) => { node.open = Boolean(disclosures[index]); });
    } catch (error) {
      if (!(error instanceof RangeError)) throw error;
      results.replaceChildren();
      status.textContent = error.message;
    }
  }
  form.addEventListener('input', render);
  render();
  const focusTarget = selector?.select ?? fields[0].input;
  return el('section', { class: 'card stack' },
    el('p', { class: 'section-label explore' }, 'Conceptual simulation'),
    el('h3', {}, title), el('p', {}, intro),
    el('div', { class: 'stack no-print' }, form, status, results,
      button('Reset assumptions', { onClick: () => {
        for (const field of fields) field.input.value = String(field.initial);
        reset?.();
        render();
        focusTarget.focus();
      } })),
    el('p', { class: 'print-only' }, print));
}

export function revenuePlanSimulation() {
  const entity = selectField('plan-entity', 'Entity and seeded product',
    Object.entries(revenueSlices).map(([name, slice]) => [name, name + ' / ' + slice.product + ' (' + slice.currency + ')']));
  const fields = [
    numeric('baseUnits', 'Prior-year units per month', 1000, { max: 1000000 }),
    numeric('price', 'Planned selling price per unit (local)', 50, { max: 100000, step: 0.01 }),
    numeric('growth', 'Volume growth (%)', 20, { min: -100, max: 100, step: 0.01 }),
  ];
  function applyEntity() {
    const { baseline, budget } = revenueSlices[entity.select.value];
    const [baseUnits] = baseline;
    const [units, price] = budget;
    fields[0].input.value = String(baseUnits);
    fields[1].input.value = String(price);
    fields[2].input.value = ((units - baseUnits) / baseUnits * 100).toFixed(2);
  }
  entity.select.addEventListener('input', applyEntity);
  return calculator({
    title: 'Monthly revenue plan',
    intro: 'Select a Nova entity to load its seeded product. Change the baseline volume, growth or selling price. Growth applies once to each month’s prior-year units. Whole units are rounded to the nearest unit.',
    fields, selector: entity, reset: () => { entity.select.selectedIndex = 0; },
    calculate: values => {
      const { currency, product } = revenueSlices[entity.select.value];
      const { monthly, annualUnits, annualRevenue } = planRevenue(values);
      const rows = monthly.map(row => [row.month, number(row.units), money(row.unitPrice), money(row.revenue)]);
      return [
        product + ' · July revenue ' + money(monthly[6].revenue) + ' ' + currency + '. Annual revenue ' + money(annualRevenue) + ' ' + currency + '.',
        [table('2027 budget model · local ' + currency, ['Month', 'Units', 'Price', 'Revenue'], [
          ...rows, ['Annual total', number(annualUnits), '—', money(annualRevenue)],
        ], 'financial-plan-total')],
      ];
    },
    print: 'NovaUSA ProductA: 1,000 prior-year units × 1.20 = 1,200 per month. At 50.00 USD, July is 60,000.00 USD and 12 months total 720,000.00 USD.',
  });
}

export function expensePlanSimulation() {
  const fields = [
    numeric('priorCost', 'Prior-year fixed cost (USD/month)', expenseDefaults.priorCost, { max: 1000000, step: 0.01 }),
    numeric('inflation', 'One-time fixed cost increase (%)', expenseDefaults.inflation, { min: -100, max: 100, step: 0.01 }),
    numeric('units', 'ProductA units per month', expenseDefaults.units, { max: 1000000 }),
    numeric('unitCost', 'Unit cost (USD)', expenseDefaults.unitCost, { max: 100000, step: 0.01 }),
  ];
  return calculator({
    title: 'Compare fixed and variable expenses',
    intro: 'Fixed DeptOpex changes with the planning uplift. Variable COGS changes with volume and unit cost. The annual column repeats these two assumptions for 12 months as a teaching example.',
    fields,
    calculate: values => {
      const result = planExpenses(values);
      return [
        'These two lines total ' + money(result.monthlyTotal) + ' USD for one month.',
        [table('NovaUSA Operations · positive costs in USD', ['Cost', 'Monthly', 'Annual example'], [
          ['Fixed DeptOpex', money(result.fixed), money(result.annualFixed)],
          ['Variable COGS', money(result.variable), money(result.annualVariable)],
          ['Two-line total', money(result.monthlyTotal), money(result.annualTotal)],
        ], 'financial-plan-total')],
      ];
    },
    print: '5,000.00 × 1.20 = 6,000.00 USD DeptOpex. 1,200 × 20.00 = 24,000.00 USD COGS. Together they total 30,000.00 USD for July.',
  });
}

export function workforcePlanSimulation() {
  const fields = [
    numeric('opening', 'July opening headcount', workforceDefaults.opening, { max: 10000 }),
    numeric('salary', 'Annual salary per employee (USD)', workforceDefaults.salary, { max: 1000000, step: 0.01 }),
    numeric('hires', 'Employees hired', workforceDefaults.hires, { max: 10000 }),
    period('hireMonth', 'Hiring month', workforceDefaults.hireMonth, 7),
    numeric('exits', 'Employees departing', workforceDefaults.exits, { max: 10000 }),
    period('exitMonth', 'Departure month', workforceDefaults.exitMonth, 7),
    numeric('benefits', 'Employer benefit rate (%)', workforceDefaults.benefits, { max: 100, step: 0.01 }),
  ];
  return calculator({
    title: 'Workforce and employer costs',
    intro: 'Apply hires and departures on the first day of their selected months. Departures come from opening headcount. Employees remaining after both changes receive a full month of pay.',
    fields,
    calculate: values => {
      const result = planWorkforce(values);
      const movements = result.monthly.map(row => [row.month, number(row.opening), number(row.hired), number(row.departed), number(row.closing)]);
      const costs = result.monthly.map(row => [row.month, money(row.salaryCost), money(row.benefitCost), money(row.personnelCost)]);
      return [
        'July–December employer cost ' + money(result.personnelCost) + ' USD. December closing headcount ' + number(result.endingHeadcount) + '.',
        [
          table('July–December headcount movement', ['Month', 'Open', 'Hired', 'Left', 'Close'], movements),
          table('July–December employer cost · USD', ['Month', 'Salary', 'Benefits', 'Total'],
            [...costs, ['Six-month total', money(result.salaryCost), money(result.benefitCost), money(result.personnelCost)]], 'financial-plan-total'),
        ],
      ];
    },
    print: 'July: 10 × 48,000.00 ÷ 12 = 40,000.00 USD salary. At 20% benefits, total 48,000.00 USD. Two August hires and one October departure result in 11 December employees and 321,600.00 USD of July–December cost.',
  });
}

export function assetPlanSimulation() {
  return calculator({
    title: 'Equipment and depreciation schedule',
    intro: 'A single asset starts depreciating in its purchase and in-service month. Straight-line depreciation spreads its cost over its useful life. The example assumes zero residual value and no disposals.',
    fields: [
      period('start', 'Purchase and in-service month', assetDefaults.start),
      numeric('cost', 'Equipment cost (USD)', assetDefaults.cost, { max: 10000000, step: 0.01 }),
      numeric('life', 'Useful life (months)', assetDefaults.life, { min: 1, max: 120 }),
    ],
    calculate: values => {
      const result = planAsset(values);
      const rows = result.monthly.map(row => [row.month, money(row.additions), money(row.depreciation), money(row.netPpe)]);
      const balances = result.monthly.map(row => [row.month, money(row.grossPpe), money(row.accumulatedDep)]);
      return [
        '2027 additions ' + money(result.annualAdditions) + ' USD. Depreciation ' + money(result.annualDepreciation) + ' USD. December net PP&E ' + money(result.ending.netPpe) + ' USD.',
        [
          table('One equipment acquisition · 2027 · USD', ['Month', 'Additions', 'Depreciation', 'Net PP&E'], [
            ...rows, ['Total / ending', money(result.annualAdditions), money(result.annualDepreciation), money(result.ending.netPpe)],
          ], 'financial-plan-total asset-plan-summary'),
          accordion('Gross and accumulated balances',
            table('Equipment closing balances · USD', ['Month', 'Gross PP&E', 'Accumulated depreciation'], balances)),
        ],
      ];
    },
    print: '12,000.00 USD bought and put into service in July, 60 months, zero residual. July depreciation 200.00 USD. Six months gives 1,200.00 USD depreciation and December net PP&E of 10,800.00 USD.',
  });
}

export function workingCapitalSimulation() {
  return calculator({
    title: 'July working capital and cash',
    intro: 'Change collection days, supplier payment days or closing inventory. The July inputs from Days 16–19 stay fixed. Open the statement details to trace the result to its opening balances.',
    fields: [
      numeric('arDays', 'Customer collection days (0–30)', workingCapitalDefaults.arDays, { max: 30 }),
      numeric('apDays', 'Supplier payment days (0–30)', workingCapitalDefaults.apDays, { max: 30 }),
      numeric('inventory', 'Closing inventory (0–30,000 USD)', workingCapitalDefaults.inventory, { max: 30000, step: 0.01 }),
    ],
    calculate: values => {
      const r = planJulyStatements(values);
      const amount = (label, cents) => [label, money(cents)];
      const balance = (label, first, last) => [label, money(first), money(last)];
      const openingNetPpe = juneOpening.grossPpe - juneOpening.accumulatedDep;
      const openingAssets = juneOpening.cash + juneOpening.ar + juneOpening.inventory + openingNetPpe;
      return [
        'Ending cash ' + money(r.cash) + ' USD. Balance check ' + money(r.balanceCheck) + ' USD.',
        [
          table('Working capital · July Budget · USD', ['Balance', 'June close', 'July close'], [
            balance('Receivables', juneOpening.ar, r.ar), balance('Inventory', juneOpening.inventory, r.inventory),
            balance('Payables', juneOpening.ap, r.ap),
          ]),
          accordion('Income statement and cash flow',
            table('July income statement · USD', ['Measure', 'Amount'], [
              amount('Net revenue', r.revenue), amount('COGS', r.cogs), amount('Gross profit', r.grossProfit),
              amount('Departmental expense', r.deptOpex), amount('Salary', r.salaryCost),
              amount('Benefits', r.benefitCost), amount('Depreciation', r.depreciation), amount('Operating profit (EBIT)', r.ebit),
            ]),
            table('July cash flow · signed USD', ['Movement', 'Cash impact'], [
              amount('Operating profit (EBIT)', r.ebit), amount('Depreciation add-back', r.depreciation),
              amount('Less change in receivables', -r.arChange), amount('Less change in inventory', -r.inventoryChange),
              amount('Add change in payables', r.apChange), amount('Operating cash flow', r.cfo),
              amount('Investing cash flow', r.cfi), amount('Financing cash flow', 0), amount('Cash movement', r.cashChange),
            ], 'financial-plan-total')),
          accordion('Complete training balance sheet',
            table('July balance sheet · USD', ['Balance', 'June close', 'July close'], [
              balance('Cash', juneOpening.cash, r.cash), balance('Receivables', juneOpening.ar, r.ar),
              balance('Inventory', juneOpening.inventory, r.inventory), balance('Gross PP&E', juneOpening.grossPpe, r.grossPpe),
              balance('Accumulated depreciation (deduct)', juneOpening.accumulatedDep, r.accumulatedDep),
              balance('Net PP&E', openingNetPpe, r.netPpe), balance('Total assets', openingAssets, r.assets),
              balance('Payables', juneOpening.ap, r.ap), balance('Equity', juneOpening.equity, r.equity),
              balance('Total liabilities and equity', juneOpening.ap + juneOpening.equity, r.liabilitiesEquity),
              balance('Balance check', openingAssets - juneOpening.ap - juneOpening.equity, r.balanceCheck),
            ], 'financial-plan-total')),
        ],
      ];
    },
    print: 'July baseline: AR 30,000.00 USD, inventory 15,000.00 USD and AP 12,000.00 USD. CFO −21,000.00 USD and CFI −12,000.00 USD. Cash ends at 67,000.00 USD. Assets and liabilities plus equity each equal 123,800.00 USD.',
  });
}
