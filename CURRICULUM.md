# Curriculum

Thirty beginner sessions, one hour each, over six weeks. Each row maps the full syllabus topic to a primary exercise and tangible learner evidence. Day and exercise IDs are stable.

## Module 1. OneStream Fundamentals and Metadata

| Day | Syllabus | Plan and evidence | Requires |
| --- | --- | --- | --- |
| D01 | Introduction to EPM, OneStream and Financial Planning. | EX-D01-01. Read July Budget revenue, reconcile its drivers and classify sample scenario values. | Start Here orientation during this session |
| D02 | OneStream Application Overview, Navigation and End-to-End Planning Application Demonstration. | EX-D02-01. Follow an instructor-led trace from a revenue driver to the plan report and record the source and result. | D01 |
| D03 | Application Architecture, Cubes, Dimensions, Data Units and Data Intersections. | EX-D03-01. Inspect FinancePlan cube assignments and compare two monthly intersections and their data units. | D02 |
| D04 | Managing Standard Dimensions and User Defined Dimensions UD1–UD8. | EX-D04-01. Examine Nova's dimension assignments and classify UD1–UD3 and unused UD4–UD8. | D03 |
| D05 | Metadata Management, Shared Members and Alternate Hierarchies. | EX-D05-01. Extend a disposable hierarchy, add an alternate ProductC relationship, compare rollups and document recovery. | D04 |

## Module 2. Application and Planning Configuration

| Day | Syllabus | Plan and evidence | Requires |
| --- | --- | --- | --- |
| D06 | Bulk Loading, Extracting and Managing Metadata. | EX-D06-01. Compare a version-matched extract with the metadata worksheet. Import a prepared scratch change under instructor control and verify the metadata diff. | D05 |
| D07 | Planning Process, Scenario Configuration and Planning Assumptions. | EX-D07-01. Inspect Actual, Budget and Forecast and record the period and assumptions available for plan input. | D03, D06 |
| D08 | Planning Cube Configuration, Member Properties and Extensible Dimensionality Concepts. | EX-D08-01. Check effective FinancePlan assignments and Account Types, then verify a reversible description edit and compare extension designs. | D04, D07 |
| D09 | Workflow Profiles, Workflow Hierarchy and Configuration. | EX-D09-01. Verify entity assignments and configure the prepared Budget Forms child and its form profile. Confirm the separate review dependency. | D07, D08 |
| D10 | Planning Workflow, Data Submission and Certification. | EX-D10-01. Save and submit a scoped Units edit. Follow authorised review and certification, and investigate the recovery and Module 3 handoff. | D09 |

## Module 3. Cube Views and Planning Forms

| Day | Syllabus | Plan and evidence | Requires |
| --- | --- | --- | --- |
| D11 | Introduction to Cube Views, Point of View and Member Filters. | EX-D11-01. Compare two Scenario POVs and preview three documented member filters. | D03, D10 |
| D12 | Creating Cube Views, Formatting and Basic Calculations. | EX-D12-01 and EX-D12-02. Configure read-only views and reconcile the formatted Q1 revenue column and July expense row totals. | D11 |
| D13 | Creating and Configuring Planning Input Forms. | EX-D13-01 and EX-D13-02. Verify the driver form and configure the expense form. Compare writable cells and protected outputs. | D09, D12 |
| D14 | Data Entry, Data Spreading and Planning Adjustments. | EX-D14-01. Enter a scratch value, use Fill or monthly entry, verify the twelve-month total and recover the full opening state. | D13 |
| D15 | Cube View Parameters, Substitution Variables and Dynamic Forms. | EX-D15-01. Configure a scoped Entity member list, bind it to a read-only view and verify three local-currency POVs. | D13, D14 |

## Module 4. Financial Planning and Budgeting

| Day | Syllabus | Plan and evidence | Requires |
| --- | --- | --- | --- |
| D16 | Revenue Planning — Assumptions, Drivers and Calculations. | EX-D16-01. Enter July units and price. Validate monthly revenue and explain the annual roll-up. | D15 |
| D17 | Expense Planning — Operating Expenses and Departmental Budgeting. | EX-D17-01. Apply an uplift to comparable fixed cost, enter DeptOpex and verify its scope alongside variable COGS. | D16 |
| D18 | Workforce Planning — Headcount, Salary and Employee Cost Planning. | EX-D18-01. Enter headcount, salary and benefits in the prepared cube form. Verify monthly and July–December costs. | D17 |
| D19 | Capital Expenditure Planning — Asset Budgeting and Depreciation. | EX-D19-01. Enter the equipment addition and useful life. Check in-service timing, depreciation and net book value. | D18 |
| D20 | Balance Sheet and Cash Flow Planning — Basic Drivers and Assumptions. | EX-D20-01. Enter working-capital assumptions, reconcile the July cash bridge and tie the full simplified balance sheet. | D16–D19 |

## Module 5. Forecasting, Data Integration and Calculations

| Day | Syllabus | Plan and evidence | Requires |
| --- | --- | --- | --- |
| D21 | Forecasting — Rolling Forecast, Actuals and Forecast Scenarios. | EX-D21-01. Assemble the fixed-year estimate, revise July Forecast price and compare the forward horizon. | D07, D16, D20 |
| D22 | Data Management — Groups, Sequences, Steps, Scenario Copy and Basic Automation. | EX-D22-01. Verify both complete April Forms populations, run the approved scope, monitor and restore. | D21 |
| D23 | Data Integration — Data Sources, Transformation Rules, Mapping, Import, Validate and Load. | EX-D23-01. Diagnose SKU-X in staging and reconcile the three corrected January Actual Import rows. | D06, D09, D22 |
| D24 | Introduction to Business Rules, Member Formulas and Driver-Based Calculations. | EX-D24-01. Follow the prepared stored logic and implement a dynamic named-column revenue check. | D16–D19, D23 |
| D25 | Financial Reporting and Variance Analysis — Actual vs. Budget vs. Forecast. | EX-D25-01. Build the Q1 Actual versus Budget Cube View and extend it to a comparable July Forecast report. | D21, D23, D24 |

