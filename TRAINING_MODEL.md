# NovaPlanning training model

Model v1 is the canonical Phase 00 design for Nova Manufacturing Group, a fictional manufacturer. Identifiers below are proposed training objects. OneStream configuration remains subject to the confirmed sandbox version, roles and prebuild. Financial fixtures and expected values are defined here so chapters can share them.

## Application, hierarchy and dimensional assignments

Application `NovaPlanning`, cube `FinancePlan`, USD corporate reporting. Use a single cube and a January–December monthly calendar. Keep the same effective custom dimensions for Actual, Budget and Forecast. In the documented cube design Entity and Scenario are assigned at Default. Reuse equivalent assignments for the other scenario types and have an instructor verify the binding before any load. D08 teaches extension conceptually and the base cube uses no custom extensions.

| Dimension | Dimension name and hierarchy or effective selection |
| --- | --- |
| Entity | `NovaEntity`. `NovaGroup` → `NovaUSA` (Nova USA, USD), `NovaIndia` (Nova India, INR), `NovaEurope` (Nova Europe, EUR). Three fully owned entities and no intercompany trading in the fixture. |
| Scenario | `NovaScenario`. Organisational parent `NovaPlanCycle` → `Actual`, `Budget`, `Forecast`. The three leaves are configured individually as described below. |
| Account | `NovaAccount`. Use the grouped chart below. |
| Flow | `NovaFlow`. Use its standard `None` selection throughout. Additions and period movements in this model are separate accounts. |
| UD1 Department | `NovaDepartment`. `AllDepartments` → `Sales`, `Operations`, `Finance`. Use `None` for entity-wide measures. |
| UD2 Product | `NovaProduct`. `AllProducts` → `ProductA`, `ProductB`, `ProductC`. Standalone alternate parent `FocusProducts` → shared `ProductA`, `ProductC`. Report one rollup at a time to avoid counting a shared product twice. |
| UD3 Cost Center | `NovaCostCenter`. `AllCostCenters` → `CCSales`, `CCOperations`, `CCFinance`. Use `None` for entity-wide measures. |
| UD4–UD8 | Retain the standard unused selection `None` for each. |
| Time / View | January–December monthly periods, with `2026M1`–`2026M12` and `2027M1`–`2027M12` as the target IDs. Read monthly cells with `Periodic`. Verify the time profile before creating the application. |
| Parent / Consolidation / Intercompany | Use the effective entity parent `NovaGroup` for leaf reads, `Local` for input and `None` for intercompany. Instructor confirms how the client resolves Parent and reads translated USD. |
| Origin | Stage Actual on `Import`, manual planning input on `Forms`. Calculate outputs using the approved calculation scope and report each output once. Instructor verifies the calculated output binding. |

Object IDs use ASCII without spaces. Descriptions can use spaced labels. Prefix the functional category on reusable objects (for example `CV_NovaVariance`). Use the fixed IDs in this document when writing lessons.

## Chart of accounts and reporting grain

The four account groups below use Account Type `Group` and organise leaf accounts. Report rows use explicit calculations for subtotals and ratios. They use the same IDs shown here when saved as part of a report. Source and display conventions follow the sign rules below.

| Account group | Leaf IDs | Proposed OneStream Account Type and purpose |
| --- | --- | --- |
| `PlanDrivers` | `Units` | Flow. Add units over time at the product grain. |
| `PlanDrivers` | `UnitPrice`, `UnitCost`, `Headcount`, `AnnualSalary`, `BenefitPct`, `UsefulLifeMonths`, `ARDays`, `APDays` | Balance. Read at the defined leaf and month. Avoid summing rates, averages or snapshots across periods in reports. |
| `IncomeStatement` | `NetRevenue` | Revenue. One amount per entity, month and product slice. |
| `IncomeStatement` | `COGS`, `DeptOpex`, `SalaryCost`, `BenefitCost`, `Depreciation` | Expense. Positive magnitudes. Display or subtract as appropriate in the statement. |
| `BalanceSheet` | `Cash`, `AR`, `Inventory`, `GrossPPE`, `AccumDep` | Asset. `AccumDep` is a positive contra-asset magnitude and the statement subtracts it from `GrossPPE`. |
| `BalanceSheet` | `AP`, `Equity` | Liability. OneStream represents equity with this Account Type. |
| `CashMovements` | `Capex`, `CFO`, `CFI` | Flow. Monthly local-only movements for the foundation case, with cash inflows positive and outflows negative except positive input `Capex`. |

Report row IDs are `GrossProfit`, `PersonnelCost`, `EBIT`, `NetPPE`, `TotalAssets`, `TotalLiabEquity`, `CashChange` and `BalanceCheck`. Use month-end balances for month-end reporting and ending balances for quarter/year snapshots. Read rates and noncurrency drivers at local grain. For noncurrency measures that learners need to aggregate, only `Units` is summed in the supplied exercises.

