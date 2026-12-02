export const diagnostics = [
  {
    id: 'metadata', label: 'Product missing from the selector',
    symptom: 'ProductA is missing from the allowed member list. Other product names appear.',
    checks: ['Change the FX rate', 'Check the dimension assignment, hierarchy and member visibility', 'Rerun the asset rule'],
    answer: 1, action: 'Verify the assigned product dimension, ProductA’s intended relationship and the role’s member visibility. Reopen the selector and confirm ProductA before writing.',
  },
  {
    id: 'pov', label: 'January revenue appears blank',
    symptom: 'January Actual Import reconciles at 52,500.00 USD. The dashboard banner shows January Forecast.',
    checks: ['Check the scenario and resolved report POV', 'Add a product member', 'Enter a zero in Actual'],
    answer: 0, action: 'Select January Actual and the verified Import read Origin. Confirm the row now reads 52,500.00 USD.',
  },
  {
    id: 'intersection', label: 'A product is on the wrong entity',
    symptom: 'NovaUSA local Budget is selected. The report uses ProductB and the revenue intersection is blank.',
    checks: ['Change the rate quote', 'Load all Q1 rows again', 'Compare the full entity/product/department/cost center scope'],
    answer: 2, action: 'Compare the actual POV with the seeded NovaUSA ProductA / Sales / CCSales intersection. Read the seeded cell at the correct month and Origin.',
  },
  {
    id: 'readonly', label: 'A report cell cannot be edited',
    symptom: 'A planner can edit Units in the approved July form. The same account is read-only in the reporting view.',
    checks: ['Check Can Modify Data and the report’s purpose', 'Schedule a calculation', 'Change the work period to January'],
    answer: 0, action: 'Keep the read-only report intact. Use the verified Forms input route and check a fresh report after the approved processing.',
  },
  {
    id: 'workflow', label: 'The July Forms task is locked',
    symptom: 'The field is valid and the same planner had write access earlier. The workflow unit is now certified.',
    checks: ['Enter through Excel instead', 'Check the workflow status and assigned role with the instructor', 'Change the Cube View number format'],
    answer: 1, action: 'Use documented read-only evidence, and have the instructor confirm the status and provide a separate open practice copy if needed.',
  },
  {
    id: 'mapping', label: 'Stage shows SKU-X',
    symptom: 'The January REV row contains SKU-X. The approved NovaUSA batch uses SKU-A.',
    checks: ['Ignore the row and load', 'Create an unrestricted wildcard map', 'Compare the source code and validate the approved mapping'],
    answer: 2, action: 'Reimport the clean scoped batch, validate mapped intersections and match both the three-row count and 52,500.00 USD control.',
  },
  {
    id: 'calculation', label: 'Price changed and revenue stayed the same',
    symptom: 'The form reads 51.00 USD and 1,200 units. The stored report still reads 60,000.00 USD.',
    checks: ['Check execution scope and output Origin', 'Duplicate the revenue row', 'Reduce the price on Forecast'],
    answer: 0, action: 'Verify the saved price, run the approved July calculation if authorised and read the verified output Origin. Expected revenue is 61,200.00 USD.',
  },
  {
    id: 'variance', label: 'Implausible variance percentage',
    symptom: 'The comparison amount is present and Budget is a recorded zero.',
    checks: ['Set the percentage to 100%', 'Verify the comparator and apply the unavailable-percentage rule', 'Add Q1 Actual to Budget'],
    answer: 1, action: 'Show the difference in money and mark the percentage unavailable. Keep the scenario and comparator label on the report.',
  },
];
