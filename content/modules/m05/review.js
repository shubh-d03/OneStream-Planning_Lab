export const moduleFiveReview = {
  id: 'm05-completion',
  outcome: 'Prepare a forecast, reconcile imported data and explain a guarded financial comparison.',
  items: [
    { id: 'forecast', label: 'I reconciled the fixed-year forecast and distinguished the rolling window.' },
    { id: 'copy', label: 'I identified the full copy scope, overwrite risk, monitoring and restore evidence.' },
    { id: 'mapping', label: 'I matched source rows to target cells and reconciled the approved January batch.' },
    { id: 'rule', label: 'I traced the stored and dynamic results to their drivers and verified the readback.' },
    { id: 'variance', label: 'I checked report scope and the sign, missing data, zero denominator and handoff cases.' },
  ],
  cases: [
    ['What moves when a third Actual month closes?', 'The fixed year still ends in December. The twelve-month forward window shifts one month and ends in March 2028.'],
    ['Why can the April copy affect an extra Forms cell?', 'The native Copy Data settings describe the eligible population. Only the verified disposable scope constrains this exercise to two cells.'],
    ['What should you inspect before Load Cube?', 'Source codes, mapped intersections, the month, currency, row count and the independent Units × UnitPrice control.'],
    ['Why can an expense increase be unfavourable while a revenue increase is favourable?', 'The report uses positive magnitudes for both. More cost reduces profit. More revenue raises it, all else equal.'],
  ],
  resources: [
    { title: 'Nova Q1 Actuals source extract', description: 'Nine canonical entity/month rows with units, selling prices and revenue by local currency.', file: './resources/nova-actuals-q1.csv', action: 'Download Q1 source extract' },
    { title: 'Clean January Actuals batch', description: 'The controlled three-row file for the verified NovaUSA delimited Import exercise.', file: './resources/nova-actuals-usa-jan.csv', action: 'Download clean January batch' },
    { title: 'January diagnostic staging batch', description: 'The deliberate SKU-X mapping case for staging practice.', file: './resources/nova-actuals-usa-jan-diagnostic.csv', action: 'Download diagnostic batch' },
    { title: 'Forecast and integration recovery checkpoint', description: 'Verify the canonical totals, scoped copy, load and calculation before the Module 6 handoff.', file: './resources/forecast-integration-checkpoint.txt', action: 'Download recovery checkpoint' },
  ],
};
