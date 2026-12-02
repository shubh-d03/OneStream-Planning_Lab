export const moduleSixReview = {
  id: 'm06-completion',
  outcome: 'Verify reporting context, effective access and a complete Nova planning review.',
  items: [
    { id: 'dashboard', label: 'I verified that the entity selection reaches the dashboard report.' },
    { id: 'excel', label: 'I identified the authorised Quick View cell and the independent verification evidence.' },
    { id: 'controls', label: 'I explained role access, reconciled translated USD and reviewed migration scope.' },
    { id: 'capstone', label: 'I traced the July probe and confirmed the cash, balance sheet, variance and restore evidence.' },
    { id: 'review', label: 'I diagnosed one failed checkpoint and completed the final assessment review.' },
  ],
  cases: [
    ['The dashboard selector changes and the report stays on the previous entity. Where do you look?', 'Check what the Combo Box passes, whether its action refreshes the component and which entity the report actually resolved.'],
    ['What independent evidence confirms an Excel submit?', 'Refresh the worksheet and reopen the approved OneStream scope. Confirm the exact account and full POV and compare before, after and restored values.'],
    ['How can you combine the three local July revenue amounts?', 'Translate each to USD at its approved rate and then add the USD amounts. The example reconciles to 98,838.00 USD.'],
    ['What should a reviewer receive from the July price probe?', 'A full scope, before-and-after input, independently reconciled cash and balance sheet, like-for-like variance and a verified recovery record.'],
  ],
  resources: [
    { title: 'Excel Add-In reference guide', description: 'Client preparation, scoped Quick View, independent readback and official screenshot references.', file: './resources/excel-add-in-reference.txt', action: 'Download Excel Add-In guide' },
    { title: 'Security, currency and migration guide', description: 'Training role evidence, fixed translation rates and migration lifecycle.', file: './resources/security-currency-migration.txt', action: 'Download security and currency guide' },
    { title: 'Capstone readiness and reviewer handoff', description: 'Prepared scope, July probe expectations and restoration evidence.', file: './resources/capstone-readiness.txt', action: 'Download capstone readiness checklist' },
    { title: 'Course revision and troubleshooting guide', description: 'Review all six modules, practise representative cases and discuss your evidence.', file: './resources/course-revision-guide.txt', action: 'Download revision guide' },
  ],
};
