import { revenueSlices } from '../../content/revenue-fixture.js';

export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const expenseDefaults = { priorCost: 5000, inflation: 20, units: revenueSlices.NovaUSA.budget[0], unitCost: 20 };
export const workforceDefaults = { opening: 10, hires: 2, hireMonth: 8, exits: 1, exitMonth: 10, salary: 48000, benefits: 20 };
export const assetDefaults = { cost: 12000, life: 60, start: 7 };
export const workingCapitalDefaults = { arDays: 15, apDays: 15, inventory: 15000 };
export const juneOpening = { cash: 10000000, ar: 2500000, inventory: 1500000, grossPpe: 0, accumulatedDep: 0, ap: 1000000, equity: 13000000 };

// Calculations return money in integer cents. Percentage inputs use percentage points.
const cents = amount => Math.round(amount * 100);
const roundRatio = (numerator, divisor) => Math.floor(numerator / divisor + 0.5);
const sum = (rows, key) => rows.reduce((total, row) => total + row[key], 0);

export function planRevenue({ baseUnits, price, growth }) {
  const units = roundRatio(baseUnits * (10000 + cents(growth)), 10000);
  const unitPrice = cents(price);
  const revenue = units * unitPrice;
  const monthly = months.map(month => ({ month, units, unitPrice, revenue }));
  return { monthly, annualUnits: sum(monthly, 'units'), annualRevenue: sum(monthly, 'revenue') };
}

export function planExpenses({ priorCost, inflation, units, unitCost }) {
  const fixed = roundRatio(cents(priorCost) * (10000 + cents(inflation)), 10000);
  const variable = units * cents(unitCost);
  const monthlyTotal = fixed + variable;
  return { fixed, variable, monthlyTotal, annualFixed: 12 * fixed, annualVariable: 12 * variable, annualTotal: 12 * monthlyTotal };
}

export function planWorkforce({ opening, hires, hireMonth, exits, exitMonth, salary, benefits }) {
  const monthly = [];
  for (let month = 7; month <= 12; month += 1) {
    const hired = month === hireMonth ? hires : 0;
    const departed = month === exitMonth ? exits : 0;
    if (departed > opening) throw new RangeError('Departures exceed the opening headcount for ' + months[month - 1] + '.');
    const closing = opening - departed + hired;
    const salaryCost = roundRatio(closing * cents(salary), 12);
    const benefitCost = roundRatio(salaryCost * cents(benefits), 10000);
    monthly.push({
      month: months[month - 1], opening, hired, departed, closing,
      salaryCost, benefitCost, personnelCost: salaryCost + benefitCost,
    });
    opening = closing;
  }
  return {
    monthly, endingHeadcount: opening, personMonths: sum(monthly, 'closing'),
    salaryCost: sum(monthly, 'salaryCost'), benefitCost: sum(monthly, 'benefitCost'), personnelCost: sum(monthly, 'personnelCost'),
  };
}

export function planAsset({ cost, life, start }) {
  const investment = cents(cost);
  const perMonth = Math.floor(investment / life);
  const extraCents = investment % life;
  let grossPpe = 0;
  let accumulatedDep = 0;
  const monthly = months.map((month, index) => {
    const age = index + 1 - start;
    const additions = age === 0 ? investment : 0;
    const depreciation = age >= 0 && age < life ? perMonth + Number(age < extraCents) : 0;
    grossPpe += additions;
    accumulatedDep += depreciation;
    return { month, additions, depreciation, grossPpe, accumulatedDep, netPpe: grossPpe - accumulatedDep };
  });
  return { monthly, annualAdditions: sum(monthly, 'additions'), annualDepreciation: sum(monthly, 'depreciation'), ending: monthly.at(-1) };
}

const { baseline: [baseUnits], budget: [budgetUnits, price] } = revenueSlices.NovaUSA;
const julyRevenue = planRevenue({ baseUnits, price, growth: (budgetUnits - baseUnits) / baseUnits * 100 }).monthly[6].revenue;
const julyExpense = planExpenses(expenseDefaults);
const julyWorkforce = planWorkforce(workforceDefaults).monthly[0];
const julyAsset = planAsset(assetDefaults).monthly[6];

export function planJulyStatements({ arDays, apDays, inventory }, revenue = julyRevenue) {
  const opening = juneOpening;
  const { fixed: deptOpex, variable: cogs } = julyExpense;
  const { salaryCost, benefitCost, personnelCost } = julyWorkforce;
  const { additions: capex, depreciation } = julyAsset;
  const grossProfit = revenue - cogs;
  const ebit = grossProfit - deptOpex - personnelCost - depreciation;
  const ar = roundRatio(revenue * arDays, 30);
  const ap = roundRatio(cogs * apDays, 30);
  const endingInventory = cents(inventory);
  const arChange = ar - opening.ar;
  const inventoryChange = endingInventory - opening.inventory;
  const apChange = ap - opening.ap;
  const cfo = ebit + depreciation - arChange - inventoryChange + apChange;
  const cfi = -capex;
  const cashChange = cfo + cfi;
  const cash = opening.cash + cashChange;
  const grossPpe = opening.grossPpe + capex;
  const accumulatedDep = opening.accumulatedDep + depreciation;
  const netPpe = grossPpe - accumulatedDep;
  const equity = opening.equity + ebit;
  const assets = cash + ar + endingInventory + netPpe;
  const liabilitiesEquity = ap + equity;
  return {
    revenue, cogs, grossProfit, deptOpex, salaryCost, benefitCost, personnelCost, depreciation, ebit,
    ar, ap, inventory: endingInventory, arChange, apChange, inventoryChange,
    cfo, cfi, cashChange, cash, grossPpe, accumulatedDep, netPpe, capex, equity,
    assets, liabilitiesEquity, balanceCheck: assets - liabilitiesEquity,
  };
}
