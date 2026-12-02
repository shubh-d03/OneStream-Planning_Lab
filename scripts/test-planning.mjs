import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { revenueCell, revenueSlices } from '../content/revenue-fixture.js';
import {
  assetDefaults, expenseDefaults, juneOpening, workforceDefaults, workingCapitalDefaults,
  planAsset, planExpenses, planJulyStatements, planRevenue, planWorkforce,
} from '../src/simulations/planning-calculations.js';

async function readDataset(name) {
  const csv = await readFile(new URL('../resources/' + name, import.meta.url), 'utf8');
  const [header, ...rows] = csv.trim().split(/\r?\n/).map(line => line.split(','));
  return rows.map(row => {
    assert.equal(row.length, header.length);
    return Object.fromEntries(header.map((column, index) => [column, row[index]]));
  });
}

const assumptions = await readDataset('nova-planning-assumptions.csv');
const expected = await readDataset('nova-planning-expected.csv');
const input = (scenario, driver) => {
  const matching = assumptions.filter(row => row.case === scenario && row.driver === driver);
  assert.equal(matching.length, 1, scenario + '/' + driver);
  return Number(matching[0].value);
};
const monthFor = (scenario, driver) => Number(assumptions.find(row => row.case === scenario && row.driver === driver).period.split('M')[1]);
const revenueInput = scenario => ({
  baseUnits: input(scenario, 'prior_month_units'), price: input(scenario, 'unit_price'), growth: input(scenario, 'volume_growth'),
});
const amounts = (scenario, period) => Object.fromEntries(expected.filter(row => row.case === scenario && row.period === period)
  .map(row => [row.measure, Math.round(Number(row.value) * (['USD', 'INR', 'EUR'].includes(row.unit) ? 100 : 1))]));

test('all three revenue plans match their July and annual teaching fixtures and earlier reports', () => {
  for (const [scenario, entity] of Object.entries({ 'revenue-usa': 'NovaUSA', 'revenue-india': 'NovaIndia', 'revenue-europe': 'NovaEurope' })) {
    const { product } = revenueSlices[entity];
    const result = planRevenue(revenueInput(scenario));
    assert.equal(result.monthly.length, 12);
    for (const [index, row] of result.monthly.entries()) {
      const { units, revenue } = amounts(scenario, '2027M7');
      assert.equal(row.units, units);
      assert.equal(row.revenue, revenue);
      assert.equal(row.revenue / 100, revenueCell(entity, product, 'Budget', 2027, index + 1));
    }
    assert.deepEqual({ units: result.annualUnits, revenue: result.annualRevenue }, amounts(scenario, 'FY2027'));
  }
  const base = revenueInput('revenue-usa');
  const probe = { ...base, growth: 24, price: input('revenue-probe', 'unit_price') };
  const probeJuly = planRevenue(probe).monthly[6];
  assert.equal(probeJuly.units, input('revenue-probe', 'units'));
  assert.equal(probeJuly.revenue, amounts('revenue-probe', '2027M7').revenue);
  const growth = input('revenue-challenge', 'volume_growth');
  assert.equal(planRevenue({ ...base, growth }).monthly[6].revenue, amounts('revenue-challenge', '2027M7').volume_only_revenue);
  const challenge = planRevenue({ ...base, growth, price: input('revenue-challenge', 'unit_price') });
  assert.equal(challenge.monthly[6].revenue, amounts('revenue-challenge', '2027M7').revenue);
  assert.equal(challenge.annualRevenue, amounts('revenue-challenge', 'FY2027').revenue);
  assert.equal(planRevenue({ baseUnits: 1, price: 12.34, growth: 50 }).monthly[0].revenue, 2468);
  assert.equal(planRevenue({ ...base, growth: -100 }).annualRevenue, 0);
});

