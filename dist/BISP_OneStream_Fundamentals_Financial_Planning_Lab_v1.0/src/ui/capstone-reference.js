import { revenueCell } from '../../content/revenue-fixture.js';
import { capstoneReview, julyFxIllustration } from '../simulations/review-calculations.js';
import { forecastTimeline, revenueComparison } from '../simulations/forecast-calculations.js';
import { accordion, dataTable, troubleshooting } from './components.js';
import { el } from './dom.js';

const format = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money = value => format.format(value);

export function capstoneReference() {
  const opening = capstoneReview(50);
  const probe = capstoneReview(51);
  const forecast = forecastTimeline(3, 12, 52);
  const revisedForecast = forecastTimeline(3, 12, 53);
  const { totalCents } = julyFxIllustration();
  const statementRows = [
    ['NetRevenue', 'revenue'], ['COGS', 'cogs'], ['DeptOpex', 'deptOpex'], ['SalaryCost', 'salaryCost'],
    ['BenefitCost', 'benefitCost'], ['Depreciation', 'depreciation'], ['EBIT', 'ebit'],
    ['Accounts receivable', 'ar'], ['Inventory', 'inventory'], ['Accounts payable', 'ap'],
    ['Operating cash flow', 'cfo'], ['Investing cash flow', 'cfi'], ['Cash change', 'cashChange'],
    ['Closing cash', 'cash'], ['Net PP&E', 'netPpe'], ['Equity', 'equity'], ['Total assets', 'assets'],
    ['Liabilities plus equity', 'liabilitiesEquity'], ['Balance check', 'balanceCheck'],
  ].map(([label, id]) => [label, money(opening.statements[id] / 100), money(probe.statements[id] / 100)]);
  const comparisons = [
    ['Q1 Actual / Budget', revenueComparison('NovaUSA', 'Actual', 1, 3), revenueComparison('NovaUSA', 'Budget', 1, 3)],
    ['July Forecast / opening Budget', opening.forecast, opening.statements.revenue / 100],
    ['July Forecast / revised Budget', probe.forecast, probe.statements.revenue / 100],
  ].map(([label, first, base]) => [label, money(first), money(base), money(first - base), money((first - base) / Math.abs(base) * 100) + '%']);
  return accordion('Reveal reference solution',
    el('p', {}, 'Compare the solution after attempting the work. Use the expected scope and independent control totals to review your evidence.'),
    el('h3', {}, 'Expected configuration'),
    dataTable('NovaPlanning configuration and controlled scope', ['Area', 'Expected'], [
      ['Cube and time', 'FinancePlan, monthly 2027, Local, Periodic.'],
      ['Budget write', 'NovaUSA / NovaGroup / Budget / July 2027 / Forms / Sales / ProductA / CCSales. Only UnitPrice changes from 50.00 to 51.00 USD.'],
      ['Actual load', 'Separate NovaUSA / Actual / January 2027 / Import inspection. DS_NovaActuals, TR_NovaActuals and the clean three-row batch.'],
      ['Forecast revision', 'Separate July Forecast evidence from Day 21. One temporary 53.00 price, then restore 52.00.'],
      ['Prepared reports', 'CV_NovaStatements, CV_NovaVariance, DB_NovaPlanning, and QV_NovaBudget if the Add-In is available.'],
    ]),
    el('h3', {}, 'Calculation logic'),
    el('ol', {},
      el('li', {}, 'Revenue is 1,200 × selling price. COGS is 1,200 × 20.00. Deduct COGS, DeptOpex, personnel cost and depreciation from revenue for EBIT.'),
      el('li', {}, 'Personnel cost is 10 × 48,000 ÷ 12 plus 20% benefits. Equipment depreciation starts in July at 12,000 ÷ 60, with zero residual.'),
      el('li', {}, 'AR uses revenue × 15 ÷ 30. AP uses COGS × 15 ÷ 30. Inventory stays at 15,000. Add back depreciation and adjust for working-capital movements in CFO. CFI is −12,000.'),
      el('li', {}, 'Closing cash equals 100,000 plus CFO and CFI. Equity changes by EBIT under the stated zero assumptions. Compare cash + AR + inventory + net PP&E with AP + equity.')),
    dataTable('CV_NovaStatements · July Budget · local USD', ['Measure', 'At 50.00', 'At 51.00'], statementRows),
    dataTable('CV_NovaVariance · NovaUSA ProductA · local USD', ['Matched scope', 'Comparison', 'Comparator', 'Difference', 'Variance %'], comparisons),
    el('h3', {}, 'Other reconciliation controls'),
    el('ul', {},
      el('li', {}, 'Approved January Actual reads 1,050 Units, 50.00 USD UnitPrice and ' +
        money(revenueCell('NovaUSA', 'ProductA', 'Actual', 2027, 1)) + ' USD NetRevenue. Retain all three row checks.'),
      el('li', {}, 'March close latest estimate ' + money(forecast.fixedYearTotal) + ' USD. The Day 21 July Forecast revision gives ' +
        money(revisedForecast.fixedYearTotal) + ' USD before recovery. The April–March rolling example is ' + money(forecast.rollingTotal) + ' USD.'),
      el('li', {}, 'Dashboard example July Budget translated revenue is ' + money(totalCents / 100) + ' USD across the three entities using the fixed training rates.')),
    el('h3', {}, 'Common errors and recovery'),
    troubleshooting([
      ['The January report is blank', 'Read January Actual Import. Raw Forecast starts in April. Check the resolved entity, product and report Origin.'],
      ['The January file fails validation', 'Compare with the clean SKU-A batch. Check the three unique mapped rows and the approved period and replacement scope before loading.'],
      ['Reported revenue is stale after saving the price', 'Verify the saved value at Forms. Check the authorised calculation scope and fresh report at the approved output Origin.'],
      ['Liquidity improves by the full revenue increase', 'At 15 collection days, half the price uplift remains in AR. Recheck the cash bridge and the two sides of the balance sheet.'],
    ]),
    el('h3', {}, 'Instructor validation checklist'),
    el('ul', {},
      el('li', {}, 'Confirm trained roles, versions, active workflow and the authorised source and write scopes.'),
      el('li', {}, 'Verify the live or observed stage, load and independent readback evidence. Identify any browser-only controls.'),
      el('li', {}, 'Compare the before-and-after statements, variance denominator and recovery figures.'),
      el('li', {}, 'Confirm the original 50.00 Budget price and 52.00 Forecast price and check both restored outputs before scoring.')));
}