| Measure slice | UD1 / UD2 / UD3 | Examples |
| --- | --- | --- |
| Revenue | `Sales` / product / `CCSales` | `Units`, `UnitPrice`, `NetRevenue`. |
| Production | `Operations` / same product / `CCOperations` | `UnitCost`, `COGS`. The rule reads Units from the corresponding revenue slice. |
| Department | Department / `None` / corresponding cost center | `DeptOpex`, `Headcount`, `AnnualSalary`, `BenefitPct`, `SalaryCost`, `BenefitCost`. |
| Equipment | `Operations` / `None` / `CCOperations` | `Capex`, `UsefulLifeMonths`, `Depreciation`. |
| Entity-wide | `None` / `None` / `None` | Balance sheet, `ARDays`, `APDays`, `CFO`, `CFI`. |

Example Budget input tuple in dimension order, with each field named. Cube `FinancePlan`, Entity `NovaUSA`, Parent `NovaGroup`, Consolidation `Local`, Scenario `Budget`, Time `2027M7`, View `Periodic`, Account `Units`, Flow `None`, Origin `Forms`, IC `None`, UD1 `Sales`, UD2 `ProductA`, UD3 `CCSales`, UD4–UD8 `None`. Value 1,200. The cube data unit has Cube, Entity, Parent, Consolidation, Scenario and Time. See [OS-02 and OS-03](SOURCES.md). This tuple documents training data and can be read without needing product-specific member script syntax.

## Scenarios and workflow

| Scenario | Intended type and scope | Training control |
| --- | --- | --- |
| `Actual` | Actual type, 2026 full year and 2027 Jan–Mar revenue baseline | Instructor loads and reconciles monthly revenue data. Learners cannot change the baseline in the shared sandbox. |
| `Budget` | Budget type, January–December 2027 | Monthly plan. Learner writes only to the designated exercise or capstone POV. |
| `Forecast` | Forecast type, April–December 2027 plan input | March is the cutover. The forecast outlook takes Jan–Mar from Actual and Apr–Dec from Forecast once each. Supply the Actual/Forecast merge in the report or conceptual simulation. The Forecast cube input for Jan–Mar remains blank. |

Use native monthly scenario and workflow behaviour after confirming the scenario type options and period controls. Treat period locks and access as instructor-provisioned controls. D22 uses a disposable copy of the sandbox Forecast slice within an open month. It does not change the cutover or create a second Actual copy in the outlook.

| Training object | Purpose |
| --- | --- |
| `FinancePlan` | Root workflow for the training cube. Verify the generated root name in the environment. |
| `WF_NovaCorporate` | Review profile under the cube root. Give the reviewer the appropriate dependencies for the three input profiles. |
| `WF_NovaUSA`, `WF_NovaIndia`, `WF_NovaEurope` | Base Input profiles under the cube root, each assigned to its matching entity. Bind the Actual import and Budget/Forecast Forms channels per scenario. Verify generated child IDs and certifications before authoring exact instructions. |
| `CV_NovaDrivers`, `FT_NovaDrivers` | Input Cube View and form template for driver planning. |
| `P_NovaEntity`, `CV_NovaVariance`, `DB_NovaPlanning` | Entity selection parameter, comparison view and planning dashboard. |
| `DBC_NovaEntity`, `DBC_NovaVariance` | D26 dashboard components. One Combo Box supplies the approved entity parameter. One Cube View component shows the approved, parameter-aware variance report. The instructor verifies Workspace and maintenance unit visibility. |
| `CV_NovaStatements`, `QV_NovaBudget` | Statement view and a named worksheet Quick View used for retrieval and scoped comparison. |
| `CVG_NovaTraining`, `CV_NovaPOVPractice`, `CV_NovaMonthlyRevenue`, `CV_NovaJulyExpenses`, `CV_NovaEntityRevenue` | Module 3 group and read-only views. Preprovision the group per learner and publish the prepared POV view. D12 reads Q1 Actual revenue and July Budget expenses. D15 reads July Budget revenue by selected entity. |
| `FTG_NovaDrivers`, `CV_NovaExpenseInput`, `FT_NovaExpenseInput` | In the Module 3 copy, group for the driver and expense templates in `FP_NovaDrivers`, and the Operations expense input view and template. D14 uses a separate disposable copy with twelve authorised writable month cells. |
| `CV_NovaWorkforceInput`, `FT_NovaWorkforceInput`, `CV_NovaCapexInput`, `FT_NovaCapexInput`, `CV_NovaWorkingCapitalInput`, `FT_NovaWorkingCapitalInput` | Instructor-prepared foundation views and input forms for D18–D20 in the open NovaUSA Budget Forms workflow. Use `FTG_NovaDrivers` and `FP_NovaDrivers` in the assigned Module 4 copy. The forms expose the specific canonical driver cells listed below. |
| `DM_NovaPlanning`, `SEQ_NovaCopyBudget`, `STEP_NovaCopyApril` | Data Management group, sequence and step for a disposable D22 copy. Scope to NovaUSA April 2027 Budget → Forecast, Product A revenue drivers `Units` and `UnitPrice`. Expected copied values 1,200 and 50. Restore the original Forecast values after verification. |
| `DS_NovaActuals`, `TR_NovaActuals` | CSV data source and transformation profile for the staged Actual fixture. |
| `BR_NovaPlanDrivers` | Reserved name for the instructor-supplied Finance rule that demonstrates driver calculations. Teach one member formula and when a rule is appropriate, using the same model equations. |
| `CV_NovaDriverCheck` | D24 read-only scratch Cube View in `CVG_NovaTraining` for a dynamic revenue check over the approved driver inputs. Keep the existing stored `NetRevenue` calculation separate. |
| `GRP_NovaPlanner`, `GRP_NovaReviewer`, `GRP_NovaInstructor` | Proposed training groups. Planner sees allowed write POVs, reviewer sees and reviews assigned data, instructor manages setup and recovery. Validate effective access before use. |