test('fixed and variable expenses are independent and the 12-month projection sums', () => {
  const baseline = {
    priorCost: input('expenses', 'prior_fixed_cost'), inflation: input('expenses', 'fixed_cost_uplift'),
    units: input('expenses', 'units'), unitCost: input('expenses', 'unit_cost'),
  };
  assert.deepEqual(baseline, expenseDefaults);
  const base = planExpenses(baseline);
  assert.deepEqual({ fixed: base.fixed, variable: base.variable, two_line_total: base.monthlyTotal }, amounts('expenses', '2027M7'));
  assert.deepEqual({
    fixed_example: base.annualFixed, variable_example: base.annualVariable, two_line_total_example: base.annualTotal,
  }, amounts('expenses', 'FY2027'));
  const challenge = planExpenses({ ...baseline, inflation: input('expense-challenge', 'fixed_cost_uplift'), units: input('expense-challenge', 'units') });
  assert.deepEqual({ fixed: challenge.fixed, variable: challenge.variable, two_line_total: challenge.monthlyTotal }, amounts('expense-challenge', '2027M7'));
  assert.equal(challenge.annualTotal, amounts('expense-challenge', 'FY2027').two_line_total_example);
  const noUnits = planExpenses({ ...baseline, units: 0 });
  assert.equal(noUnits.fixed, base.fixed);
  assert.equal(noUnits.variable, 0);
  assert.equal(planExpenses({ priorCost: 0.01, inflation: 50, units: 0, unitCost: 0 }).fixed, 2);
});

test('workforce uses first-day changes, respects available staff and totals the correct cost months', () => {
  const baseline = {
    opening: input('workforce', 'opening_headcount'), hires: input('workforce', 'hires'), hireMonth: monthFor('workforce', 'hires'),
    exits: input('workforce', 'departures'), exitMonth: monthFor('workforce', 'departures'), salary: input('workforce', 'annual_salary'), benefits: input('workforce', 'benefit_rate'),
  };
  assert.deepEqual(baseline, workforceDefaults);
  const result = planWorkforce(baseline);
  result.monthly.forEach((row, index) => {
    assert.equal(row.opening, index ? result.monthly[index - 1].closing : baseline.opening);
    assert.equal(row.closing, row.opening + row.hired - row.departed);
    const expected = amounts('workforce', '2027M' + (7 + index));
    assert.equal(row.closing, expected.closing_headcount);
    assert.equal(row.personnelCost, expected.employer_cost);
  });
  const july = result.monthly[0];
  assert.equal(july.salaryCost, amounts('workforce', '2027M7').salary);
  assert.equal(july.benefitCost, amounts('workforce', '2027M7').benefits);
  assert.deepEqual({ salary: result.salaryCost, benefits: result.benefitCost, employer_cost: result.personnelCost, person_months: result.personMonths }, amounts('workforce', 'H2_2027'));
  const challenge = planWorkforce({ ...baseline, hireMonth: monthFor('workforce-challenge', 'hires') });
  assert.equal(challenge.monthly[1].personnelCost, amounts('workforce-challenge', '2027M8').employer_cost);
  assert.equal(challenge.personnelCost, amounts('workforce-challenge', 'H2_2027').employer_cost);
  assert.equal(challenge.endingHeadcount, amounts('workforce-challenge', '2027M12').closing_headcount);
  assert.throws(() => planWorkforce({ ...baseline, exitMonth: 7, exits: 11 }), /Departures exceed/);
  const empty = planWorkforce({ ...baseline, opening: 0, hires: 0, exits: 0 });
  assert.equal(empty.personnelCost, 0);
  const cents = planWorkforce({ opening: 1, hires: 0, hireMonth: 7, exits: 0, exitMonth: 7, salary: 12.18, benefits: 50 }).monthly[0];
  assert.deepEqual([cents.salaryCost, cents.benefitCost, cents.personnelCost], [102, 51, 153]);
});