## Module 6. Reporting, Administration and Practical Implementation

| Day | Syllabus | Plan and evidence | Requires |
| --- | --- | --- | --- |
| D26 | Introduction to Dashboards and Basic Planning Dashboard Configuration. | EX-D26-01. Attach the read-only variance Cube View and verify that an entity selection reaches the report. | D15, D25 |
| D27 | OneStream Excel Add-In — Quick Views, Data Retrieval and Submission. | EX-D27-01. Create and refresh a Quick View. Submit one approved Units value, independently verify and restore it. | D13, D25 and compatible Add-In |
| D28 | Application Security, Multicurrency Planning and Application Migration Overview. | EX-D28-01. Compare approved role access, reconcile fixed-rate USD and review a training extract inventory. | D09, D20, D23, D25 |
| D29 | End-to-End Planning Application — Practical Use Case. | EX-D29-01. Reuse the prepared model and January Actual evidence. Trace the scoped July UnitPrice probe through cash and the Forecast comparison. | D10, D15, D16–D26, D28 |
| D30 | Planning Process Review, Basic Troubleshooting, Revision and Q&A. | EX-D30-01. Diagnose a failed checkpoint and verify recovery. Discuss the capstone evidence and complete the representative final assessment. | D29 |

## Session timing and assessments

- Standard days use 10 min Learn, 10 min Explore, 30 min Implement and 10 min knowledge check and summary. D01 includes orientation in Learn. Each knowledge check targets five questions with explanations, an 80% suggested threshold and unlimited retries.
- Prototype days D04 and D12 use 5 min introduction, 10 min concepts, 5 min visual demonstration, 25 min guided practice, 10 min independent practice and 5 min knowledge check and recap. Instructors can use the rehearsal track when sandbox access is pending. Optional extension work is outside the hour.
- D01–D03 use the 60-minute pacing listed within each chapter. D05 includes a five-minute module review in its last ten minutes. Later module reviews follow the lesson's scheduled recap. Extended review and optional independent challenges are outside scheduled time.
- Module 1 has five questions per chapter and a four-case review. Completion requires the five chapter records and the module evidence checklist. The [metadata recovery checkpoint](resources/metadata-recovery-checkpoint.txt) supplies the D06 handoff.
- Module 2 uses 60 minutes per chapter, with a five-minute four-case review in the last ten minutes of D10. Completion requires five chapter records and the module evidence checklist. The [planning configuration checklist](resources/planning-configuration-checklist.txt) and [planning recovery checkpoint](resources/planning-recovery-checkpoint.txt) cover the Module 3 handoff.
- Module 3 uses 60 minutes per chapter. D15 schedules five minutes of independent practice and ten minutes for the chapter check and module review. Completion requires the five chapter records and the module evidence checklist. The [member-filter reference](resources/member-filter-reference.txt), [sample designs](resources/cube-view-report-designs.txt) and [Forms validation and recovery checkpoint](resources/forms-recovery-checkpoint.txt) support practice and the Module 4 handoff.
- Module 4 uses 60 minutes per chapter. D20 reserves the final ten minutes for a chapter check and five-minute module review, after five minutes of independent practice. Completion requires the five chapter records and the module evidence checklist. Use the [assumptions](resources/nova-planning-assumptions.csv), [expected outputs](resources/nova-planning-expected.csv) and [integrated July checkpoint](resources/financial-planning-checkpoint.txt) for rehearsal and the Module 5 handoff.
- Module 5 uses 60 minutes per chapter. D25 reserves five minutes at the end for the module review. Use the [Q1 Actuals extract](resources/nova-actuals-q1.csv) and the [forecast and integration recovery checkpoint](resources/forecast-integration-checkpoint.txt). The checkpoint lists the configured January file layout and the evidence needed for Module 6.
- D29 uses 5 min briefing, 5 min Explore, 40 min capstone implementation and 10 min chapter check and evidence capture. D30 uses 5 min revision, 5 min diagnostic Explore, 25 min practical assessment, 10 min chapter check and 15 min module review and Q&A.
- Module 6 completes the 30-chapter course. Day 30 has the representative course assessment. The [revision guide](resources/course-revision-guide.txt) has additional cases and instructor prompts. The capstone workspace reuses prior deliverables and the [readiness and reviewer handoff](resources/capstone-readiness.txt). Use the Day 29 implementation and Day 30 review blocks for the required tasks. The extended capstone is optional and outside the scheduled 30 hours.
- Review the scoped POV, one controlled July Budget change, the cash and balance sheet reconciliation, a like-for-like variance and workflow recovery. Use the separate January Actual evidence and the restored Day 21 Forecast revision. Identify scope and recovery before any live write.
- The implementation rubric totals 100: requirements and solution understanding (10), metadata and configuration (15), Cube Views and forms (15), financial models (25), integration and forecasting (15), reporting and analysis (10), and validation, troubleshooting and handover (10). The suggested threshold is 80. Browser knowledge checks are recorded separately from instructor review. Neither checkboxes nor browser results verify work in OneStream.
- Preconfigure the base model, instructor-only security and workflow controls and baseline data to fit 30 hours. Exercises that depend on an unavailable feature, role or Add-In can be demonstrated or practised conceptually. Record live competency separately when the learner can perform the exercise in the sandbox.
