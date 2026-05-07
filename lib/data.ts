export type TaskStatus = "not_started" | "in_progress" | "blocked" | "review" | "complete";

export type Subtask = {
  id: string;
  name: string;
  assignee: string;
  team: string;
  status: TaskStatus;
  dueDate: string;
  slaDays: number;
  dependsOn?: string[];
};

export type Request = {
  id: string;
  title: string;
  template: string;
  caseId: string;
  caseName: string;
  priority: "low" | "medium" | "high" | "urgent";
  createdBy: string;
  createdAt: string;
  dueDate: string;
  status: TaskStatus;
  subtasks: Subtask[];
  subscribers: string[];
};

export type Template = {
  id: string;
  name: string;
  category: string;
  description: string;
  defaultSubtasks: { name: string; team: string; slaDays: number }[];
  totalSlaDays: number;
  usageCount: number;
};

export const templates: Template[] = [
  {
    id: "tpl-website",
    name: "Settlement Website",
    category: "Notice & Communications",
    description: "Build and launch a class settlement website with notice content, claim form, and FAQ.",
    totalSlaDays: 14,
    usageCount: 247,
    defaultSubtasks: [
      { name: "Supply Content", team: "Project Management", slaDays: 3 },
      { name: "Develop Site", team: "Web Development", slaDays: 5 },
      { name: "QA Review", team: "Quality Assurance", slaDays: 2 },
      { name: "Counsel Approval", team: "Client Services", slaDays: 3 },
      { name: "Post Production", team: "Web Development", slaDays: 1 },
    ],
  },
  {
    id: "tpl-ivr",
    name: "IVR Setup",
    category: "Notice & Communications",
    description: "Provision a toll-free IVR line with scripted prompts for class member inquiries.",
    totalSlaDays: 10,
    usageCount: 134,
    defaultSubtasks: [
      { name: "Draft Script", team: "Project Management", slaDays: 2 },
      { name: "Counsel Review", team: "Client Services", slaDays: 3 },
      { name: "Provision Line", team: "Telecom", slaDays: 2 },
      { name: "Record Prompts", team: "Voice Production", slaDays: 2 },
      { name: "Test & Launch", team: "Quality Assurance", slaDays: 1 },
    ],
  },
  {
    id: "tpl-pobox",
    name: "PO Box Provisioning",
    category: "Mailing Services",
    description: "Establish a dedicated PO Box for the matter with mail forwarding rules.",
    totalSlaDays: 5,
    usageCount: 89,
    defaultSubtasks: [
      { name: "Reserve Box", team: "Mailing", slaDays: 1 },
      { name: "Configure Forwarding", team: "Mailing", slaDays: 2 },
      { name: "Update Notice Materials", team: "Project Management", slaDays: 2 },
    ],
  },
  {
    id: "tpl-qsf",
    name: "QSF Account Setup",
    category: "Banking & Disbursements",
    description: "Open a Qualified Settlement Fund account with the designated trustee.",
    totalSlaDays: 12,
    usageCount: 76,
    defaultSubtasks: [
      { name: "Trustee Engagement", team: "Banking", slaDays: 3 },
      { name: "Submit Documentation", team: "Banking", slaDays: 4 },
      { name: "Tax ID Filing", team: "Compliance", slaDays: 3 },
      { name: "Account Verification", team: "Banking", slaDays: 2 },
    ],
  },
  {
    id: "tpl-mailing",
    name: "Class Notice Mailing",
    category: "Mailing Services",
    description: "Print and mail court-approved notice to the certified class list.",
    totalSlaDays: 9,
    usageCount: 312,
    defaultSubtasks: [
      { name: "Finalize Class List", team: "Data Services", slaDays: 2 },
      { name: "Print Production", team: "Mailing", slaDays: 3 },
      { name: "Postage & Drop", team: "Mailing", slaDays: 1 },
      { name: "Bounce Processing", team: "Data Services", slaDays: 3 },
    ],
  },
  {
    id: "tpl-data",
    name: "Class List Validation",
    category: "Data Services",
    description: "Cleanse, dedupe, and address-verify a raw class member list from defendant.",
    totalSlaDays: 7,
    usageCount: 198,
    defaultSubtasks: [
      { name: "Intake & Profile", team: "Data Services", slaDays: 1 },
      { name: "Address Verification", team: "Data Services", slaDays: 2 },
      { name: "Dedupe & Cleanse", team: "Data Services", slaDays: 2 },
      { name: "QC & Sign-Off", team: "Quality Assurance", slaDays: 2 },
    ],
  },
  {
    id: "tpl-disburse",
    name: "Disbursement Wave",
    category: "Banking & Disbursements",
    description: "Issue payment wave to approved claimants via check, ACH, or digital payout.",
    totalSlaDays: 11,
    usageCount: 156,
    defaultSubtasks: [
      { name: "Final Eligibility Pull", team: "Data Services", slaDays: 2 },
      { name: "Payment File Generation", team: "Disbursements", slaDays: 2 },
      { name: "Counsel Sign-Off", team: "Client Services", slaDays: 2 },
      { name: "Fund Transfer", team: "Banking", slaDays: 2 },
      { name: "Issue Payments", team: "Disbursements", slaDays: 2 },
      { name: "Reconciliation", team: "Disbursements", slaDays: 1 },
    ],
  },
  {
    id: "tpl-tax",
    name: "1099 Tax Reporting",
    category: "Banking & Disbursements",
    description: "Prepare and file year-end 1099 forms for qualifying disbursements.",
    totalSlaDays: 15,
    usageCount: 42,
    defaultSubtasks: [
      { name: "Aggregate Disbursements", team: "Disbursements", slaDays: 3 },
      { name: "Form Preparation", team: "Compliance", slaDays: 5 },
      { name: "Recipient Mailing", team: "Mailing", slaDays: 4 },
      { name: "IRS Filing", team: "Compliance", slaDays: 3 },
    ],
  },
];

