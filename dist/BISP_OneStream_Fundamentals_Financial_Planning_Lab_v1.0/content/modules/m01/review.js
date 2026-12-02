export const moduleOneReview = {
  id: 'm01-completion',
  outcome: 'Explain how OneStream supports planning, navigate the assigned environment and inspect or maintain basic application metadata.',
  items: [
    { id: 'process', label: 'I can explain the ERP-to-EPM flow and distinguish Actual, Budget and Forecast.' },
    { id: 'navigation', label: 'I can find an assigned report and explain its context.' },
    { id: 'scope', label: 'I can distinguish the cube data unit from a financial cell.' },
    { id: 'hierarchy', label: 'I can identify a shared relationship and explain an overlapping rollup.' },
    { id: 'handoff', label: 'I reviewed the recovery checkpoint and recorded the handoff for Day 6 or my rehearsal evidence.' },
  ],
  cases: [
    ['A planner asks why July Forecast revenue rose. What do you check?', 'Open the assigned report and compare NovaUSA, ProductA, July and local USD in both scenarios. The higher price explains the rise from 60,000.00 to 62,400.00 USD.'],
    ['You switch February Actual from NetRevenue to Units. What scope changes?', 'The individual cell changes. The cube data unit stays the same because Cube, Entity, Parent, Consolidation, Scenario and Time are unchanged.'],
    ['Both product rollups show 15,180.00 EUR. How should you report the totals?', 'Choose the rollup that answers the question. ProductC contributes to both. Combining the rollups duplicates its value.'],
    ['What is the first check before Day 6 metadata work?', 'Confirm the target build, scope, approved before-state and recovery owner with the instructor. Use a version-matched extract and a disposable scope.'],
  ],
  resources: [
    { title: 'Metadata reference sheet', description: 'Nova dimensions, representative members, sample addresses and the two product rollups.', file: './resources/metadata-reference.txt', action: 'Download metadata reference' },
    { title: 'Metadata recovery checkpoint', description: 'Record the opening scope, compare the relationships and prepare the verified Day 6 handoff.', file: './resources/metadata-recovery-checkpoint.txt', action: 'Download recovery checkpoint' },
  ],
};