Use an instructor-provisioned disposable sandbox or isolated copy for metadata imports, certification, scenario copy and permission changes. Record the current POV and pre-change values before changing it. Reopen, restore or reset only that exercise's designated slice using the tested recovery path. Any exercise provisioning a personal copy keeps the canonical configured object names inside the copy.

For D04, seed `CCTrainingReview` under `AllCostCenters` in the learner's disposable `NovaCostCenter` tree, with default description “Training review” and no data or references. Learners temporarily edit the description to “Cost center for metadata practice” and restore it. Reserve `CCTrainingLogistics` and `CCTrainingMaintenance` for the independent exercise only, under the same parent and without data. Keep these three scratch members outside the shared baseline and all reporting fixtures.

### Module 1 exercise checkpoints

- D01 reads July 2027 Budget revenue in `CV_NovaStatements` and checks the matching `Units` and `UnitPrice` in `CV_NovaDrivers` or an instructor-provided exhibit. D02 uses the same reports and the seeded July Forecast result. Before teaching, verify `NovaUSA` / `ProductA` Budget 60,000.00 USD and Forecast 62,400.00 USD. Provide separately fixed read-only views if a scenario selector is unavailable. D03 reads the `FinancePlan` assignments and the January and February 2027 Actual cells 52,500.00 and 55,000.00 USD.
- D05 starts in a disposable copy with `AllProducts` → `ProductA`, `ProductB`, `ProductC`, and standalone `FocusProducts` → `ProductA` only. `ProductTrainingSpare` is reserved for this exercise and absent at the checkpoint. Create it under `AllProducts` without data or mappings. Attach the existing `ProductC` under `FocusProducts` with the intended full contribution (1.00) and retain its primary relationship.
- Verify D05 at `NovaEurope` / `Budget` / `2027M7` / `Periodic` / `Local` / `NetRevenue` / `Sales` / `CCSales`, using the instructor-resolved report Origin and UD2 row selection. The primary rollup and `ProductC` each stay at 15,180.00 EUR. The alternate rollup starts with no contributing data and reads 15,180.00 EUR after the relationship is added. Reset the disposable copy to its exercise checkpoint. The canonical shared baseline retains both `ProductA` and `ProductC` under `FocusProducts`.
- Handoff to D06 uses an instructor-verified baseline and version-matched scoped export. See the [metadata recovery checkpoint](resources/metadata-recovery-checkpoint.txt) for acceptance and restore evidence.

### Module 2 exercise checkpoints

