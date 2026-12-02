export type NavCategory =
  | "Audit"
  | "Taxes"
  | "Business Setup"
  | "Registrations"
  | "Compliance"
  | "Advisory";

export type ServiceSlug =
  | "virtual-cfo"
  | "business-advisory"
  | "process-automation"
  | "compliance-services"
  | "startup-advisory"
  | "statutory-tax-audits"
  | "gst-representation"
  | "statutory-audit"
  | "tax-audit"
  | "audit-readiness"
  | "audit-coordination"
  | "gst-notices"
  | "gst-orders"
  | "tax-representation"
  | "tax-compliance"
  | "entity-selection"
  | "company-formation"
  | "initial-compliance"
  | "company-registration"
  | "llp-registration"
  | "gst-registration"
  | "professional-tax"
  | "roc-mca"
  | "accounting";

export interface ServiceDetailData {
  slug: ServiceSlug;
  category: NavCategory;
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  heroText: string;
  lead: string;
  activities: string[];
  enquiryLabel: string;
}

export const practiceAreas: Array<{
  slug: ServiceSlug;
  number: string;
  title: string;
  text: string;
  className: string;
}> = [
  {
    slug: "virtual-cfo",
    number: "01",
    title: "Virtual CFO Services",
    text: "Financial oversight, reporting and decision support structured around business requirements.",
    className: "service-card service-card--wide",
  },
  {
    slug: "business-advisory",
    number: "02",
    title: "Business Advisory & Consulting",
    text: "Financial and commercial guidance relating to decisions across the business lifecycle.",
    className: "service-card",
  },
  {
    slug: "process-automation",
    number: "03",
    title: "Business Process Automation",
    text: "Process review and technology-led workflow improvement for finance and compliance functions.",
    className: "service-card service-card--green",
  },
  {
    slug: "compliance-services",
    number: "04",
    title: "Compliance Services",
    text: "Coordinated support for recurring accounting, tax and regulatory compliance requirements.",
    className: "service-card service-card--lines",
  },
  {
    slug: "startup-advisory",
    number: "05",
    title: "Startup Advisory & Support",
    text: "Entity setup, financial structuring and compliance guidance for early-stage businesses.",
    className: "service-card",
  },
  {
    slug: "statutory-tax-audits",
    number: "06",
    title: "Statutory & Tax Audits",
    text: "Statutory and tax audit engagements conducted in accordance with applicable professional requirements.",
    className: "service-card",
  },
  {
    slug: "gst-representation",
    number: "07",
    title: "GST Notices, Orders & Representation",
    text: "Professional assistance with GST notices, proceedings, orders and representation.",
    className: "service-card service-card--wide",
  },
];

