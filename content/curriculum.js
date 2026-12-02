// Route and display metadata from CURRICULUM.md.
import { lessons } from './lessons.js';

const curriculum = [
  {
    "id": "m01",
    "week": 1,
    "title": "OneStream Fundamentals and Metadata",
    "summary": "Application structure, dimensions and metadata",
    "icon": "layers",
    "chapters": [
      {
        "id": "d01",
        "day": 1,
        "title": "Introduction to EPM, OneStream and Financial Planning",
        "practice": "Match Nova planning decisions to inputs, outputs and owners, then identify the sample planning cycle in the training app."
      },
      {
        "id": "d02",
        "day": 2,
        "title": "OneStream Application Overview, Navigation and End-to-End Planning Application Demonstration",
        "practice": "Follow an instructor-led trace from a revenue driver to the plan report and record the source and result."
      },
      {
        "id": "d03",
        "day": 3,
        "title": "Application Architecture, Cubes, Dimensions, Data Units and Data Intersections",
        "practice": "Build a FinancePlan POV and explain how one cell relates to its cube data unit."
      },
      {
        "id": "d04",
        "day": 4,
        "title": "Managing Standard Dimensions and User Defined Dimensions UD1–UD8",
        "practice": "Examine Nova's dimension assignments and classify UD1–UD3 and unused UD4–UD8."
      },
      {
        "id": "d05",
        "day": 5,
        "title": "Metadata Management, Shared Members and Alternate Hierarchies",
        "practice": "Compare the product rollups and verify one shared Product A member with two relationships."
      }
    ]
  },
  {
    "id": "m02",
    "week": 2,
    "title": "Application and Planning Configuration",
    "summary": "Scenario setup, planning assumptions and workflows",
    "icon": "sliders",
    "chapters": [
      {
        "id": "d06",
        "day": 6,
        "title": "Bulk Loading, Extracting and Managing Metadata",
        "practice": "Compare a version-matched extract with the metadata worksheet. Import a prepared scratch change under instructor control and verify the metadata diff."
      },
      {
        "id": "d07",
        "day": 7,
        "title": "Planning Process, Scenario Configuration and Planning Assumptions",
        "practice": "Inspect Actual, Budget and Forecast and record the period and assumptions available for plan input."
      },
      {
        "id": "d08",
        "day": 8,
        "title": "Planning Cube Configuration, Member Properties and Extensible Dimensionality Concepts",
        "practice": "Inspect FinancePlan assignments and member properties. Annotate a conceptual inheritance diagram."
      },
      {
        "id": "d09",
        "day": 9,
        "title": "Workflow Profiles, Workflow Hierarchy and Configuration",
        "practice": "Match each profile to its entity and each channel to its purpose. Review an instructor-managed workflow configuration."
      },
      {
        "id": "d10",
        "day": 10,
        "title": "Planning Workflow, Data Submission and Certification",
        "practice": "Submit a scoped test input, inspect review evidence and follow instructor-led certification of the disposable workflow unit."
      }
    ]
  },
  {
    "id": "m03",
    "week": 3,
    "title": "Cube Views and Planning Forms",
    "summary": "Points of view, data entry and dynamic forms",
    "icon": "grid",
    "chapters": [
      {
        "id": "d11",
        "day": 11,
        "title": "Introduction to Cube Views, Point of View and Member Filters",
        "practice": "Compare two Scenario POVs and preview three documented member filters."
      },
      {
        "id": "d12",
        "day": 12,
        "title": "Creating Cube Views, Formatting and Basic Calculations",
        "practice": "Build read-only views and reconcile the Q1 revenue column and July expense row totals."
      },
      {
        "id": "d13",
        "day": 13,
        "title": "Creating and Configuring Planning Input Forms",
        "practice": "Verify the revenue driver form and configure a scoped Operations expense form."
      },
      {
        "id": "d14",
        "day": 14,
        "title": "Data Entry, Data Spreading and Planning Adjustments",
        "practice": "Reconcile twelve approved scratch months and restore each opening cell state."
      },
      {
        "id": "d15",
        "day": 15,
        "title": "Cube View Parameters, Substitution Variables and Dynamic Forms",
        "practice": "Bind an Entity member list to a read-only Cube View and verify the local-currency result for each of three entities."
      }
    ]
  },
  {
    "id": "m04",
    "week": 4,
    "title": "Financial Planning and Budgeting",
    "summary": "Revenue, expenses, workforce, assets and cash",
    "icon": "chart",
    "chapters": [
      {
        "id": "d16",
        "day": 16,
        "title": "Revenue Planning — Assumptions, Drivers and Calculations",
        "practice": "Enter July units and price, validate monthly revenue and explain the annual roll-up."
      },
      {
        "id": "d17",
        "day": 17,
        "title": "Expense Planning — Operating Expenses and Departmental Budgeting",
        "practice": "Apply an uplift to fixed expense and verify variable product cost and both input scopes."
      },
      {
        "id": "d18",
        "day": 18,
        "title": "Workforce Planning — Headcount, Salary and Employee Cost Planning",
        "practice": "Enter headcount, salary and benefits and check monthly and July–December workforce costs."
      },
      {
        "id": "d19",
        "day": 19,
        "title": "Capital Expenditure Planning — Asset Budgeting and Depreciation",
        "practice": "Enter equipment cost and useful life. Verify in-service timing, depreciation and net book value."
      },
      {
        "id": "d20",
        "day": 20,
        "title": "Balance Sheet and Cash Flow Planning — Basic Drivers and Assumptions",
        "practice": "Enter working-capital assumptions, reconcile the cash bridge and tie the complete July balance sheet."
      }
    ]
  },
  {
    "id": "m05",
    "week": 5,
    "title": "Forecasting, Data Integration and Calculations",
    "summary": "Rolling forecasts, integrations and financial variance",
    "icon": "repeat",
    "chapters": [
      {
        "id": "d21",
        "day": 21,
        "title": "Forecasting — Rolling Forecast, Actuals and Forecast Scenarios",
        "practice": "Assemble the fixed-year estimate, revise July Forecast price and compare a forward horizon."
      },
      {
        "id": "d22",
        "day": 22,
        "title": "Data Management — Groups, Sequences, Steps, Scenario Copy and Basic Automation",
        "practice": "Check the full April Forms copy footprint, monitor the approved run and restore Forecast."
      },
      {
        "id": "d23",
        "day": 23,
        "title": "Data Integration — Data Sources, Transformation Rules, Mapping, Import, Validate and Load",
        "practice": "Diagnose SKU-X in Stage and reconcile the corrected January Actual Import load."
      },
      {
        "id": "d24",
        "day": 24,
        "title": "Introduction to Business Rules, Member Formulas and Driver-Based Calculations",
        "practice": "Trace a stored calculation and build a dynamic revenue check in a read-only Cube View."
      },
      {
        "id": "d25",
        "day": 25,
        "title": "Financial Reporting and Variance Analysis — Actual vs. Budget vs. Forecast",
        "practice": "Build an Actual versus Budget Cube View and extend it to a comparable Forecast period."
      }
    ]
  },
  {
    "id": "m06",
    "week": 6,
    "title": "Reporting, Administration and Practical Implementation",
    "summary": "Dashboards, security and an end-to-end implementation",
    "icon": "layout",
    "chapters": [
      {
        "id": "d26",
        "day": 26,
        "title": "Introduction to Dashboards and Basic Planning Dashboard Configuration",
        "practice": "Attach the read-only variance Cube View and verify that the entity selection reaches the report."
      },
      {
        "id": "d27",
        "day": 27,
        "title": "OneStream Excel Add-In — Quick Views, Data Retrieval and Submission",
        "practice": "Create and refresh a Quick View. Submit one approved Units value, independently verify it and restore the baseline."
      },
      {
        "id": "d28",
        "day": 28,
        "title": "Application Security, Multicurrency Planning and Application Migration Overview",
        "practice": "Compare intended role access, reconcile fixed-rate USD and inspect the approved training inventory."
      },
      {
        "id": "d29",
        "day": 29,
        "title": "End-to-End Planning Application — Practical Use Case",
        "practice": "Verify the prepared model and January Actual evidence. Trace the scoped July price probe through cash and Forecast variance."
      },
      {
        "id": "d30",
        "day": 30,
        "title": "Planning Process Review, Basic Troubleshooting, Revision and Q&A",
        "practice": "Diagnose a failed checkpoint, verify recovery and complete the representative final assessment."
      }
    ]
  }
];

export const modules = curriculum.map(module => ({
  ...module,
  chapters: module.chapters.map(chapter => ({ ...chapter, available: lessons.has(chapter.id) })),
}));

export const chapters = modules.flatMap(module => module.chapters.map(chapter => ({ ...chapter, moduleId: module.id })));