export const requests: Request[] = [
  {
    id: "REQ-2841",
    title: "Launch settlement website for In re Apex Logistics",
    template: "Settlement Website",
    caseId: "C-21947",
    caseName: "In re Apex Logistics Wage & Hour",
    priority: "high",
    createdBy: "You",
    createdAt: "2026-04-28",
    dueDate: "2026-05-12",
    status: "in_progress",
    subscribers: ["R. Patel", "M. Chen", "A. Diaz"],
    subtasks: [
      {
        id: "st-1",
        name: "Supply Content",
        assignee: "M. Chen",
        team: "Project Management",
        status: "complete",
        dueDate: "2026-05-01",
        slaDays: 3,
      },
      {
        id: "st-2",
        name: "Develop Site",
        assignee: "J. Okafor",
        team: "Web Development",
        status: "in_progress",
        dueDate: "2026-05-06",
        slaDays: 5,
        dependsOn: ["st-1"],
      },
      {
        id: "st-3",
        name: "QA Review",
        assignee: "Unassigned",
        team: "Quality Assurance",
        status: "not_started",
        dueDate: "2026-05-08",
        slaDays: 2,
        dependsOn: ["st-2"],
      },
      {
        id: "st-4",
        name: "Counsel Approval",
        assignee: "R. Patel",
        team: "Client Services",
        status: "not_started",
        dueDate: "2026-05-11",
        slaDays: 3,
        dependsOn: ["st-3"],
      },
      {
        id: "st-5",
        name: "Post Production",
        assignee: "J. Okafor",
        team: "Web Development",
        status: "not_started",
        dueDate: "2026-05-12",
        slaDays: 1,
        dependsOn: ["st-4"],
      },
    ],
  },
  {
    id: "REQ-2839",
    title: "Provision IVR line for Greenfield Securities matter",
    template: "IVR Setup",
    caseId: "C-21902",
    caseName: "Greenfield Securities Class Action",
    priority: "medium",
    createdBy: "M. Chen",
    createdAt: "2026-04-25",
    dueDate: "2026-05-09",
    status: "blocked",
    subscribers: ["You"],
    subtasks: [
      { id: "ivr-1", name: "Draft Script", assignee: "M. Chen", team: "Project Management", status: "complete", dueDate: "2026-04-29", slaDays: 2 },
      { id: "ivr-2", name: "Counsel Review", assignee: "R. Patel", team: "Client Services", status: "blocked", dueDate: "2026-05-02", slaDays: 3, dependsOn: ["ivr-1"] },
      { id: "ivr-3", name: "Provision Line", assignee: "Unassigned", team: "Telecom", status: "not_started", dueDate: "2026-05-04", slaDays: 2, dependsOn: ["ivr-2"] },
      { id: "ivr-4", name: "Record Prompts", assignee: "Unassigned", team: "Voice Production", status: "not_started", dueDate: "2026-05-08", slaDays: 2, dependsOn: ["ivr-3"] },
      { id: "ivr-5", name: "Test & Launch", assignee: "Unassigned", team: "Quality Assurance", status: "not_started", dueDate: "2026-05-09", slaDays: 1, dependsOn: ["ivr-4"] },
    ],
  },
  {
    id: "REQ-2837",
    title: "Disbursement wave 2 — Marlowe Tech retirees",
    template: "Disbursement Wave",
    caseId: "C-21704",
    caseName: "Marlowe Tech ERISA Litigation",
    priority: "urgent",
    createdBy: "You",
    createdAt: "2026-04-22",
    dueDate: "2026-05-07",
    status: "in_progress",
    subscribers: ["R. Patel", "T. Nguyen", "A. Diaz", "S. Mehta"],
    subtasks: [
      { id: "d-1", name: "Final Eligibility Pull", assignee: "T. Nguyen", team: "Data Services", status: "complete", dueDate: "2026-04-26", slaDays: 2 },
      { id: "d-2", name: "Payment File Generation", assignee: "A. Diaz", team: "Disbursements", status: "complete", dueDate: "2026-04-28", slaDays: 2 },
      { id: "d-3", name: "Counsel Sign-Off", assignee: "R. Patel", team: "Client Services", status: "review", dueDate: "2026-04-30", slaDays: 2 },
      { id: "d-4", name: "Fund Transfer", assignee: "K. Hayashi", team: "Banking", status: "not_started", dueDate: "2026-05-03", slaDays: 2 },
      { id: "d-5", name: "Issue Payments", assignee: "A. Diaz", team: "Disbursements", status: "not_started", dueDate: "2026-05-05", slaDays: 2 },
      { id: "d-6", name: "Reconciliation", assignee: "A. Diaz", team: "Disbursements", status: "not_started", dueDate: "2026-05-07", slaDays: 1 },
    ],
  },
  {
    id: "REQ-2834",
    title: "PO Box for Hartwell Insurance class notice",
    template: "PO Box Provisioning",
    caseId: "C-21856",
    caseName: "Hartwell Insurance Misclassification",
    priority: "low",
    createdBy: "L. Brennan",
    createdAt: "2026-04-30",
    dueDate: "2026-05-05",
    status: "in_progress",
    subscribers: ["You"],
    subtasks: [
      { id: "po-1", name: "Reserve Box", assignee: "L. Brennan", team: "Mailing", status: "complete", dueDate: "2026-05-01", slaDays: 1 },
      { id: "po-2", name: "Configure Forwarding", assignee: "L. Brennan", team: "Mailing", status: "in_progress", dueDate: "2026-05-03", slaDays: 2 },
      { id: "po-3", name: "Update Notice Materials", assignee: "You", team: "Project Management", status: "not_started", dueDate: "2026-05-05", slaDays: 2 },
    ],
  },
  {
    id: "REQ-2830",
    title: "Validate class list — Cordova Foods plaintiffs",
    template: "Class List Validation",
    caseId: "C-21988",
    caseName: "Cordova Foods PAGA Action",
    priority: "high",
    createdBy: "You",
    createdAt: "2026-04-29",
    dueDate: "2026-05-06",
    status: "review",
    subscribers: ["T. Nguyen"],
    subtasks: [
      { id: "v-1", name: "Intake & Profile", assignee: "T. Nguyen", team: "Data Services", status: "complete", dueDate: "2026-04-30", slaDays: 1 },
      { id: "v-2", name: "Address Verification", assignee: "T. Nguyen", team: "Data Services", status: "complete", dueDate: "2026-05-02", slaDays: 2 },
      { id: "v-3", name: "Dedupe & Cleanse", assignee: "T. Nguyen", team: "Data Services", status: "complete", dueDate: "2026-05-04", slaDays: 2 },
      { id: "v-4", name: "QC & Sign-Off", assignee: "You", team: "Quality Assurance", status: "review", dueDate: "2026-05-06", slaDays: 2 },
    ],
  },
  {
    id: "REQ-2828",
    title: "1099 reporting for FY2025 disbursements — Apex matter",
    template: "1099 Tax Reporting",
    caseId: "C-21947",
    caseName: "In re Apex Logistics Wage & Hour",
    priority: "medium",
    createdBy: "K. Hayashi",
    createdAt: "2026-04-15",
    dueDate: "2026-04-30",
    status: "complete",
    subscribers: ["You", "R. Patel"],
    subtasks: [
      { id: "tax-1", name: "Aggregate Disbursements", assignee: "A. Diaz", team: "Disbursements", status: "complete", dueDate: "2026-04-18", slaDays: 3 },
      { id: "tax-2", name: "Form Preparation", assignee: "K. Hayashi", team: "Compliance", status: "complete", dueDate: "2026-04-23", slaDays: 5 },
      { id: "tax-3", name: "Recipient Mailing", assignee: "L. Brennan", team: "Mailing", status: "complete", dueDate: "2026-04-27", slaDays: 4 },
      { id: "tax-4", name: "IRS Filing", assignee: "K. Hayashi", team: "Compliance", status: "complete", dueDate: "2026-04-30", slaDays: 3 },
    ],
  },
];

export const myOpenTasks = [
  {
    requestId: "REQ-2837",
    requestTitle: "Disbursement wave 2 — Marlowe Tech retirees",
    taskName: "Reconciliation",
    dueDate: "2026-05-07",
    priority: "urgent" as const,
  },
  {
    requestId: "REQ-2834",
    requestTitle: "PO Box for Hartwell Insurance class notice",
    taskName: "Update Notice Materials",
    dueDate: "2026-05-05",
    priority: "low" as const,
  },
  {
    requestId: "REQ-2830",
    requestTitle: "Validate class list — Cordova Foods plaintiffs",
    taskName: "QC & Sign-Off",
    dueDate: "2026-05-06",
    priority: "high" as const,
  },
];