- D06 uses separate, version-matched disposable source and target copies. Seed `CCTrainingReview` under `AllCostCenters` in both copies with description “Training review” and zero stored data or references. Change only its Default Description to “Bulk metadata practice” in the source and have the instructor extract and approve that one change. The XML comes from OneStream. Restore the target to its separately recorded before-state after comparison.
- D07 records `Budget` and `Forecast` member types and properties in `NovaScenario`. The training design expects monthly display for both and visibility in OnePlace for the assigned role. Use `Periodic` for month-based model checks. Forecast input begins April 2027 by approved form and access configuration. Monthly workflow tracking governs display and does not enforce that cutover by itself.
- D08 inspects `FinancePlan` and its effective assignments. For the authorised edit in a disposable copy only, use the temporary cube description “Finance planning practice” and record the opening description. Corporate default currency stays USD. Preserve loaded assignments and existing FX, workflow, calculation and integration bindings. An extension is demonstrated against an approved teaching example, separate from the canonical model.
- D09 uses `FP_NovaDrivers` as the instructor-provisioned Input Forms Profile containing `FT_NovaDrivers`, whose form uses `CV_NovaDrivers`. In the D09–D10 exercise copy, the `WF_NovaUSA` Forms child for the Budget Scenario Type uses the documented `Form Input` workflow. The instructor preprovisions the necessary profile structure, entity assignment and other origin children. Use `WF_NovaCorporate` as the review profile and have the instructor configure and verify the separate `Process, Certify` path and dependency on `WF_NovaUSA` in this exercise copy. The canonical corporate review retains the appropriate dependencies for all three regional profiles.
- D10 changes only the `Units` cell shown in the canonical Budget input tuple, from 1,200 to 1,250 at unchanged UnitPrice 50.00 USD. Expected readback is 1,250 units and 62,500.00 USD revenue after approved processing. A planner completes the assigned Forms tasks, and an authorised reviewer uses the documented process and certification tasks after validating scope and the report. The instructor restores or replaces the disposable exercise copy and verifies 1,200 units and 60,000.00 USD. Module 3 uses an open, approved form-authoring copy and the separate Q1 Actual read fixture, away from the certified exercise unit. See the [planning recovery checkpoint](resources/planning-recovery-checkpoint.txt).

### Module 3 exercise checkpoints

- D11 publishes `CV_NovaPOVPractice` for `NovaUSA` / `Sales` / `ProductA` / `CCSales` with Periodic, local USD and Q1 2027. Actual reads `Import`, with total 165,000.00 USD. Confirm the instructor-resolved Budget read Origin and total of 180,000.00 USD. Use a disposable designer copy to preview filters.
- D12 uses `CVG_NovaTraining` to create `CV_NovaMonthlyRevenue` against the same Q1 Actual fixture. The separate July 2027 `CV_NovaJulyExpenses` reads positive Budget expenses of 6,000.00, 40,000.00 and 8,000.00 USD at `Operations` / product `None` / `CCOperations` through instructor-verified output Origin selections. Set both views read-only.
- D13 verifies `CV_NovaDrivers` through `FT_NovaDrivers` and `FTG_NovaDrivers` in `FP_NovaDrivers` for the open July `WF_NovaUSA` Budget Forms child. Use `Forms` for input and verify the read-only `NetRevenue` at the resolved output Origin. A temporary probe uses 1,240 Units and 50.00 USD UnitPrice, then restores 1,200 and 60,000.00 USD revenue. Bind `FT_NovaExpenseInput` to `CV_NovaExpenseInput` in the same approved open copy. The July `DeptOpex` input uses `Forms` and starts at 6,000.00 USD in the Operations expense slice above.
- D14 uses twelve approved Periodic base months in a separate copy of the expense design. Write 6,200.00 USD per authorised month, verify 74,400.00 USD and restore every recorded opening state. Preserve the canonical July 6,000.00 USD input and the report anchors.
- D15 uses `P_NovaEntity` in a read-only `CV_NovaEntityRevenue`. The Entity member list contains `NovaUSA`, `NovaIndia` and `NovaEurope`, with `NovaUSA` as default. July 2027 Budget NetRevenue reads `Sales` / `CCSales` / local Periodic. Provide one approved read-Origin selection that returns each seeded result once. The view offers ProductA, ProductB and ProductC as rows and displays the selected entity’s local currency.
- Module 4 starts with the restored, open Forms copy for `CV_NovaDrivers` and `CV_NovaExpenseInput` and the canonical July readbacks. See the [Forms validation and recovery checkpoint](resources/forms-recovery-checkpoint.txt).

## Source data and target mapping

Three sparse revenue slices provide the baseline. Each scenario row below is a compact dataset definition: each populated month yields one source record per slice with `Units`, `UnitPrice` and `NetRevenue = Units × UnitPrice`. The month order for triples is Jan, Feb, Mar. All amounts are in the currency listed above.

| Fixture range | US01 / SKU-A units @ price | IN01 / SKU-B units @ price | EU01 / SKU-C units @ price |
| --- | ---: | ---: | ---: |
| 2026 Actual, every month | 1,000 @ 50 | 400 @ 4,000 | 300 @ 45 |
| 2027 Actual, Jan–Mar | 1,050 / 1,100 / 1,150 @ 50 | 410 / 420 / 430 @ 4,000 | 305 / 310 / 315 @ 45 |
| 2027 Budget, every month | 1,200 @ 50 | 450 @ 4,100 | 330 @ 46 |
| 2027 Forecast input, Apr–Dec | 1,200 @ 52 | 460 @ 4,200 | 340 @ 47 |