export const serviceCatalog: Record<ServiceSlug, ServiceDetailData> = {
  "virtual-cfo": {
    slug: "virtual-cfo",
    category: "Advisory",
    eyebrow: "Virtual CFO Services",
    titlePrefix: "Virtual CFO",
    titleAccent: "service information.",
    heroText:
      "Financial reporting, review and decision-support activities that may form part of an agreed scope.",
    lead: "Virtual CFO services may include financial oversight, management information and planning support within a defined engagement scope.",
    activities: [
      "Management information and reporting",
      "Cash flow review and planning",
      "Budgeting and financial analysis",
      "Finance process review",
      "Compliance coordination",
      "Decision-support information",
    ],
    enquiryLabel: "Virtual CFO Services",
  },
  "business-advisory": {
    slug: "business-advisory",
    category: "Advisory",
    eyebrow: "Advisory · Business Consulting",
    titlePrefix: "Business Advisory",
    titleAccent: "& consulting.",
    heroText:
      "Financial and commercial guidance relating to operational, structural and growth decisions across the business lifecycle.",
    lead: "Business advisory engagements focus on structured financial evaluation, capital planning and commercial clarity within agreed terms.",
    activities: [
      "Financial modelling and projections",
      "Working capital and liquidity assessment",
      "Capital structure and funding evaluation",
      "Unit economics and margin review",
      "Transaction and restructuring support",
      "Periodic management review discussions",
    ],
    enquiryLabel: "Business Advisory & Consulting",
  },
  "process-automation": {
    slug: "process-automation",
    category: "Advisory",
    eyebrow: "Operations · Finance Systems",
    titlePrefix: "Business Process",
    titleAccent: "automation.",
    heroText:
      "Process review and technology-led workflow improvement for accounting, reporting and compliance functions.",
    lead: "Process automation engagements review existing finance workflows and help establish structured, traceable reporting and reconciliation systems.",
    activities: [
      "Finance and accounting workflow mapping",
      "Accounting software and ERP configuration review",
      "Automated reconciliation workflow design",
      "MIS reporting template standardization",
      "Document trail and approval control setup",
      "Periodic compliance tracking structures",
    ],
    enquiryLabel: "Business Process Automation",
  },
  "compliance-services": {
    slug: "compliance-services",
    category: "Compliance",
    eyebrow: "Compliance Services",
    titlePrefix: "Recurring",
    titleAccent: "compliance support.",
    heroText:
      "Coordinated support for recurring accounting, direct tax, indirect tax and corporate regulatory requirements.",
    lead: "Compliance services provide structured calendars, reconciliations and filing coordination aligned with statutory timelines.",
    activities: [
      "Periodic GST return preparation and reconciliation",
      "TDS computation, challan tracking and returns",
      "Income tax return preparation and computation",
      "ROC / MCA annual and event-based filings",
      "Books of account review and closing schedules",
      "Statutory due-date calendar tracking",
    ],
    enquiryLabel: "Compliance Services",
  },
  "startup-advisory": {
    slug: "startup-advisory",
    category: "Business Setup",
    eyebrow: "Business Setup · Planning",
    titlePrefix: "Startup Advisory",
    titleAccent: "& setup support.",
    heroText:
      "Entity structuring, initial registrations, financial planning and compliance readiness for early-stage businesses.",
    lead: "Startup advisory engagements cover practical guidance from initial entity evaluation through foundational registrations and reporting setup.",
    activities: [
      "Entity structure comparison and selection",
      "Incorporation and foundational registration support",
      "DPIIT / startup compliance orientation",
      "Initial accounting and internal control setup",
      "Founder cap-table and equity record hygiene",
      "Early-stage cash runway and budget tracking",
    ],
    enquiryLabel: "Startup Advisory & Support",
  },
  "statutory-tax-audits": {
    slug: "statutory-tax-audits",
    category: "Audit",
    eyebrow: "Audit & Assurance",
    titlePrefix: "Statutory &",
    titleAccent: "tax audits.",
    heroText:
      "Independent statutory and tax audit engagements conducted in accordance with applicable standards and legal requirements.",
    lead: "Audit engagements are executed with documented verification procedures, independence and compliance with applicable auditing standards.",
    activities: [
      "Statutory audit under the Companies Act, 2013",
      "Tax audit under Section 44AB of the Income-tax Act",
      "Internal controls and financial statement review",
      "Schedule III disclosures and presentation checks",
      "Audit documentation and working paper review",
      "Management representation and reporting coordination",
    ],
    enquiryLabel: "Statutory & Tax Audits",
  },
  "gst-representation": {
    slug: "gst-representation",
    category: "Taxes",
    eyebrow: "Taxes · GST Representation",
    titlePrefix: "GST Notices,",
    titleAccent: "orders & representation.",
    heroText:
      "Structured review of GST notices, factual reconciliations, replies and professional representation before applicable authorities.",
    lead: "GST representation services focus on examining notice grounds, reconciling statutory records and preparing documented responses.",
    activities: [
      "Notice and show-cause examination (ASMT-10, DRC-01)",
      "GSTR-2B, GSTR-3B and books reconciliation",
      "Drafting factual and legal submissions",
      "Adjudication and appellate hearing preparation",
      "Order review and rectification or appeal assessment",
      "Representation before GST authorities as authorized",
    ],
    enquiryLabel: "GST Notices, Orders & Representation",
  },
  "statutory-audit": {
    slug: "statutory-audit",
    category: "Audit",
    eyebrow: "Audit · Assurance",
    titlePrefix: "Statutory",
    titleAccent: "audit services.",
    heroText:
      "Independent examination of financial statements conducted in accordance with the Companies Act and auditing standards.",
    lead: "Statutory audit engagements evaluate whether financial statements present a true and fair view in line with applicable accounting standards.",
    activities: [
      "Audit planning and materiality assessment",
      "Evaluation of internal financial controls",
      "Substantive testing of ledger balances and transactions",
      "Verification of statutory dues and disclosures",
      "Compliance review with Accounting Standards / Ind AS",
      "Issuance of independent auditor’s report and CARO reporting",
    ],
    enquiryLabel: "Statutory & Tax Audits",
  },
  "tax-audit": {
    slug: "tax-audit",
    category: "Audit",
    eyebrow: "Audit · Assurance",
    titlePrefix: "Tax audit",
    titleAccent: "under income tax law.",
    heroText:
      "Verification and reporting under Section 44AB of the Income-tax Act, 1961 including Form 3CA/3CB and Form 3CD.",
    lead: "Tax audit engagements review books of account, disallowances, TDS compliance and statutory disclosures required under income tax law.",
    activities: [
      "Verification of eligibility and turnover thresholds",
      "Review of TDS deductions, deposits and returns",
      "Assessment of Section 40A, 43B and ICDS adjustments",
      "Reconciliation of Form 26AS, AIS and GST filings",
      "Preparation of Form 3CD schedules and clauses",
      "Certification and e-filing coordination on the portal",
    ],
    enquiryLabel: "Statutory & Tax Audits",
  },
  "audit-readiness": {
    slug: "audit-readiness",
    category: "Audit",
    eyebrow: "Audit · Support",
    titlePrefix: "Audit",
    titleAccent: "readiness review.",
    heroText:
      "Pre-audit review of accounting schedules, reconciliations and supporting records prior to statutory or external audits.",
    lead: "Audit readiness helps finance teams organize trial balances, supporting schedules and documentation before formal audit fieldwork begins.",
    activities: [
      "Trial balance and general ledger scrutiny",
      "Bank, receivable and payable reconciliation checks",
      "Fixed asset register and depreciation schedule review",
      "GST, TDS and statutory liability tie-outs",
      "Identification of missing vouchers or supporting contracts",
      "Preparation of standard audit PBC (Provided by Client) files",
    ],
    enquiryLabel: "Statutory & Tax Audits",
  },
  "audit-coordination": {
    slug: "audit-coordination",
    category: "Audit",
    eyebrow: "Audit · Support",
    titlePrefix: "Audit",
    titleAccent: "coordination support.",
    heroText:
      "Structured information management and query tracking during statutory, internal or group audit cycles.",
    lead: "Audit coordination supports management in organizing responses, schedules and documentation flows during ongoing audit engagements.",
    activities: [
      "Centralized tracking of auditor information requests",
      "Preparation of supporting financial schedules",
      "Inter-departmental data gathering and verification",
      "Drafting financial statement notes and annexures",
      "Resolution tracking for audit observations",
      "Post-audit closure and filing follow-through",
    ],
    enquiryLabel: "Statutory & Tax Audits",
  },
  "gst-notices": {
    slug: "gst-notices",
    category: "Taxes",
    eyebrow: "Taxes · GST Matters",
    titlePrefix: "GST notices",
    titleAccent: "& reply drafting.",
    heroText:
      "Detailed analysis of GST scrutiny notices, mismatch intimations and show-cause notices with structured documentation.",
    lead: "Each GST notice is evaluated against return records, input tax credit registers and statutory provisions before preparing a documented reply.",
    activities: [
      "Review of ASMT-10, DRC-01A and DRC-01 notices",
      "GSTR-1 vs GSTR-3B and GSTR-2B vs books reconciliation",
      "Input tax credit eligibility and Rule 36(4) / Section 16 checks",
      "Compilation of invoices, e-way bills and payment proofs",
      "Drafting structured replies on the GST portal",
      "Tracking hearing dates and follow-up submissions",
    ],
    enquiryLabel: "GST Notices, Orders & Representation",
  },
  "gst-orders": {
    slug: "gst-orders",
    category: "Taxes",
    eyebrow: "Taxes · GST Matters",
    titlePrefix: "GST orders",
    titleAccent: "& next-step assessment.",
    heroText:
      "Review of adjudication orders, demand computations and evaluation of rectification or appellate options within statutory timelines.",
    lead: "GST order review assesses factual findings, procedural compliance and limitation periods to determine appropriate statutory next steps.",
    activities: [
      "Examination of DRC-07 and adjudication orders",
      "Verification of tax, interest and penalty calculations",
      "Assessment of rectification eligibility under Section 161",
      "Evaluation of appellate grounds under Section 107",
      "Pre-deposit calculation and documentation review",
      "Preparation of appeal memorandums and annexures",
    ],
    enquiryLabel: "GST Notices, Orders & Representation",
  },
  "tax-representation": {
    slug: "tax-representation",
    category: "Taxes",
    eyebrow: "Taxes · Representation",
    titlePrefix: "Tax",
    titleAccent: "representation.",
    heroText:
      "Authorized representation and written submissions in direct and indirect tax proceedings before applicable authorities.",
    lead: "Tax representation engagements focus on clear factual presentation, statutory backing and timely responses across assessment and appeal stages.",
    activities: [
      "Income tax scrutiny and reassessment response support",
      "Faceless assessment written submissions and annexures",
      "GST adjudication and appellate representation",
      "Rectification and refund follow-up proceedings",
      "Compilation of documentary evidence and reconciliations",
      "Personal hearing attendance where authorized",
    ],
    enquiryLabel: "GST Notices, Orders & Representation",
  },
  "tax-compliance": {
    slug: "tax-compliance",
    category: "Taxes",
    eyebrow: "Taxes · Filings & Reconciliations",
    titlePrefix: "Tax",
    titleAccent: "compliance.",
    heroText:
      "Periodic direct and indirect tax filings, advance tax computations, TDS returns and statutory reconciliations.",
    lead: "Tax compliance services help businesses and individuals meet recurring income tax, TDS and GST filing obligations accurately and on schedule.",
    activities: [
      "Monthly and quarterly GST return filings",
      "Quarterly TDS / TCS return preparation and Form 16/16A",
      "Advance tax and self-assessment tax calculations",
      "Annual income tax return preparation (ITR)",
      "AIS, TIS and Form 26AS reconciliation",
      "Annual GST return (GSTR-9 / 9C) coordination",
    ],
    enquiryLabel: "Compliance Services",
  },
  "entity-selection": {
    slug: "entity-selection",
    category: "Business Setup",
    eyebrow: "Business Setup · Planning",
    titlePrefix: "Entity",
    titleAccent: "selection guidance.",
    heroText:
      "Comparative assessment of Proprietorship, Partnership, LLP and Private Limited structures based on liability, tax and compliance needs.",
    lead: "Choosing the right legal form affects governance, taxation, fundraising flexibility and ongoing statutory compliance obligations.",
    activities: [
      "Proprietorship, Partnership, LLP and Company comparison",
      "Ownership, liability and governance structure review",
      "Direct tax and profit-distribution implications",
      "Recurring ROC and audit compliance expectations",
      "Future equity or investor readiness considerations",
      "Name availability and object clause planning",
    ],
    enquiryLabel: "Startup Advisory & Support",
  },
  "company-formation": {
    slug: "company-formation",
    category: "Business Setup",
    eyebrow: "Business Setup · Formation",
    titlePrefix: "Company",
    titleAccent: "formation support.",
    heroText:
      "End-to-end documentation and filing support for incorporating Private Limited, One Person or Section 8 companies.",
    lead: "Company formation services guide promoters through digital signatures, name reservation, charter drafting and MCA incorporation filings.",
    activities: [
      "DSC and DIN coordination for proposed directors",
      "Name reservation application via MCA portal",
      "Drafting MOA, AOA and subscriber declarations",
      "SPICe+ incorporation filing with PAN and TAN",
      "ESIC, EPFO and bank-account opening documentation",
      "Post-incorporation statutory register setup",
    ],
    enquiryLabel: "Startup Advisory & Support",
  },
  "initial-compliance": {
    slug: "initial-compliance",
    category: "Business Setup",
    eyebrow: "Business Setup · Formation",
    titlePrefix: "Initial",
    titleAccent: "post-setup compliance.",
    heroText:
      "Essential post-incorporation filings, auditor appointment, share certificates and foundational tax registrations.",
    lead: "New entities face immediate statutory deadlines after incorporation. Initial compliance establishes clean records from day one.",
    activities: [
      "First board meeting and statutory register setup",
      "Appointment of first auditor (Form ADT-1)",
      "Commencement of business declaration (Form INC-20A)",
      "Share capital infusion and certificate stamping",
      "Applicable GST, PT and Shops & Establishment filings",
      "Chart of accounts and compliance calendar setup",
    ],
    enquiryLabel: "Startup Advisory & Support",
  },
  "company-registration": {
    slug: "company-registration",
    category: "Registrations",
    eyebrow: "Registrations · Business",
    titlePrefix: "Company",
    titleAccent: "registration.",
    heroText:
      "MCA incorporation filings and statutory setup for Private Limited, OPC and corporate entities in India.",
    lead: "Company registration support covers promoter verification, charter document drafting and Certificate of Incorporation coordination.",
    activities: [
      "Director KYC and digital signature setup",
      "Company name approval and object drafting",
      "MOA and AOA preparation",
      "SPICe+ and AGILE-PRO-S filings with MCA",
      "Certificate of Incorporation, PAN and TAN allotment",
      "Guidance on post-registration bank and statutory steps",
    ],
    enquiryLabel: "Startup Advisory & Support",
  },
  "llp-registration": {
    slug: "llp-registration",
    category: "Registrations",
    eyebrow: "Registrations · Business",
    titlePrefix: "LLP",
    titleAccent: "registration.",
    heroText:
      "Formation, designated partner filings and LLP Agreement drafting for Limited Liability Partnerships.",
    lead: "LLP registration combines limited liability protection with partnership flexibility, requiring careful drafting of partner rights and duties.",
    activities: [
      "Designated Partner DPIN and DSC coordination",
      "RUN-LLP name reservation filing",
      "FiLLiP incorporation filing with MCA",
      "Drafting of LLP Agreement (profit share, capital, rights)",
      "Form 3 filing within 30 days of incorporation",
      "PAN, TAN and bank-account opening support",
    ],
    enquiryLabel: "Startup Advisory & Support",
  },
  "gst-registration": {
    slug: "gst-registration",
    category: "Registrations",
    eyebrow: "Registrations · Tax",
    titlePrefix: "GST",
    titleAccent: "registration.",
    heroText:
      "Eligibility review, principal place documentation and GST registration application support for businesses and professionals.",
    lead: "GST registration services verify threshold or mandatory registration applicability and handle application filing and officer clarifications.",
    activities: [
      "Threshold and mandatory GST applicability check",
      "Document verification for principal/additional places",
      "HSN / SAC classification for goods and services",
      "GST REG-01 application filing and ARN tracking",
      "Response to officer queries (Form REG-03 / REG-04)",
      "Post-registration invoice format and return orientation",
    ],
    enquiryLabel: "Compliance Services",
  },
  "professional-tax": {
    slug: "professional-tax",
    category: "Registrations",
    eyebrow: "Registrations · Tax",
    titlePrefix: "Professional Tax",
    titleAccent: "registrations & filings.",
    heroText:
      "State-level PTRC and PTEC registration and periodic return compliance for employers, professionals and entities in Maharashtra.",
    lead: "Professional Tax involves both entity enrolment (PTEC) and employer deduction compliance (PTRC) under applicable state rules.",
    activities: [
      "PTEC enrolment for entities, directors and partners",
      "PTRC registration for employers deducting staff PT",
      "Monthly / annual slab verification and computation",
      "Periodic Professional Tax return filing and challans",
      "Amendment or cancellation support where applicable",
      "Maintenance of salary and deduction registers",
    ],
    enquiryLabel: "Compliance Services",
  },
  "roc-mca": {
    slug: "roc-mca",
    category: "Compliance",
    eyebrow: "Compliance · Corporate",
    titlePrefix: "ROC / MCA",
    titleAccent: "annual & event filings.",
    heroText:
      "Annual returns, financial statement filings, director KYC and corporate event filings under the Companies Act and LLP Act.",
    lead: "ROC and MCA compliance ensures corporate entities and LLPs keep statutory filings, registers and director records current.",
    activities: [
      "Company annual filings (AOC-4 and MGT-7 / MGT-7A)",
      "LLP annual filings (Form 8 and Form 11)",
      "DIR-3 KYC for directors and designated partners",
      "Event-based filings (director changes, registered office)",
      "MSME-1, DPT-3 and statutory half-yearly returns",
      "Preparation of board and AGM minutes and registers",
    ],
    enquiryLabel: "Compliance Services",
  },
  accounting: {
    slug: "accounting",
    category: "Compliance",
    eyebrow: "Compliance · Finance",
    titlePrefix: "Accounting &",
    titleAccent: "financial reporting.",
    heroText:
      "Structured bookkeeping review, ledger maintenance, bank reconciliations and periodic financial statement preparation.",
    lead: "Clean accounting records form the foundation for reliable management reporting, tax compliance and smooth statutory audits.",
    activities: [
      "Chart of accounts setup and transaction classification",
      "Monthly bank, vendor and customer reconciliations",
      "Accounts payable and receivable ageing schedules",
      "Prepaid, accrual and depreciation journal entries",
      "Monthly or quarterly financial statement compilation",
      "Audit-ready ledger and schedule maintenance",
    ],
    enquiryLabel: "Compliance Services",
  },
};