test('depreciation starts in service, stops after its useful life and never exceeds cost', () => {
  const baseline = { cost: input('equipment', 'capex'), life: input('equipment', 'useful_life'), start: monthFor('equipment', 'capex') };
  assert.deepEqual(baseline, assetDefaults);
  assert.equal(input('equipment', 'residual_value'), 0);
  const result = planAsset(baseline);
  assert.equal(result.monthly[5].depreciation, amounts('equipment', '2027M6').depreciation);
  const july = result.monthly[6];
  assert.deepEqual({ depreciation: july.depreciation, gross_ppe: july.grossPpe, accumulated_depreciation: july.accumulatedDep, net_ppe: july.netPpe }, amounts('equipment', '2027M7'));
  assert.deepEqual({ additions: result.annualAdditions, depreciation: result.annualDepreciation }, amounts('equipment', 'FY2027'));
  assert.equal(result.ending.netPpe, amounts('equipment', '2027M12').net_ppe);
  const challenge = planAsset({ ...baseline, start: monthFor('equipment-challenge', 'capex') });
  assert.deepEqual({ additions: challenge.annualAdditions, depreciation: challenge.annualDepreciation }, amounts('equipment-challenge', 'FY2027'));
  assert.equal(challenge.ending.netPpe, amounts('equipment-challenge', '2027M12').net_ppe);
  for (const cost of [0, 0.01, 0.05, 100.01, 12000]) {
    const schedule = planAsset({ start: 2, cost, life: 3 });
    assert.equal(schedule.monthly[0].depreciation, 0);
    assert.equal(schedule.monthly[4].depreciation, 0);
    assert.equal(schedule.annualDepreciation, Math.round(cost * 100));
    assert.equal(schedule.monthly[3].netPpe, 0);
    assert(schedule.monthly.every(row => row.netPpe >= 0));
  }
});

test('complete July statements match the independent worked answers and a direct cash calculation', () => {
  const baseline = { arDays: input('working-capital', 'ar_days'), apDays: input('working-capital', 'ap_days'), inventory: input('working-capital', 'ending_inventory') };
  assert.deepEqual(baseline, workingCapitalDefaults);
  assert.equal(input('working-capital', 'days_in_month'), 30);
  const openingKeys = ['Cash', 'AR', 'Inventory', 'GrossPPE', 'AccumDep', 'AP', 'Equity'];
  assert.deepEqual(Object.values(juneOpening), openingKeys.map(key => input('opening-balances', key) * 100));
  const r = planJulyStatements(baseline);
  assert.deepEqual({
    net_revenue: r.revenue, cogs: r.cogs, gross_profit: r.grossProfit, dept_opex: r.deptOpex,
    salary: r.salaryCost, benefits: r.benefitCost, depreciation: r.depreciation, ebit: r.ebit,
    ar: r.ar, inventory: r.inventory, ap: r.ap, ar_cash_impact: -r.arChange, inventory_cash_impact: 0 - r.inventoryChange,
    ap_cash_impact: r.apChange, cfo: r.cfo, cfi: r.cfi, cash_movement: r.cashChange, closing_cash: r.cash,
    gross_ppe: r.grossPpe, accumulated_depreciation: r.accumulatedDep, net_ppe: r.netPpe, equity: r.equity,
    total_assets: r.assets, liabilities_and_equity: r.liabilitiesEquity, balance_check: r.balanceCheck,
  }, amounts('july-statements', '2027M7'));
  const challenge = planJulyStatements({ ...baseline, arDays: input('collection-challenge', 'ar_days') });
  assert.deepEqual({ ar: challenge.ar, cfo: challenge.cfo, closing_cash: challenge.cash, total_assets: challenge.assets, balance_check: challenge.balanceCheck },
    amounts('collection-challenge', '2027M7'));
  for (const arDays of [0, 13, 15, 18, 30]) {
    for (const apDays of [0, 7, 15, 29, 30]) {
      for (const inventory of [0, 15000, 16321.45, 30000]) {
        const r = planJulyStatements({ arDays, apDays, inventory });
        const collections = 6000000 + 2500000 - r.ar;
        const supplierPayments = 2400000 + r.inventory - 1500000 + 1000000 - r.ap;
        const cash = 10000000 + collections - supplierPayments - 600000 - 4800000 - 1200000;
        assert.equal(r.cash, cash);
        assert.equal(r.assets, cash + r.ar + r.inventory + 1180000);
        assert.equal(r.liabilitiesEquity, r.ap + 11180000);
        assert.equal(r.balanceCheck, 0);
      }
    }
  }
});
