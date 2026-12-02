import { revenueSlices } from '../../content/revenue-fixture.js';
import { calculateVariance, forecastAmount, revenueComparison } from './forecast-calculations.js';
import { planJulyStatements, workingCapitalDefaults } from './planning-calculations.js';

export function dashboardMetrics(entity, selection) {
  const { currency, product } = revenueSlices[entity];
  const q1 = selection === 'Actual';
  const period = q1 ? [1, 3] : [7, 7];
  const comparison = q1 ? 'Actual' : 'Forecast';
  const budget = revenueComparison(entity, 'Budget', ...period);
  const compare = revenueComparison(entity, comparison, ...period);
  const revenue = revenueComparison(entity, selection, ...period);
  const statements = entity === 'NovaUSA' && selection === 'Budget' ? planJulyStatements(workingCapitalDefaults) : null;
  return {
    currency, product, period: q1 ? 'Q1 2027' : 'July 2027',
    revenue, costs: statements ? (statements.revenue - statements.ebit) / 100 : null,
    profit: statements ? statements.ebit / 100 : null,
    comparison, budget, compare, variance: calculateVariance(compare, budget),
  };
}

export function julyFxIllustration() {
  const rates = [['NovaUSA', 1, '1.00'], ['NovaIndia', 0.012, '0.012'], ['NovaEurope', 1.1, '1.10']];
  const rows = rates.map(([entity, rate, rateLabel]) => {
    const local = revenueComparison(entity, 'Budget', 7, 7);
    return { entity, currency: revenueSlices[entity].currency, local, rate, rateLabel, usdCents: Math.round(local * rate * 100) };
  });
  return { rows, totalCents: rows.reduce((total, row) => total + row.usdCents, 0) };
}

export function capstoneReview(price) {
  const [units] = revenueSlices.NovaUSA.budget;
  const dollars = forecastAmount(units, price);
  const statements = planJulyStatements(workingCapitalDefaults, Math.round(dollars * 100));
  const forecast = revenueComparison('NovaUSA', 'Forecast', 7, 7);
  return { statements, forecast, variance: calculateVariance(forecast, dollars) };
}