The 2026 Actual baseline defines 36 source records and the 2027 Actual fixture defines nine. Explicitly retain blank periods as no data. Keep 2027 Actual Apr–Dec blank. July expenses, balance sheet and cash flow are a separate, budget-only NovaUSA worked slice below. It supports a one-month reconciliation and gives no basis for a full-year expense comparison.

| Source CSV column or controlled context | Target mapping |
| --- | --- |
| `entity_code` | `US01 → NovaUSA`, `IN01 → NovaIndia`, `EU01 → NovaEurope`. |
| `product_code` | `SKU-A → ProductA`, `SKU-B → ProductB`, `SKU-C → ProductC`. Reject unmapped values. In the diagnostic copy only, replace one valid product code with `SKU-X` and restore it before a live load. |
| `period` | ISO month `YYYY-MM` → `YYYYM<n>`. Cross-check each month with its workflow POV. |
| `department_code` / `cost_center_code` | `SLS → Sales` and `CC-SLS → CCSales`. |
| `currency` | Validate against entity currency. It is a source check, with stage data loaded in local currency. |
| `units`, `unit_price`, `net_revenue` | Normalise to three rows in the load file, with `account_code` values `UNIT`, `PRICE`, `REV` and an `amount` column. Map to `Units`, `UnitPrice`, `NetRevenue`. Preserve positive magnitudes and decimal precision. |
| Workflow context | `FinancePlan`, `Actual`, `Periodic`, `Import`, `Local`, Flow/IC/UD4–UD8 `None`, and effective entity parent. Use the instructor-approved data source binding. |

The business key on the wide input is entity, period, product, department and cost center. Add account to the key after normalisation. Reject duplicates and unmapped rows before loading. Split the long export by entity and month where required by the verified Workflow POV. A July Budget report and the staged Actual load have different sources and origin selections.

The resource library publishes the [2026 baseline](resources/nova-actuals-2026.csv), [Q1 2027 Actuals](resources/nova-actuals-q1.csv), [Forecast drivers](resources/nova-forecast-assumptions.csv), [FX rates](resources/nova-exchange-rates.csv), [metadata preparation](resources/nova-metadata-preparation.csv), [mapping crosswalk](resources/nova-data-mapping.csv) and [capstone readbacks](resources/nova-capstone-expected.csv). The [Excel workbook](resources/nova-planning-workbook.xlsx) mirrors the training datasets for review. The separate clean January batch is scoped to the configured D23 parser and Workflow POV. The instructor supplies the native D06 metadata extract.

## Financial logic and controls

Use unscaled amounts, use positive natural magnitudes for revenue, costs, assets and liabilities, and show outflows as negative in signed cash-flow rows. Apply subtraction exactly once in the reporting formulas. Conceptual FX assumptions use USD per one local unit and a single flat rate for both revenue/expense and asset/liability checks. USD 1.00, INR 0.012, EUR 1.10. These fixed training assumptions are independent of market rates and the instructor must verify the actual translation setup and quote direction. Report money to two decimals.

Anchor case for `NovaUSA` Budget `2027M7`. The June opening fixture has Cash 100,000, AR 25,000, Inventory 15,000, GrossPPE 0, AccumDep 0, AP 10,000 and Equity 130,000. July drivers use ProductA Units 1,200 and UnitPrice 50, ProductA UnitCost 20, Operations DeptOpex 6,000, Headcount 10, AnnualSalary 48,000, BenefitPct 0.20, Capex 12,000 and UsefulLifeMonths 60. Use ARDays 15 and APDays 15, a 30-day training month, and fixed Inventory. Use zero tax, interest, financing and dividends for the worked slice.

| Output | Calculation | July USD |
| --- | --- | ---: |
| NetRevenue | Units × UnitPrice | 60,000 |
| COGS / GrossProfit | Units × UnitCost. GrossProfit = NetRevenue − COGS. | 24,000 / 36,000 |
| SalaryCost / BenefitCost / PersonnelCost | Headcount × AnnualSalary ÷ 12. Benefits = SalaryCost × BenefitPct. PersonnelCost = salary + benefits. | 40,000 / 8,000 / 48,000 |
| Depreciation / EBIT | Straight-line Capex ÷ UsefulLifeMonths from the in-service month, zero residual. EBIT = GrossProfit − DeptOpex − PersonnelCost − Depreciation. | 200 / −18,200 |
| Ending AR / AP | NetRevenue × ARDays ÷ 30. COGS × APDays ÷ 30. | 30,000 / 12,000 |
| CFO / CFI / CashChange | EBIT + depreciation − increase in AR − increase in inventory + increase in AP. CFI = −Capex. CashChange = CFO + CFI. | −21,000 / −12,000 / −33,000 |
| Ending Cash / GrossPPE / AccumDep / NetPPE | Opening cash + CashChange. Opening gross PP&E + Capex. Opening accumulated depreciation + depreciation. NetPPE = GrossPPE − AccumDep. | 67,000 / 12,000 / 200 / 11,800 |
| Equity / TotalAssets / TotalLiabEquity / BalanceCheck | Opening equity + EBIT. Assets = Cash + AR + Inventory + NetPPE. Liabilities and equity = AP + Equity. BalanceCheck = difference. | 111,800 / 123,800 / 123,800 / 0 |

