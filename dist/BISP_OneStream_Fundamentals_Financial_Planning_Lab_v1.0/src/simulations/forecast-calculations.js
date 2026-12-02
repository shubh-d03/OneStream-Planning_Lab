import { revenueCell, revenueSlices } from '../../content/revenue-fixture.js';

export const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const forecastAmount = (units, price) => units * Math.round(price * 100) / 100;
const completeTotal = values => values.includes(null) ? null : values.reduce((sum, amount) => sum + Math.round(amount * 100), 0) / 100;

export function forecastTimeline(cutover, horizon, revisedJulyPrice) {
  const { product, forecast: [units, price] } = revenueSlices.NovaUSA;
  const periods = Array.from({ length: Math.max(12, cutover + horizon) }, (_, index) => {
    const year = 2027 + Math.floor(index / 12);
    const month = index % 12 + 1;
    const actual = index < cutover;
    const canonicalForecast = year === 2027 && month >= 4;
    const revised = month === 7 && year === 2027 && revisedJulyPrice !== price;
    return {
      label: monthNames[month - 1] + ' ' + year,
      actual,
      basis: actual ? 'Actual' : canonicalForecast && !revised ? 'Forecast' : 'Projection',
      amount: actual ? revenueCell('NovaUSA', product, 'Actual', year, month) : forecastAmount(units, revised ? revisedJulyPrice : price),
      forward: index >= cutover && index < cutover + horizon,
    };
  });
  const forward = periods.filter(row => row.forward);
  return { periods, forward, fixedYearTotal: completeTotal(periods.slice(0, 12).map(row => row.amount)), rollingTotal: completeTotal(forward.map(row => row.amount)) };
}

export function revenueComparison(entity, scenario, firstMonth, lastMonth) {
  const product = revenueSlices[entity].product;
  const amounts = Array.from({ length: lastMonth - firstMonth + 1 }, (_, index) => {
    const month = firstMonth + index;
    const source = scenario === 'Outlook' ? (month <= 3 ? 'Actual' : 'Forecast') : scenario;
    return revenueCell(entity, product, source, 2027, month);
  });
  return completeTotal(amounts);
}

export function calculateVariance(value, comparator, expense = false) {
  if (value === null || comparator === null) return { amount: null, percentage: null, impact: 'Unavailable' };
  const amount = (Math.round(value * 100) - Math.round(comparator * 100)) / 100;
  const percentage = comparator === 0 ? null : amount / Math.abs(comparator) * 100;
  const impact = amount === 0 ? 'On plan' : (expense ? amount < 0 : amount > 0) ? 'Favourable' : 'Unfavourable';
  return { amount, percentage, impact };
}

export const sourceEntities = {
  US01: { entity: 'NovaUSA', code: 'SKU-A' }, IN01: { entity: 'NovaIndia', code: 'SKU-B' }, EU01: { entity: 'NovaEurope', code: 'SKU-C' },
};
export const sourceAccounts = { UNIT: 'Units', PRICE: 'UnitPrice', REV: 'NetRevenue' };

export function actualsSample(entityCode, month) {
  const { entity, code } = sourceEntities[entityCode];
  const { currency, actual } = revenueSlices[entity];
  const [units, price] = actual[month - 1];
  return [
    ['UNIT', units], ['PRICE', price], ['REV', forecastAmount(units, price)],
  ].map(([account, amount]) => [entityCode, '2027-0' + month, code, 'SLS', 'CC-SLS', currency, account, amount]);
}

export function validateActuals(rows, { entityCode, period, entity, product }) {
  const source = sourceEntities[entityCode];
  const slice = revenueSlices[source.entity];
  const issues = [];
  const accepted = new Map();
  for (const [code, month, sku, dept, costCenter, currency, account, amount] of rows) {
    if (code !== entityCode || month !== period) {
      issues.push('Source entity or period differs from the selected Workflow POV.');
      continue;
    }
    if (sku !== source.code || entity !== source.entity || product !== slice.product || dept !== 'SLS' || costCenter !== 'CC-SLS' || !Object.hasOwn(sourceAccounts, account)) {
      issues.push('Missing or incorrect mapping for ' + [code, sku, account].join(' / ') + '.');
      continue;
    }
    if (currency !== slice.currency || !Number.isFinite(amount) || amount < 0 || (account === 'UNIT' && !Number.isInteger(amount))) {
      issues.push('Invalid currency or amount for ' + account + '.');
      continue;
    }
    if (accepted.has(account)) {
      issues.push('Duplicate source intersection for ' + account + '.');
      continue;
    }
    accepted.set(account, amount);
  }
  if (accepted.size !== 3) issues.push('The batch needs one Units, UnitPrice and NetRevenue row.');
  else if (forecastAmount(accepted.get('UNIT'), accepted.get('PRICE')) !== accepted.get('REV')) {
    issues.push('NetRevenue differs from Units × UnitPrice.');
  }
  return { issues: [...new Set(issues)], accepted };
}
