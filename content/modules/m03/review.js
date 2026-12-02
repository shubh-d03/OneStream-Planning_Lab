export const moduleThreeReview = {
  id: 'm03-completion',
  outcome: 'Build and validate read-only Cube Views, planning input forms and a scoped dynamic report.',
  items: [
    { id: 'filters', label: 'I could trace a Q1 cell and checked three member-filter patterns.' },
    { id: 'reports', label: 'I reconciled 165,000.00 USD Q1 revenue and 54,000.00 USD July expenses and identified their currency and scope.' },
    { id: 'eligibility', label: 'I checked the revenue and expense form bindings and explained which cells the approved planner could edit.' },
    { id: 'allocation', label: 'I reconciled the annual test target to twelve months and recorded how exact opening states are recovered.' },
    { id: 'parameters', label: 'I verified the three local-currency readbacks or rehearsed them and recorded the Module 4 handoff.' },
  ],
  cases: [
    ['The filter preview returns an account and the report has no row. What should you inspect?', 'Verify the row’s full intersection, the source data and any suppression settings. The member preview answers which member is selected.'],
    ['Why can a planner read NetRevenue while entering Units in the same form?', 'The permitted Forms intersection accepts the driver input. The NetRevenue row is protected and uses the verified calculation readback.'],
    ['Which value does Fill apply to the approved cells, and how is it verified?', 'Enter 6,200.00 USD per cell. Read back all twelve base months, verify 74,400.00 USD, then recover each opening state.'],
    ['What changes when the entity prompt switches from NovaUSA to NovaIndia?', 'The resolved Entity, the seeded product and the local currency change. July, Budget, Periodic and NetRevenue stay fixed.'],
  ],
  resources: [
    { title: 'Member-filter reference', description: 'Three verified patterns, the expected Nova members and common preview checks.', file: './resources/member-filter-reference.txt', action: 'Download member-filter reference' },
    { title: 'Sample Cube View report and form designs', description: 'Build and verify the Q1 revenue, July expense and dynamic entity reports and their related input exercises.', file: './resources/cube-view-report-designs.txt', action: 'Download sample report designs' },
    { title: 'Forms validation and recovery checkpoint', description: 'Record binding and write scope, verify report totals and restore the July anchors before the driver-planning module.', file: './resources/forms-recovery-checkpoint.txt', action: 'Download forms recovery checkpoint' },
  ],
};