### Module 4 foundation schedules and live checkpoints

All live labs use an open disposable `NovaPlanning` copy, `FinancePlan` / `NovaUSA` / `NovaGroup` / `Budget` / `Local` / `Periodic`. Use `Forms` for inputs, the verified output Origin for readback, and `None` for Flow, IC and UD4–UD8. The instructor pretests the scoped calculation or approved report binding for each lab. It implements Nova business logic using standard cube and workflow capability. No specialized planning solution is required.

| Day | Training inputs and convention | Expected evidence |
| --- | --- | --- |
| D16 | Use the Module 3 `CV_NovaDrivers` for July `Units` and `UnitPrice` at `Sales` / `ProductA` / `CCSales`. The browser uses one year-over-year change to each prior-year monthly volume and rounds volume to whole units. Price is the new monthly local selling price. | 1,000 prior-year units with 20% growth gives 1,200 at 50.00 USD. July revenue 60,000.00, calendar-year Budget 720,000.00. Probe 1,240 × 50.00 = 62,000.00, then restore July. |
| D17 | Compare a separate teaching assumption of 5,000.00 USD prior-year monthly fixed departmental cost with a one-time 20% uplift. Enter the derived `DeptOpex` in `CV_NovaExpenseInput` at `Operations` / `None` / `CCOperations`. Use ProductA `UnitCost` of 20.00 for the separate volume-based COGS read. | July `DeptOpex` 6,000.00 and `COGS` 24,000.00. Their 30,000.00 sum covers only those two lines. A flat illustrative 12-month projection gives 72,000.00 fixed, 288,000.00 variable and 360,000.00 combined. It is separate from the canonical one-month expense fixture. At 24% inflation, the scoped fixed expense is 6,200.00. |
| D18 | `CV_NovaWorkforceInput` exposes July `Headcount`, `AnnualSalary` and `BenefitPct` at `Operations` / `None` / `CCOperations`. Verify how the client displays and stores 20% (numeric rate 0.20). The browser extension uses 10 opening employees, two hires effective August 1 and one departure effective October 1. Employees present after first-day changes are paid for the full month. Salary is rounded to cents before applying benefits. | July salary 40,000.00, benefit 8,000.00 and personnel 48,000.00. A single July hire gives 11, 44,000.00, 8,800.00 and 52,800.00. July–December closes at 10 / 12 / 12 / 11 / 11 / 11 people with 67 person-months, 268,000.00 salary, 53,600.00 benefits and 321,600.00 employer cost. No full-year workforce series is supplied. |
| D19 | `CV_NovaCapexInput` exposes July `Capex` and `UsefulLifeMonths` at `Operations` / `None` / `CCOperations`. Enter 12,000.00 and 60. The one training equipment category, July in-service start and zero residual apply from the acquisition month. No opening assets or disposals in the schedule. Browser cents are divided across service months with any remainder assigned one cent per earliest month. | July addition 12,000.00, depreciation 200.00, ending net PP&E 11,800.00. The isolated acquisition schedule through December has 12,000.00 additions, 1,200.00 depreciation and 10,800.00 ending net PP&E. Moving the entire acquisition to October gives 600.00 calendar-year depreciation. October is a browser challenge only. |
| D20 | `CV_NovaWorkingCapitalInput` exposes July `ARDays`, `APDays` and `Inventory` at `None` / `None` / `None`. Use the documented June closing balances as July opening, 15 AR days, 15 AP days and 15,000.00 ending inventory. All sales are treated as credit sales. Use COGS as a simplified proxy for credit purchases and a 30-day training month. | July completes the simplified three statements shown above. The model represents revenue, COGS, operating expense, personnel, depreciation, AR, inventory, AP, PP&E, cash and equity with the stated zero assumptions. At 18 AR days, AR rises to 36,000.00, CFO falls to −27,000.00 and cash to 61,000.00 while balances still tie at 123,800.00. Only July statements are modelled. |

