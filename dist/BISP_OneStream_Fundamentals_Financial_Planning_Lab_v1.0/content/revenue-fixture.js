// Canonical revenue slices in TRAINING_MODEL.md. Pairs are units and unit price.
export const revenueSlices = {
  NovaUSA: { product: 'ProductA', currency: 'USD', baseline: [1000, 50], actual: [[1050, 50], [1100, 50], [1150, 50]], budget: [1200, 50], forecast: [1200, 52] },
  NovaIndia: { product: 'ProductB', currency: 'INR', baseline: [400, 4000], actual: [[410, 4000], [420, 4000], [430, 4000]], budget: [450, 4100], forecast: [460, 4200] },
  NovaEurope: { product: 'ProductC', currency: 'EUR', baseline: [300, 45], actual: [[305, 45], [310, 45], [315, 45]], budget: [330, 46], forecast: [340, 47] },
};

export function revenueCell(entity, product, scenario, year, month, account = 'NetRevenue') {
  const slice = revenueSlices[entity];
  if (slice?.product !== product || !Number.isInteger(month) || month < 1 || month > 12) return null;
  let drivers;
  if (year === 2026 && scenario === 'Actual') drivers = slice.baseline;
  if (year === 2027) {
    if (scenario === 'Actual') drivers = slice.actual[month - 1];
    if (scenario === 'Budget') drivers = slice.budget;
    if (scenario === 'Forecast' && month >= 4) drivers = slice.forecast;
  }
  if (!drivers) return null;
  const [units, price] = drivers;
  return { Units: units, UnitPrice: price, NetRevenue: units * price }[account] ?? null;
}
