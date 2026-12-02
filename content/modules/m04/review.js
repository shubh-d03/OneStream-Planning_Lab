export const moduleFourReview = {
  id: 'm04-completion',
  outcome: 'Build driver-based revenue, expenses, workforce and asset schedules and reconcile the July financial statements.',
  items: [
    { id: 'revenue', label: 'I reconciled units × selling price for July and the annual revenue flow.' },
    { id: 'expense', label: 'I reconciled fixed and variable expenses at their distinct scopes.' },
    { id: 'workforce', label: 'I reconciled the headcount movement, salary and employer benefits.' },
    { id: 'capex', label: 'I checked the in-service month, depreciation and ending net PP&E.' },
    { id: 'cash', label: 'I reconciled July cash and both sides of the balance sheet, and recorded the handoff or rehearsal evidence.' },
  ],
  cases: [
    ['Which inputs link July revenue and variable production cost?', 'Both use 1,200 ProductA units. Revenue reads selling price 50.00 USD. COGS uses production cost 20.00 USD per unit at the Operations grain.'],
    ['What is the cost of delaying two hires by one month?', 'With 4,800.00 USD cost per employee per month, the delay reduces six-month cost by 9,600.00 USD. December headcount remains 11.'],
    ['Where do the July equipment purchase and depreciation appear?', 'The purchase increases gross PP&E and reduces investing cash by 12,000.00 USD. July depreciation of 200.00 USD reduces income and net PP&E and is added back in operating cash flow.'],
    ['What balances prove that July cash and the balance sheet each reconcile?', 'Ending cash 67,000.00 USD bridges from 100,000.00 through operating cash flow of −21,000.00 and investing of −12,000.00. Assets and liabilities plus equity are each 123,800.00 USD.'],
  ],
  resources: [
    { title: 'Nova planning assumption dataset', description: 'Driver values, opening balances and labelled practice changes for Days 16–20.', file: './resources/nova-planning-assumptions.csv', action: 'Download assumption dataset' },
    { title: 'Nova expected financial outputs', description: 'Answer values for the canonical July case and all standalone schedule examples.', file: './resources/nova-planning-expected.csv', action: 'Download expected outputs' },
    { title: 'Integrated planning model and completion checkpoint', description: 'Follow the July statements, verify signs and record the restored Module 5 handoff.', file: './resources/financial-planning-checkpoint.txt', action: 'Download model and checkpoint' },
  ],
};