Add amounts across months for revenue, expense, depreciation and capital additions. Show the closing headcount and PP&E for the last month. Keep unit prices, rates and balances out of flow totals. The downloadable Module 4 datasets are teaching records. They do not define a OneStream import layout. See the [integrated model and checkpoint](resources/financial-planning-checkpoint.txt).

July Budget translated revenue check for the three supplied slices: 60,000 USD + 1,845,000 INR × 0.012 + 15,180 EUR × 1.10 = 98,838 USD. Apply local calculation first. For comparisons use the same entity, period, product, comparable origin scope, view and currency. Revenue variance amount = comparison − comparator (name both in each report). Percentage = difference ÷ absolute comparator, with a zero or missing comparator displayed as unavailable. Positive revenue variance is favourable. Positive expense variance is unfavourable.

| Reconciliation checkpoint | Expected value |
| --- | --- |
| 2027 NovaUSA ProductA Actual revenue by month | Jan 52,500, Feb 55,000, Mar 57,500. Q1 165,000. |
| 2027 NovaUSA ProductA Q1 vs Budget / vs full-year forecast outlook Q1 slice | Actual − Budget = −15,000 (−8.33%). Actual − outlook Q1 = 0 because Q1 comes from Actual. Forecast-only input has no Q1 value. |
| 2027 NovaUSA ProductA Apr–Dec | Forecast 561,600, Budget 540,000. Forecast − Budget = 21,600 (4.00%). |
| 2027 NovaUSA ProductA full year | Outlook 726,600, Budget 720,000. Outlook − Budget = 6,600 (0.92%). Full-year Actual is unavailable. |

### Module 5 checkpoints

- D21 keeps Actual Import through `2027M3` and Forecast Forms inputs from `2027M4`. Read the Forecast output at the resolved output Origin. The March close fixed-year latest estimate is 726,600.00 USD. A revised July Forecast price of 53.00 produces 63,600.00 for July and 727,800.00 for the fixed-year outlook, then restore 52.00 and 726,600.00. The browser rolling horizon uses 3, 6, 9 or 12 months after close. January–March 2028 are explicit browser projections at 62,400.00 per month under the seeded price. At the March close a 12-month forward horizon runs April 2027–March 2028 and totals 748,800.00. Forecast assumptions displayed for earlier hypothetical cutovers are projections outside the canonical Forecast input.
- D22 uses native Copy Data only after the instructor checks the entire eligible April `Forms` source and destination populations in a disposable copy. The source and target are both `FinancePlan / NovaUSA / 2027M4 / Periodic`. They differ by `Budget` → `Forecast`. The only Forms cells in either population are `Units` and `UnitPrice` at `Sales / ProductA / CCSales`. Use Forms only, with Import, adjustments and attachments excluded. The documented Copy Data controls do not establish a two-account boundary. Abort if the isolated populations have other eligible cells. Budget remains 1,200 and 50.00. Forecast moves from 1,200 and 52.00 to 1,200 and 50.00. Verify the same result on an instructor-approved repeat run, then restore.
- D23 publishes nine wide 2027 Actuals records and a controlled NovaUSA January delimited batch with three normalized data rows. The January batch uses headerless columns Entity, source period, product, department, cost center, currency, account and numeric amount in that order. Configure the delimited parser and one-to-one mappings before teaching. Verify the period against the Workflow POV and the currency by control comparison. Start from a separate disposable Import scope where the instructor has validated the complete replacement footprint. Use the diagnostic SKU-X file for staging only. For the corrected load, January `O#Import` readback is 1,050 Units, 50.00 USD UnitPrice and 52,500.00 USD NetRevenue. Q1 totals are 165,000.00 USD, 5,040,000.00 INR and 41,850.00 EUR, reported separately.
- D24 modifies only the dynamic expression in `CV_NovaDriverCheck`. The July Budget Sales scope uses 1,200 Units × 50.00 USD UnitPrice for 60,000.00. An approved 1,240-unit test returns 62,000.00 before restoring the canonical inputs. The instructor supplies any stored member formula or `BR_NovaPlanDrivers` execution and verifies its account, Origin and processing scope.
- D25 uses `CV_NovaVariance` in `CVG_NovaTraining`. Compare matching Periodic months and explicit per-scenario read Origins. The canonical raw Actual and Forecast ranges do not overlap. The Q1 Actual-versus-latest-estimate comparison returns zero because the outlook carries Actuals. For browser-only forecast-accuracy practice, use a hypothetical pre-close snapshot of 57,000.00 USD per Q1 month. The Q1 total of 171,000.00 against Actual 165,000.00 gives −6,000.00 / −3.51%. A separate browser-only Operations expense example compares July Budget DeptOpex 6,000.00 and a 6,200.00 Forecast assumption from the D17 sensitivity. The +200.00 / +3.33% change is unfavourable for a positive expense magnitude. Another browser case uses a zero comparator, with amount available and percentage unavailable.