export const navMenuContent: Record<
  NavCategory,
  Array<{ name: string; description: string; group: string; slug: ServiceSlug }>
> = {
  Audit: [
    { name: "Statutory Audit", description: "Independent financial statement audit", group: "Assurance", slug: "statutory-audit" },
    { name: "Tax Audit", description: "Reporting under applicable tax law", group: "Assurance", slug: "tax-audit" },
    { name: "Audit Readiness", description: "Records and documentation review", group: "Support", slug: "audit-readiness" },
    { name: "Audit Coordination", description: "Engagement information support", group: "Support", slug: "audit-coordination" },
  ],
  Taxes: [
    { name: "GST Notices", description: "Review and professional response", group: "GST matters", slug: "gst-notices" },
    { name: "GST Orders", description: "Order analysis and next steps", group: "GST matters", slug: "gst-orders" },
    { name: "Tax Representation", description: "Assistance before applicable authorities", group: "Representation", slug: "tax-representation" },
    { name: "Tax Compliance", description: "Periodic filings and reconciliations", group: "Representation", slug: "tax-compliance" },
  ],
  "Business Setup": [
    { name: "Startup Advisory", description: "Setup and financial guidance", group: "Planning", slug: "startup-advisory" },
    { name: "Entity Selection", description: "Entity structuring information", group: "Planning", slug: "entity-selection" },
    { name: "Company Formation", description: "Incorporation process support", group: "Formation", slug: "company-formation" },
    { name: "Initial Compliance", description: "Registration and filing support", group: "Formation", slug: "initial-compliance" },
  ],
  Registrations: [
    { name: "Company Registration", description: "MCA incorporation support", group: "Business", slug: "company-registration" },
    { name: "LLP Registration", description: "Formation and documentation support", group: "Business", slug: "llp-registration" },
    { name: "GST Registration", description: "Application and documentation", group: "Tax", slug: "gst-registration" },
    { name: "Professional Tax", description: "Applicable state registrations", group: "Tax", slug: "professional-tax" },
  ],
  Compliance: [
    { name: "Compliance Services", description: "Recurring compliance support", group: "Ongoing", slug: "compliance-services" },
    { name: "ROC / MCA", description: "Periodic corporate filings", group: "Ongoing", slug: "roc-mca" },
    { name: "Accounting", description: "Books and financial reporting", group: "Finance", slug: "accounting" },
    { name: "Process Automation", description: "Finance workflow improvement", group: "Finance", slug: "process-automation" },
  ],
  Advisory: [
    { name: "Virtual CFO", description: "Financial oversight and reporting", group: "Financial", slug: "virtual-cfo" },
    { name: "Business Advisory", description: "Financial and decision support", group: "Financial", slug: "business-advisory" },
    { name: "Process Automation", description: "Finance workflow improvement", group: "Operations", slug: "process-automation" },
  ],
};