### Module 6 and capstone checkpoints

- D26 uses `DB_NovaPlanning`, `P_NovaEntity` and a read-only, parameter-aware training copy of `CV_NovaVariance`. The instructor prepares the approved dashboard group and maintenance unit. The browser dashboard uses July Budget and Forecast, or Q1 Actual, with local currency. July NovaUSA Budget has 60,000.00 USD revenue, 78,200.00 USD total operating costs including COGS and depreciation, and −18,200.00 USD operating profit. July Forecast minus Budget is +2,400.00 (+4.00%). Other selections display only KPIs supported by the fixture. Never sum local entities without a common reporting currency.
- D27 uses a dedicated `QV_NovaBudget` worksheet in the approved Excel Add-In. The one writable probe is July NovaUSA Budget `Units` at the canonical Forms intersection. The value changes from 1,200 to 1,210, then returns to 1,200. Confirm a fresh Quick View and independent OneStream readback, checking NetRevenue 60,500.00 USD only after approved processing. No authentic Nova screenshots were supplied. Use the official Add-In screenshots linked from D27 and verify the actual build and version before lab use.
- D28 compares the intended planner, reviewer and instructor assignments without changing access. Translate July Budget revenue at fixed rates of 1.00 USD/USD, 0.012 USD/INR and 1.10 USD/EUR. Local results of 60,000.00 USD, 1,845,000.00 INR and 15,180.00 EUR translate to 60,000.00, 22,140.00 and 16,698.00 USD respectively. Total 98,838.00 USD. If the live report differs, inspect rate direction, type, period and Consolidation member with the instructor. The migration exercise reviews an approved training inventory or observes an instructor extract. It makes no access changes and performs no import into a destination.
- D29 uses the complete Module 4 July case and separate D23 Actual Import copy. Verify metadata, scenario, cube and Workflow readiness before work. Review or run the authorised January load separately, then change only July `UnitPrice` from 50.00 to 51.00 USD in the open NovaUSA Budget Forms copy at `Sales / ProductA / CCSales`. Reuse the prepared calculations and reports. July Forecast remains 62,400.00 USD, so Forecast minus revised Budget is +1,200.00 USD (1.96%). Annual results are outside the price probe.

| Evidence | July baseline USD | July probe USD |
| --- | ---: | ---: |
| NetRevenue | 60,000 | 61,200 |
| COGS, DeptOpex, PersonnelCost, Depreciation | 24,000 / 6,000 / 48,000 / 200 | 24,000 / 6,000 / 48,000 / 200 |
| EBIT | −18,200 | −17,000 |
| AR, Inventory, AP | 30,000 / 15,000 / 12,000 | 30,600 / 15,000 / 12,000 |
| CFO, CFI, cash movement | −21,000 / −12,000 / −33,000 | −20,400 / −12,000 / −32,400 |
| Cash, NetPPE, equity | 67,000 / 11,800 / 111,800 | 67,600 / 11,800 / 113,000 |
| Assets, liabilities plus equity, balance check | 123,800 / 123,800 / 0 | 125,000 / 125,000 / 0 |

D30 reviews the capstone evidence, repairs an instructor-approved or browser diagnostic and confirms recovery to the original 50.00 USD price and baseline balances. The capstone workspace uses the stable `#/capstone` route and the 100-point rubric in [CURRICULUM.md](CURRICULUM.md). Reuse the Day 21 separate Forecast probe (52.00 → 53.00 for July only, then restore 52.00) and Day 23 Actual load/readback. The canonical July Forecast of 62,400.00 USD remains the comparator for the Budget probe after that restore.

## Exercise dependencies and instructor sign-off

1. Provision the base model and calendar before D02. Verify sample Actual, one Budget driver POV, roles and the workflow assignments before releasing any live lab.
2. Export version-matched scratch metadata for D06. Set up the form and Cube Views for D11–D15 before teaching the driver chain in D16–D20. Restore the July anchor slice after any write exercise.
3. Provide actual seed data, confirmed cutover and approved scratch copy for D21–D23. Reconcile the 2027 fixture row counts and Q1 revenue, then validate the prepared rule and variance views before D24–D26.
4. Confirm the Excel Add-In version and allowable submit behaviour, intended security roles, FX rates and migration mechanism before D27–D28. Use preconfigured capstone objects for D29–D30.

**Instructor verification required.** Record confirmed platform and client versions, model bindings and role, exact navigation and tested copy/load/calculation paths in the exercise records. Verify restores and collect evidence of actual execution separately. See [SOURCES.md](SOURCES.md) and the [chapter template](CHAPTER_TEMPLATE.md).
