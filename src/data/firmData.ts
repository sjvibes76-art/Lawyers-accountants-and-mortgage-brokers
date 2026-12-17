// ============================================================================
// FIRM DATA CONFIGURATION FILE
// Edit this single file to customize every name, phone number, address,
// credential, disclaimer, service, team bio, fee example, and link on the site.
// ============================================================================

export type BusinessType = 'combined' | 'law' | 'accounting' | 'mortgage';
export type PracticeCategory = 'law' | 'accounting' | 'mortgage';

export interface SiteConfig {
  /** Switch between 'combined' | 'law' | 'accounting' | 'mortgage' */
  businessType: BusinessType;
  firmName: string;
  shortInitials: string;
  tagline: string;
  cityState: string;
  serviceAreaNote: string;
  phoneDisplay: string;
  phoneHref: string;
  smsHref: string;
  email: string;
  officeAddress: string;
  mapsUrl: string;
  parkingAccessNote: string;
  hours: {
    regular: string;
    extended: string;
  };
  credentials: {
    barNumber: string;
    cpaLicense: string;
    nmlsId: string;
    licensedStates: string;
    nmlsConsumerAccessUrl: string;
  };
  socialLinks: {
    linkedin: string;
    facebook: string;
    instagram: string;
    youtube: string;
    googleBusiness: string;
    avvo: string;
    yelp: string;
  };
  disclaimers: {
    law: string;
    accounting: string;
    mortgage: string;
    pastResults: string;
    formNotice: string;
    ccpaNotice: string;
  };
  newsletterGuide: {
    title: string;
    subtitle: string;
    bullets: string[];
    badgeLabel: string;
  };
}

export const SITE_CONFIG: SiteConfig = {
  businessType: 'combined',
  firmName: 'Alden & Brooks Advisory',
  shortInitials: 'AB',
  tagline: 'Clear Advice. Confident Decisions.',
  cityState: 'Austin, TX',
  serviceAreaNote: 'Serving Austin & Central Texas in person, plus remote clients nationwide where permitted.',
  phoneDisplay: '(555) 123-4567',
  phoneHref: 'tel:+15551234567',
  smsHref: 'sms:+15551234567',
  email: 'hello@aldenbrooksadvisory.com',
  officeAddress: '600 Congress Ave, Suite 1400, Austin, TX 78701',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=600+Congress+Ave+Suite+1400+Austin+TX+78701',
  parkingAccessNote:
    'Validated garage parking via 7th Street entrance. ADA-compliant elevator access from lobby directly to Suite 1400.',
  hours: {
    regular: 'Mon–Fri 8:30 AM – 5:30 PM CT',
    extended: 'Evenings & weekends available by appointment',
  },
  credentials: {
    barNumber: 'TX State Bar #24091842',
    cpaLicense: 'TX CPA Firm #F-048291',
    nmlsId: 'NMLS #2194850',
    licensedStates: 'Texas (Primary) · Multi-state federal tax & licensed mortgage reciprocity',
    nmlsConsumerAccessUrl: 'https://www.nmlsconsumeraccess.org/',
  },
  socialLinks: {
    linkedin: 'https://www.linkedin.com',
    facebook: 'https://www.facebook.com',
    instagram: 'https://www.instagram.com',
    youtube: 'https://www.youtube.com',
    googleBusiness: 'https://www.google.com/maps',
    avvo: 'https://www.avvo.com',
    yelp: 'https://www.yelp.com',
  },
  disclaimers: {
    law: 'Attorney Advertising. Prior results do not guarantee a similar outcome. Viewing this website does not create an attorney-client relationship.',
    accounting:
      'The information on this website is for general informational purposes only and is not tax, accounting, or legal advice.',
    mortgage:
      'Alden & Brooks Advisory NMLS ID #2194850. Equal Housing Lender. Not a commitment to lend. Rates and terms are subject to change and credit approval.',
    pastResults:
      'Case summaries are anonymized and illustrative. Every matter is unique; prior results do not guarantee a similar outcome.',
    formNotice: 'Please do not include confidential or sensitive information in this form.',
    ccpaNotice:
      'California & US State Privacy Notice: We do not sell personal information. Residents may request access or deletion of contact records via our Privacy Policy.',
  },
  newsletterGuide: {
    title: '2026 Personal & Business Advisory Checklist',
    subtitle:
      'Get our plain-English quarterly planning brief covering estate essentials, small business tax deadlines, and mortgage readiness.',
    bullets: [
      'Estate planning documents every US household should review annually',
      'Quarterly estimated tax dates and S-Corp / LLC deduction reminders',
      'Pre-approval credit and cash-reserve steps before locking a mortgage rate',
    ],
    badgeLabel: 'Complimentary Planning Guide',
  },
};

export const MEDIA_ASSETS = {
  heroMeeting: '/src/assets/images/hero_advisors_meeting_1797535720290.jpg',
  officeWorkspace: '/src/assets/images/modern_office_workspace_1797535722115.jpg',
  familyKeys: '/src/assets/images/family_receiving_keys_1797535721999.jpg',
  partnerPortrait: '/src/assets/images/team_managing_partner_1797535721992.jpg',
  mortgageDirectorPortrait: '/src/assets/images/team_mortgage_director_1797535721518.jpg',
  taxConsultation: '/src/assets/images/tax_planning_consultation_1797535723271.jpg',
};

export interface ServiceItem {
  slug: string;
  category: PracticeCategory;
  categoryLabel: string;
  title: string;
  shortDesc: string;
  heroSummary: string;
  whatsIncluded: string[];
  whoItIsFor: string[];
  process: { step: string; detail: string }[];
  typicalTimeline: string;
  feeStructure: string;
  startingPrice: string;
  checklistCategory: string;
  faqs: { q: string; a: string }[];
}

export const SERVICES: ServiceItem[] = [
  // ================= LAW SERVICES =================
  {
    slug: 'family-law',
    category: 'law',
    categoryLabel: 'Legal Counsel',
    title: 'Family Law',
    shortDesc: 'Measured representation for divorce, custody agreements, prenuptial contracts, and mediation.',
    heroSummary:
      'Family transitions require calm advocacy and clear financial visibility. We help parents and spouses reach durable agreements without needless escalation.',
    whatsIncluded: [
      'Initial strategy review and asset/custody roadmap',
      'Drafting and review of mediated settlement or prenuptial agreements',
      'Child custody, parenting plans, and support calculations',
      'Property division analysis coordinated with CPA tax advisors',
    ],
    whoItIsFor: [
      'Parents seeking structured, child-focused custody arrangements',
      'Couples pursuing amicable or mediated divorce resolutions',
      'Engaged professionals structuring clear prenuptial agreements',
    ],
    process: [
      { step: 'Confidential Consultation', detail: 'Clarify priorities, children’s needs, and key financial accounts.' },
      { step: 'Case & Asset Roadmap', detail: 'Gather disclosures and outline settlement vs. litigation options.' },
      { step: 'Negotiation & Drafting', detail: 'Conduct mediation or structured negotiation with clear term sheets.' },
      { step: 'Final Decree & Transition', detail: 'File final orders and update beneficiaries and titles.' },
    ],
    typicalTimeline: '60 days (uncontested) to 6–9 months (contested)',
    feeStructure: 'Flat fee for uncontested filings and prenups; transparent hourly retainer for litigation.',
    startingPrice: 'From $2,400 flat fee',
    checklistCategory: 'Family Law & Mediation',
    faqs: [
      {
        q: 'Do you handle both mediation and courtroom representation?',
        a: 'Yes. We prioritize constructive settlement first, while preparing every file thoroughly if a hearing is required.',
      },
      {
        q: 'How are retirement accounts and business interests valued?',
        a: 'Our family law attorneys work alongside our in-house CPA team to evaluate tax basis and equitable division.',
      },
    ],
  },
  {
    slug: 'estate-planning',
    category: 'law',
    categoryLabel: 'Legal Counsel',
    title: 'Estate Planning',
    shortDesc: 'Wills, revocable living trusts, powers of attorney, and multigenerational wealth transfer.',
    heroSummary:
      'Protect your family from probate delays and ambiguity with clearly drafted wills, trusts, and incapacity directives tailored to your state and assets.',
    whatsIncluded: [
      'Last Will and Testament with guardianship nominations',
      'Revocable Living Trust & deed transfer coordination',
      'Durable Financial & Medical Powers of Attorney + Living Will',
      'Beneficiary alignment review across retirement and life policies',
    ],
    whoItIsFor: [
      'Young families naming guardians and securing basic protections',
      'Homeowners and professionals avoiding court-supervised probate',
      'Business owners coordinating succession and estate tax exposure',
    ],
    process: [
      { step: 'Asset & Family Inventory', detail: 'Review properties, accounts, and family goals in plain English.' },
      { step: 'Plan Architecture', detail: 'Select will-based or trust-based structure with fixed fee quote.' },
      { step: 'Draft Review', detail: 'Walk through every clause before execution so nothing feels opaque.' },
      { step: 'Signing & Funding', detail: 'Supervised execution with witnesses/notary and trust funding instructions.' },
    ],
    typicalTimeline: '2–4 weeks from intake to signed portfolio',
    feeStructure: '100% transparent flat-fee packages quoted upfront.',
    startingPrice: 'Simple Will from $395',
    checklistCategory: 'Estate Planning',
    faqs: [
      {
        q: 'Do I need a trust or is a will enough?',
        a: 'If you own real estate, have minor children, or want privacy without probate court delays, a revocable living trust is often worthwhile. We explain both options clearly before you decide.',
      },
      {
        q: 'Are updates included later if life changes?',
        a: 'We offer straightforward flat-fee amendments whenever you welcome a child, purchase property, or relocate.',
      },
    ],
  },
  {
    slug: 'real-estate-law',
    category: 'law',
    categoryLabel: 'Legal Counsel',
    title: 'Real Estate Law',
    shortDesc: 'Residential and commercial contract review, title dispute resolution, and lease negotiation.',
    heroSummary:
      'From purchase agreements to commercial leases and title defects, we protect your equity before you sign at the closing table.',
    whatsIncluded: [
      'Purchase & sale contract redlines and contingency protection',
      'Commercial triple-net (NNN) and office lease negotiation',
      'Title commitment, easement, and boundary review',
      'LLC entity structuring for investment properties',
    ],
    whoItIsFor: [
      'Homebuyers signing non-standard builder or FSBO contracts',
      'Commercial tenants and landlords negotiating retail or office leases',
      'Real estate investors structuring acquisitions or resolving liens',
    ],
    process: [
      { step: 'Document Intake', detail: 'Upload draft contract, title commitment, or lease within our portal.' },
      { step: 'Risk Memo', detail: 'Receive a concise plain-English summary of hidden exposures.' },
      { step: 'Counterparty Negotiation', detail: 'We negotiate edits directly with broker or opposing counsel.' },
      { step: 'Closing Coordination', detail: 'Coordinate directly with title and mortgage closing officers.' },
    ],
    typicalTimeline: '48–72 hours for contract & lease reviews',
    feeStructure: 'Flat fee for standard residential reviews and lease negotiations; hourly for disputes.',
    startingPrice: 'Contract Review from $550',
    checklistCategory: 'Real Estate Transaction',
    faqs: [
      {
        q: 'How fast can you review a residential purchase contract?',
        a: 'Standard reviews are turned around within 1–2 business days so you stay comfortably inside your option period.',
      },
      {
        q: 'Can you coordinate with our mortgage lender?',
        a: 'Yes—if you finance through our mortgage team or an outside lender, we align closing dates and title vesting.',
      },
    ],
  },
  {
    slug: 'business-law',
    category: 'law',
    categoryLabel: 'Legal Counsel',
    title: 'Business Law',
    shortDesc: 'LLC/S-Corp formation, operating agreements, vendor contracts, and outside general counsel.',
    heroSummary:
      'Practical legal infrastructure for founders and growing companies—clean entity formation, enforceable contracts, and predictable retainer options.',
    whatsIncluded: [
      'LLC or Corporation formation, EIN, and Operating Agreements',
      'Master Services Agreements (MSA), client contracts, and NDAs',
      'Founder equity, buy-sell agreements, and employment policies',
      'Ongoing Fractional General Counsel advisory access',
    ],
    whoItIsFor: [
      'Founders launching an LLC or Delaware/Texas C-Corp cleanly',
      'Service firms needing airtight client MSAs and contractor terms',
      'Established businesses seeking responsive counsel without full-time overhead',
    ],
    process: [
      { step: 'Entity & Risk Audit', detail: 'Review ownership structure, contracts, and IP ownership.' },
      { step: 'Tailored Drafting', detail: 'Prepare operating agreements or custom contract templates.' },
      { step: 'Tax Alignment', detail: 'Coordinate S-Corp election and state filings with our CPA team.' },
      { step: 'Ongoing Counsel', detail: 'On-demand contract turns and annual corporate minutes.' },
    ],
    typicalTimeline: '5–10 business days for formation & core agreements',
    feeStructure: 'Flat fee for formations and contract suites; monthly subscription for general counsel.',
    startingPrice: 'Entity Formation from $950',
    checklistCategory: 'Business Formation & Tax',
    faqs: [
      {
        q: 'Should I form an LLC or elect S-Corp taxation?',
        a: 'Our business attorneys and CPAs evaluate your projected net profit together so legal liability protection and tax savings align.',
      },
      {
        q: 'Do you review commercial vendor and SaaS agreements?',
        a: 'Yes, most standard contract redlines are completed within 2 business days.',
      },
    ],
  },
  {
    slug: 'personal-injury',
    category: 'law',
    categoryLabel: 'Legal Counsel',
    title: 'Personal Injury',
    shortDesc: 'Diligent advocacy for motor vehicle collisions, workplace incidents, and serious injury claims.',
    heroSummary:
      'When an unexpected injury disrupts your livelihood, we handle insurers, medical liens, and claim valuation with disciplined preparation and zero upfront legal fees.',
    whatsIncluded: [
      'Thorough incident investigation and evidence preservation',
      'Direct insurer communication and policy limit discovery',
      'Medical lien negotiation to maximize net client recovery',
      'Settlement demand preparation and trial readiness if needed',
    ],
    whoItIsFor: [
      'Individuals injured in auto, trucking, or commercial vehicle collisions',
      'Families navigating premises liability or wrongful death claims',
      'Clients seeking attentive representation rather than high-volume call centers',
    ],
    process: [
      { step: 'Free Case Evaluation', detail: 'Review police reports, insurance coverage, and medical timeline.' },
      { step: 'Investigation & Care', detail: 'Secure records while you focus on medical recovery.' },
      { step: 'Demand & Negotiation', detail: 'Present documented economic and personal damages to carriers.' },
      { step: 'Resolution & Disbursement', detail: 'Resolve liens and issue clear itemized settlement accounting.' },
    ],
    typicalTimeline: '4–12 months depending on medical recovery and carrier response',
    feeStructure: 'Contingency fee—no attorney fee unless a recovery is obtained.',
    startingPrice: '$0 upfront (Contingency)',
    checklistCategory: 'Personal Injury Claim',
    faqs: [
      {
        q: 'What does a contingency fee mean for costs?',
        a: 'You pay no hourly legal fees upfront. Our fee is an agreed percentage of the recovery, clearly explained in writing before we begin.',
      },
      {
        q: 'Should I speak with the other driver’s insurance adjuster?',
        a: 'We recommend consulting counsel before giving recorded statements so your claim is accurately documented.',
      },
    ],
  },
  {
    slug: 'immigration',
    category: 'law',
    categoryLabel: 'Legal Counsel',
    title: 'Immigration',
    shortDesc: 'Family-based petitions, employment visas (H-1B, L-1, O-1), and naturalization guidance.',
    heroSummary:
      'Navigate USCIS filings and consular processing with meticulous documentation, realistic timelines, and direct attorney oversight.',
    whatsIncluded: [
      'Eligibility assessment across family and employment categories',
      'Preparation of I-130, I-485, H-1B, L-1, or N-400 filings',
      'RFE (Request for Evidence) response strategy',
      'Interview preparation and cross-border tax coordination',
    ],
    whoItIsFor: [
      'US citizens and permanent residents sponsoring spouses or relatives',
      'Growing employers sponsoring specialized international talent',
      'Green card holders preparing for US naturalization',
    ],
    process: [
      { step: 'Visa Strategy Session', detail: 'Confirm lawful pathway, priority dates, and filing sequence.' },
      { step: 'Document Assembly', detail: 'Use our structured checklist to avoid common USCIS delays.' },
      { step: 'Petition Filing', detail: 'Submit indexed application packets and track receipt notices.' },
      { step: 'Interview & Approval', detail: 'Conduct mock interviews prior to USCIS or consular appointments.' },
    ],
    typicalTimeline: '3–14 months depending on USCIS processing category',
    feeStructure: 'Predictable flat legal fees per petition stage (government filing fees separate).',
    startingPrice: 'Naturalization from $1,400',
    checklistCategory: 'Immigration Filing',
    faqs: [
      {
        q: 'Can you represent clients outside Texas for immigration?',
        a: 'Yes. US federal immigration law permits our licensed attorneys to represent individuals and employers nationwide and abroad.',
      },
      {
        q: 'Are USCIS filing fees included in your flat fee?',
        a: 'No, government filing fees are paid separately to DHS/USCIS and itemized clearly on your engagement letter.',
      },
    ],
  },

  // ================= ACCOUNTING SERVICES =================
  {
    slug: 'tax-preparation',
    category: 'accounting',
    categoryLabel: 'Tax & Accounting',
    title: 'Tax Preparation',
    shortDesc: 'Proactive federal and multi-state tax filing for individuals, investors, S-Corps, and LLCs.',
    heroSummary:
      'Accurate, CPA-reviewed tax returns combined with forward-looking planning so April holds no surprises.',
    whatsIncluded: [
      'Individual (1040), Partnership (1065), and S-Corp/C-Corp (1120S/1120) returns',
      'Multi-state nexus, rental property (Schedule E), and equity compensation (RSU/ISO)',
      'Year-end tax projection and quarterly safe-harbor estimates',
      'Secure digital document upload and electronic filing',
    ],
    whoItIsFor: [
      'Households with W-2, equity grants, K-1s, or rental real estate',
      'Small business owners and independent consultants',
      'Homebuyers needing clean tax transcripts for mortgage underwriting',
    ],
    process: [
      { step: 'Organizer & Upload', detail: 'Complete a brief tailored questionnaire in our client portal.' },
      { step: 'CPA Preparation', detail: 'Senior CPA prepares return and flags missed deduction opportunities.' },
      { step: 'Video Walkthrough', detail: 'Review key lines, effective tax rate, and next year’s plan.' },
      { step: 'E-File & Archive', detail: 'Authorize electronic filing and retain encrypted copies year-round.' },
    ],
    typicalTimeline: '7–10 business days after all source documents are received',
    feeStructure: 'Transparent fixed-fee engagement quoted upfront based on return complexity.',
    startingPrice: 'Individual Return from $250',
    checklistCategory: 'Personal & Business Tax',
    faqs: [
      {
        q: 'Do you review prior-year tax returns for missed deductions?',
        a: 'Yes, every new client onboarding includes a complimentary review of your last two filed returns.',
      },
      {
        q: 'Can you share tax returns directly with my mortgage underwriter?',
        a: 'With your written authorization, we coordinate verified transcripts and CPA letters promptly.',
      },
    ],
  },
  {
    slug: 'bookkeeping',
    category: 'accounting',
    categoryLabel: 'Tax & Accounting',
    title: 'Bookkeeping',
    shortDesc: 'Monthly bank reconciliations, accrual or cash statements, and clean audit-ready ledgers.',
    heroSummary:
      'Reliable monthly financials delivered on a predictable schedule—giving founders clarity on cash flow, margins, and tax readiness.',
    whatsIncluded: [
      'Monthly reconciliation of bank, credit card, and merchant accounts',
      'Monthly Profit & Loss, Balance Sheet, and Cash Flow package',
      'Historical catch-up and cleanup for behind-schedule books',
      'Direct integration with QuickBooks Online or Xero',
    ],
    whoItIsFor: [
      'Service firms, medical practices, and agencies between $250K–$10M revenue',
      'Founders preparing books for financing, SBA loans, or tax filing',
      'Companies replacing inconsistent freelance bookkeepers',
    ],
    process: [
      { step: 'Chart of Accounts Audit', detail: 'Standardize categories for clean management and tax reporting.' },
      { step: 'Automated Bank Feeds', detail: 'Connect secure read-only feeds and receipt capture.' },
      { step: 'Monthly Close', detail: 'Books reconciled and closed by the 10th business day each month.' },
      { step: 'Quarterly Check-In', detail: 'Review margin trends and estimated tax reserves.' },
    ],
    typicalTimeline: '2–3 weeks for onboarding; monthly close by the 10th',
    feeStructure: 'Fixed monthly subscription scaled to monthly transaction volume.',
    startingPrice: 'From $425 / month',
    checklistCategory: 'Business Formation & Tax',
    faqs: [
      {
        q: 'What accounting software do you support?',
        a: 'We primarily work in QuickBooks Online and Xero and handle migration if you are moving from spreadsheets.',
      },
      {
        q: 'Can you clean up 12+ months of overdue books?',
        a: 'Yes, we quote a fixed catch-up fee upfront before starting ongoing monthly bookkeeping.',
      },
    ],
  },
  {
    slug: 'payroll',
    category: 'accounting',
    categoryLabel: 'Tax & Accounting',
    title: 'Payroll',
    shortDesc: 'Compliant W-2 payroll runs, S-Corp owner compensation, 1099 filings, and tax deposits.',
    heroSummary:
      'Eliminate payroll tax penalties and missed deadlines with managed payroll setup, officer compensation compliance, and multi-state filings.',
    whatsIncluded: [
      'Bi-weekly or semi-monthly payroll processing & direct deposit',
      'S-Corp reasonable owner salary benchmarking and setup',
      'Federal 941/940, state withholding, and unemployment filings',
      'Year-end W-2 and 1099-NEC preparation and e-filing',
    ],
    whoItIsFor: [
      'Single-member S-Corp owners paying themselves compliant W-2 wages',
      'Growing teams of 2–50 employees across one or multiple states',
      'Businesses hiring independent contractors needing timely 1099s',
    ],
    process: [
      { step: 'Payroll Audit', detail: 'Verify federal/state tax IDs and employee onboarding records.' },
      { step: 'Platform Setup', detail: 'Configure Gusto or ADP integration synced to your general ledger.' },
      { step: 'Automated Runs', detail: 'Approve hours or salaries; we verify filings and tax debits.' },
      { step: 'Year-End Close', detail: 'Deliver W-2s, 1099s, and annual reconciliation before Jan 31.' },
    ],
    typicalTimeline: '5–7 business days to launch compliant payroll',
    feeStructure: 'Flat monthly base plus transparent per-payee rate.',
    startingPrice: 'From $150 / month',
    checklistCategory: 'Business Formation & Tax',
    faqs: [
      {
        q: 'How do you determine reasonable compensation for S-Corp owners?',
        a: 'We benchmark industry duties, hours, and profitability to establish defensible documentation for IRS compliance.',
      },
      {
        q: 'Do you handle employees working remotely in other states?',
        a: 'Yes, we assist with state withholding and unemployment registrations when you hire across state lines.',
      },
    ],
  },
  {
    slug: 'business-advisory',
    category: 'accounting',
    categoryLabel: 'Tax & Accounting',
    title: 'Business Advisory',
    shortDesc: 'Fractional CFO forecasting, cash flow modeling, pricing strategy, and entity optimization.',
    heroSummary:
      'Make confident hiring, expansion, and capital decisions backed by a 12-month rolling cash forecast and senior CPA perspective.',
    whatsIncluded: [
      '12-month cash flow and hiring scenario modeling',
      'Unit economics, service line margin, and break-even analysis',
      'Bank financing and SBA lender package preparation',
      'Entity structure and tax-efficiency reviews with legal counsel',
    ],
    whoItIsFor: [
      'Owners planning major hires, office expansion, or capital equipment purchases',
      'Firms preparing financial projections for debt or equity financing',
      'Partners seeking an objective monthly financial sounding board',
    ],
    process: [
      { step: 'Financial Diagnostic', detail: 'Analyze 24 months of margins, receivables, and burn.' },
      { step: 'Forecast Model', detail: 'Build a customized driver-based budget you can actually use.' },
      { step: 'Monthly Executive Review', detail: '60-minute strategy call comparing actuals vs. plan.' },
      { step: 'Tax & Legal Sync', detail: 'Align cash distributions with tax and legal counsel.' },
    ],
    typicalTimeline: '3 weeks to build initial forecast; ongoing monthly cadence',
    feeStructure: 'Monthly advisory retainer with clear quarterly deliverables.',
    startingPrice: 'From $1,250 / month',
    checklistCategory: 'Business Formation & Tax',
    faqs: [
      {
        q: 'How is Business Advisory different from standard bookkeeping?',
        a: 'Bookkeeping records the past accurately; Business Advisory models the next 12–24 months so you can manage cash and profit proactively.',
      },
      {
        q: 'Do you help prepare financial packages for commercial loans?',
        a: 'Yes, we coordinate lender-ready projections, debt-service coverage ratios, and personal financial statements.',
      },
    ],
  },
  {
    slug: 'irs-resolution',
    category: 'accounting',
    categoryLabel: 'Tax & Accounting',
    title: 'IRS Resolution',
    shortDesc: 'Audit representation, penalty abatement, installment agreements, and unfiled back-tax returns.',
    heroSummary:
      'Receiving an IRS or state notice is stressful—our CPAs and tax attorneys step in immediately as your power of attorney so you never face examiners alone.',
    whatsIncluded: [
      'IRS transcript pull and compliance status investigation (Form 2848)',
      'Preparation of unfiled multi-year federal and state returns',
      'First-Time and Reasonable Cause penalty abatement requests',
      'Installment agreements, lien releases, and Offer in Compromise evaluation',
    ],
    whoItIsFor: [
      'Individuals or businesses who received CP2000, audit, or levy notices',
      'Taxpayers catching up on 2+ years of unfiled tax returns',
      'Business owners resolving payroll tax notices (941)',
    ],
    process: [
      { step: 'Power of Attorney', detail: 'File Form 2848 so all IRS correspondence routes through us.' },
      { step: 'Transcript Analysis', detail: 'Pull IRS wage/income and account transcripts to see what they see.' },
      { step: 'Compliance & Strategy', detail: 'File missing returns and propose optimal abatement or payment plan.' },
      { step: 'Resolution & Protection', detail: 'Confirm written IRS acceptance and maintain clean future compliance.' },
    ],
    typicalTimeline: '30 days for compliance filings; 2–6 months for IRS negotiation',
    feeStructure: 'Phased flat fees (Investigation phase followed by Resolution phase).',
    startingPrice: 'Transcript & Notice Review $450',
    checklistCategory: 'Personal & Business Tax',
    faqs: [
      {
        q: 'Will I have to speak directly to the IRS revenue officer?',
        a: 'No. Once Form 2848 is on file, our CPAs and attorneys handle communications on your behalf.',
      },
      {
        q: 'Can penalties actually be removed?',
        a: 'When you qualify for First-Time Abatement or documented Reasonable Cause, substantial failure-to-file or failure-to-pay penalties can often be abated.',
      },
    ],
  },
  {
    slug: 'small-business-accounting',
    category: 'accounting',
    categoryLabel: 'Tax & Accounting',
    title: 'Small Business Accounting',
    shortDesc: 'Bundled bookkeeping, sales tax, payroll oversight, and annual corporate tax returns.',
    heroSummary:
      'One streamlined accounting relationship built specifically for small US businesses—combining clean monthly books, payroll coordination, and year-end tax filing.',
    whatsIncluded: [
      'Monthly financial statements and bank/credit card reconciliations',
      'State sales tax and franchise tax filings',
      'Annual federal & state business tax return (1120S, 1065, or Schedule C)',
      'Dedicated advisor access for day-to-day tax questions',
    ],
    whoItIsFor: [
      'Owner-operated LLCs, medical/dental offices, contractors, and consultants',
      'Small businesses tired of coordinating separate bookkeepers and tax preparers',
      'Entrepreneurs wanting predictable monthly pricing with zero April surprises',
    ],
    process: [
      { step: 'Discovery & Cleanup', detail: 'Review existing entity, software, and prior tax returns.' },
      { step: 'Unified Setup', detail: 'Connect banking, payroll, and receipt tools in one workflow.' },
      { step: 'Monthly Rhythm', detail: 'Clean statements plus quarterly tax-estimate check-ins.' },
      { step: 'Seamless Tax Season', detail: 'Your annual return is already 90% ready by December 31.' },
    ],
    typicalTimeline: '2 weeks onboarding; year-round ongoing service',
    feeStructure: 'All-inclusive monthly package with annual tax return included.',
    startingPrice: 'From $595 / month',
    checklistCategory: 'Business Formation & Tax',
    faqs: [
      {
        q: 'Does the monthly bundle include our annual business tax return?',
        a: 'Yes, our Small Business Accounting plans include your annual business tax return so there is no surprise April invoice.',
      },
      {
        q: 'Can you also handle our personal 1040 returns?',
        a: 'Yes, we frequently add the owners’ personal returns at a reduced bundle rate.',
      },
    ],
  },

  // ================= MORTGAGE SERVICES =================
  {
    slug: 'home-purchase-loans',
    category: 'mortgage',
    categoryLabel: 'Mortgage Lending',
    title: 'Home Purchase Loans',
    shortDesc: 'Verified pre-approvals, competitive lender shopping, and reliable 21-day closings.',
    heroSummary:
      'Shop dozens of wholesale lending partners with one streamlined application—giving your purchase offer the strength of a fully underwritten pre-approval.',
    whatsIncluded: [
      'Same-day pre-approval review with zero application fee',
      'Side-by-side rate and closing cost comparisons across wholesale lenders',
      'Dedicated processor keeping appraisal and underwriting on schedule',
      'Coordination with your real estate agent and title company',
    ],
    whoItIsFor: [
      'Primary residence buyers seeking fast, certain closings',
      'Relocating professionals buying in Texas or licensed partner states',
      'Borrowers comparing fixed-rate vs. temporary buydown options',
    ],
    process: [
      { step: 'Pre-Approval Start', detail: 'Complete a 10-minute digital intake and soft credit review.' },
      { step: 'Program Comparison', detail: 'Review exact monthly PITI scenarios at different down payments.' },
      { step: 'Underwritten Approval', detail: 'Go under contract with an offer backed by verified income/assets.' },
      { step: 'Clear to Close', detail: 'Review your Closing Disclosure early and sign confidently.' },
    ],
    typicalTimeline: '18–25 days from contract to closing table',
    feeStructure: 'Zero upfront application fee; lender/origination terms disclosed clearly on Loan Estimate.',
    startingPrice: '$0 Pre-Approval Review',
    checklistCategory: 'Mortgage Application',
    faqs: [
      {
        q: 'Why work with a mortgage broker instead of a single retail bank?',
        a: 'As an independent brokerage, we shop multiple wholesale lenders to match your credit profile and timeline with competitive rates and lower fees.',
      },
      {
        q: 'How fast can you issue a pre-approval letter?',
        a: 'Typically within 1 business day once your income and asset documents are uploaded.',
      },
    ],
  },
  {
    slug: 'refinance',
    category: 'mortgage',
    categoryLabel: 'Mortgage Lending',
    title: 'Refinance',
    shortDesc: 'Rate-and-term savings, PMI removal, and strategic cash-out refinancing analysis.',
    heroSummary:
      'Before refinancing, we run an honest break-even calculation so you only refinance when the net savings clearly outweigh closing costs.',
    whatsIncluded: [
      'Custom break-even month and 5-year net savings analysis',
      'Rate-and-term refinance or 15-year amortization acceleration',
      'Cash-out equity modeling for renovations or high-interest debt consolidation',
      'Appraisal waiver eligibility check to save time and fees',
    ],
    whoItIsFor: [
      'Homeowners looking to lower interest rates or drop monthly PMI',
      'Owners shortening a 30-year note to a 15- or 20-year payoff',
      'Homeowners tapping equity thoughtfully for major home improvements',
    ],
    process: [
      { step: 'Break-Even Audit', detail: 'Compare your current note against live wholesale rates.' },
      { step: 'Rate Lock Strategy', detail: 'Select par rate vs. points based on how long you plan to stay.' },
      { step: 'Streamlined Underwriting', detail: 'Verify title, payoff, and valuation with minimal friction.' },
      { step: 'Closing & First Savings', detail: 'Sign locally or via mobile notary and skip up to 1 payment cycle.' },
    ],
    typicalTimeline: '21–30 days from lock to funding',
    feeStructure: 'Transparent Loan Estimate; no obligation to proceed after break-even audit.',
    startingPrice: 'Free Break-Even Audit',
    checklistCategory: 'Mortgage Application',
    faqs: [
      {
        q: 'How much does a rate need to drop for a refinance to make sense?',
        a: 'Rather than using a generic rule of thumb, we divide your exact closing costs by monthly interest savings to find your true break-even month.',
      },
      {
        q: 'Can self-employed borrowers refinance easily?',
        a: 'Yes—our mortgage team works closely with our CPAs to present clean 2-year tax returns or bank-statement options.',
      },
    ],
  },
  {
    slug: 'fha-va-conventional',
    category: 'mortgage',
    categoryLabel: 'Mortgage Lending',
    title: 'FHA / VA / Conventional',
    shortDesc: 'Side-by-side loan structuring across Conventional, FHA, VA, and USDA programs.',
    heroSummary:
      'Choosing the right loan program can save tens of thousands over the life of your mortgage. We compare every eligible program transparently.',
    whatsIncluded: [
      'Conventional fixed and ARM programs with as little as 3% down',
      'VA zero-down loans with no monthly PMI for eligible service members & veterans',
      'FHA flexible credit and DTI guidelines starting at 3.5% down',
      'Total cost comparison across 5-year and 10-year holding periods',
    ],
    whoItIsFor: [
      'Veterans and active-duty military households maximizing VA benefits',
      'Buyers balancing down payment size against monthly PMI costs',
      'Borrowers rebuilding credit who benefit from FHA underwriting flexibility',
    ],
    process: [
      { step: 'Profile Review', detail: 'Evaluate credit tier, cash reserves, and military/VA eligibility.' },
      { step: 'Program Matrix', detail: 'Compare total monthly payment and 5-year equity side-by-side.' },
      { step: 'Pre-Approval Letter', detail: 'Issue property-specific approval tailored to seller strength.' },
      { step: 'Funding & Servicing', detail: 'Smooth closing with transparent escrow setup.' },
    ],
    typicalTimeline: '21–28 days to close',
    feeStructure: 'Competitive wholesale pricing disclosed on official Loan Estimate.',
    startingPrice: '0%–3.5% Down Options',
    checklistCategory: 'Mortgage Application',
    faqs: [
      {
        q: 'Do VA loans really require zero down payment and no monthly PMI?',
        a: 'Yes, eligible veterans and active-duty borrowers can finance up to 100% with no monthly mortgage insurance (a VA funding fee may apply unless exempt).',
      },
      {
        q: 'When is Conventional better than FHA?',
        a: 'Borrowers with 700+ credit scores or 10%+ down often achieve lower total insurance costs with a Conventional loan.',
      },
    ],
  },
  {
    slug: 'jumbo-loans',
    category: 'mortgage',
    categoryLabel: 'Mortgage Lending',
    title: 'Jumbo Loans',
    shortDesc: 'Tailored financing above conforming limits for luxury homes and complex compensation.',
    heroSummary:
      'High-value homes and executive compensation packages (RSUs, bonuses, K-1s) require nuanced underwriting and access to premier private wholesale lenders.',
    whatsIncluded: [
      'Loan amounts from conforming limits up to $3.5M+',
      'Competitive 30-year fixed and 7/6 or 10/6 ARM structures',
      'Asset-depletion and RSU/bonus income qualification expertise',
      'Coordinate title vesting with your estate planning attorney',
    ],
    whoItIsFor: [
      'Executives, physicians, and founders purchasing above county conforming limits',
      'Self-employed owners with complex K-1 and pass-through income',
      'Buyers seeking low-down-payment jumbo options without rigid bank asset holds',
    ],
    process: [
      { step: 'Income & Asset Structuring', detail: 'Package W-2s, K-1s, or vested equity cleanly for underwriters.' },
      { step: 'Wholesale Jumbo Bidding', detail: 'Compare multiple national jumbo investors for sharpest pricing.' },
      { step: 'Appraisal Management', detail: 'Coordinate experienced luxury appraisers early in escrow.' },
      { step: 'White-Glove Closing', detail: 'Align wire instructions, title trust vesting, and tax escrow.' },
    ],
    typicalTimeline: '25–30 days to close',
    feeStructure: 'Competitive jumbo wholesale rates; no hidden brokerage add-ons.',
    startingPrice: 'From 10% Down Options',
    checklistCategory: 'Mortgage Application',
    faqs: [
      {
        q: 'Can vested RSUs or partnership K-1 income count toward a Jumbo loan?',
        a: 'Yes, when documented consistently over 2 years. Having our CPAs and loan officers collaborate prevents underwriting delays.',
      },
      {
        q: 'Can I close a Jumbo loan in the name of my revocable living trust?',
        a: 'Most of our jumbo lending partners permit closing directly in an eligible revocable trust—we verify trust language early.',
      },
    ],
  },
  {
    slug: 'first-time-buyers',
    category: 'mortgage',
    categoryLabel: 'Mortgage Lending',
    title: 'First-Time Buyers',
    shortDesc: 'Step-by-step guidance, down payment assistance review, and plain-English closing coaching.',
    heroSummary:
      'Buying your first home shouldn’t feel intimidating. We walk through credit, cash-to-close, inspections, and monthly budgets months before you make an offer.',
    whatsIncluded: [
      'Personalized readiness review 1–12 months before buying',
      'State and local down payment assistance (DPA) eligibility check',
      'Full breakdown of earnest money, inspection, and closing costs',
      'Line-by-line review of your Loan Estimate and Closing Disclosure',
    ],
    whoItIsFor: [
      'Renters preparing to buy their first home within 3–12 months',
      'Young families comparing renting vs. buying with realistic tax impacts',
      'Buyers curious about 3% down Conventional or gift-fund rules',
    ],
    process: [
      { step: 'Readiness Session', detail: 'Estimate comfortable monthly budget and cash needed to close.' },
      { step: 'Pre-Approval Prep', detail: 'Verify credit profile and document gift funds or savings cleanly.' },
      { step: 'Offer & Contract Review', detail: 'Run updated numbers on every property before submitting offers.' },
      { step: 'Closing Table Coaching', detail: 'Walk through final figures so you sign with complete confidence.' },
    ],
    typicalTimeline: 'Start planning 1–6 months ahead; close in 21–30 days',
    feeStructure: 'Complimentary readiness consultation and pre-approval.',
    startingPrice: 'From 3% Down Eligible',
    checklistCategory: 'Mortgage Application',
    faqs: [
      {
        q: 'Do I really need 20% down to buy my first home?',
        a: 'No. Many qualified first-time buyers put 3% to 5% down on Conventional loans or 3.5% on FHA loans. We show you exact monthly PMI trade-offs.',
      },
      {
        q: 'Can family gift funds be used for my down payment?',
        a: 'Yes, most loan programs allow documented gift funds from immediate family members.',
      },
    ],
  },
  {
    slug: 'investment-property-loans',
    category: 'mortgage',
    categoryLabel: 'Mortgage Lending',
    title: 'Investment Property Loans',
    shortDesc: 'Conventional rental financing, DSCR cash-flow loans, and portfolio scaling strategies.',
    heroSummary:
      'Grow a resilient real estate portfolio with financing options tailored to rental income—and coordinate Schedule E tax strategy and LLC liability protection under one roof.',
    whatsIncluded: [
      'Conventional 1–4 unit investment property mortgages',
      'DSCR (Debt Service Coverage Ratio) loans qualified on property cash flow',
      'Cash-out equity extraction to fund next acquisitions',
      'Optional coordination with our real estate attorneys & CPAs on entity/tax setup',
    ],
    whoItIsFor: [
      'Long-term residential rental investors acquiring properties 1 through 10+',
      'Self-employed investors preferring DSCR qualification over tax-return DTI',
      'Multi-family investors comparing 15- and 30-year fixed debt',
    ],
    process: [
      { step: 'Portfolio & Cash-Flow Check', detail: 'Compare Conventional vs. DSCR rates and reserve rules.' },
      { step: 'Rent Schedule Analysis', detail: 'Estimate projected DSCR ratio and after-tax cash flow.' },
      { step: 'Underwriting & Title', detail: 'Coordinate lease assignments, LLC docs (for DSCR), and insurance.' },
      { step: 'Funding & Tax Setup', detail: 'Set up clean Schedule E tracking from day one.' },
    ],
    typicalTimeline: '21–30 days to close',
    feeStructure: 'Competitive investor pricing; transparent Loan Estimate upfront.',
    startingPrice: 'From 15%–20% Down',
    checklistCategory: 'Mortgage Application',
    faqs: [
      {
        q: 'What is a DSCR loan and when should I use it?',
        a: 'A DSCR loan qualifies primarily on the property’s rental income relative to the mortgage payment rather than personal W-2 income, and can often close in an LLC.',
      },
      {
        q: 'Can your firm also set up the holding LLC and depreciation schedule?',
        a: 'Yes—our legal and CPA teams frequently structure the holding entity and cost-segregation/depreciation strategy alongside the mortgage.',
      },
    ],
  },
];

export interface TeamMember {
  slug: string;
  name: string;
  credentials: string;
  title: string;
  practice: PracticeCategory;
  practiceLabel: string;
  photo: string | null;
  initials: string;
  shortBio: string;
  fullBio: string[];
  education: string[];
  licenses: string[];
  languages: string[];
  areasOfFocus: string[];
  experienceYears: number;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    slug: 'claire-alden-esq-cpa',
    name: 'Claire Alden, Esq., CPA',
    credentials: 'J.D., CPA · TX Bar #24091842',
    title: 'Managing Partner — Business & Estate Counsel',
    practice: 'law',
    practiceLabel: 'Legal & Tax Strategy',
    photo: MEDIA_ASSETS.partnerPortrait,
    initials: 'CA',
    shortBio:
      'Dual-licensed attorney and CPA advising founders, families, and real estate investors on integrated legal and tax structuring for over 16 years.',
    fullBio: [
      'Claire founded Alden & Brooks Advisory after noticing how often clients received conflicting advice when their attorneys, CPAs, and lenders never spoke to one another.',
      'She holds both a Juris Doctor with honors from the University of Texas School of Law and an active Texas CPA license, enabling her to structure businesses, trusts, and real estate acquisitions with unified tax and legal foresight.',
    ],
    education: [
      'J.D., The University of Texas School of Law',
      'M.P.A. (Master in Professional Accounting), UT Austin McCombs',
    ],
    licenses: ['State Bar of Texas (#24091842)', 'Texas State Board of Public Accountancy CPA', 'U.S. Tax Court Admitted'],
    languages: ['English', 'Spanish (Conversational)'],
    areasOfFocus: ['Estate Planning & Trusts', 'Business Formation & M&A', 'Real Estate Structuring', 'IRS Tax Controversy'],
    experienceYears: 16,
  },
  {
    slug: 'margaret-brooks-cmb',
    name: 'Margaret Brooks, CMB',
    credentials: 'NMLS #1428910 · Certified Mortgage Banker',
    title: 'Partner & Director of Mortgage Advisory',
    practice: 'mortgage',
    practiceLabel: 'Mortgage Lending',
    photo: MEDIA_ASSETS.mortgageDirectorPortrait,
    initials: 'MB',
    shortBio:
      'Over 20 years guiding first-time buyers, relocating families, and jumbo borrowers through clear rate comparisons and stress-free closings.',
    fullBio: [
      'Margaret leads our wholesale mortgage brokerage practice, overseeing relationships with more than 35 national wholesale lending partners so borrowers never settle for a single retail bank quote.',
      'Her team specializes in complex income underwriting—including self-employed business owners, physicians, and executives with equity compensation—consistently closing purchase loans on schedule in 21 days or less.',
    ],
    education: ['B.B.A. Finance, Southern Methodist University', 'Certified Mortgage Banker (CMB), Mortgage Bankers Association'],
    licenses: ['NMLS Individual #1428910', 'Licensed Loan Originator — TX, CO, FL, WA, NC'],
    languages: ['English'],
    areasOfFocus: ['Home Purchase Loans', 'Jumbo & Executive Lending', 'VA & First-Time Buyers', 'Refinance Break-Even Strategy'],
    experienceYears: 21,
  },
  {
    slug: 'david-hale-cpa',
    name: 'David Hale, CPA, CFP®',
    credentials: 'CPA · Certified Financial Planner™',
    title: 'Director of Tax & Business Advisory',
    practice: 'accounting',
    practiceLabel: 'Tax & Accounting',
    photo: null,
    initials: 'DH',
    shortBio:
      'Leads corporate tax strategy, fractional CFO forecasting, and multi-state compliance for small businesses and high-earning households.',
    fullBio: [
      'David brings 14 years of public accounting and corporate controllership experience to growing businesses across Central Texas and nationwide.',
      'He specializes in turning messy year-end tax scrambles into calm, predictable monthly accounting and proactive quarterly tax planning.',
    ],
    education: ['B.S. & M.S. Accountancy, Texas A&M University'],
    licenses: ['Certified Public Accountant (TX)', 'CFP® Certificant', 'QuickBooks Online Advanced ProAdvisor'],
    languages: ['English'],
    areasOfFocus: ['S-Corp & LLC Tax Planning', 'Small Business Accounting', 'Cash-Flow Forecasting', 'IRS Notice Resolution'],
    experienceYears: 14,
  },
  {
    slug: 'elena-navarro-esq',
    name: 'Elena Navarro, Esq.',
    credentials: 'J.D. · Bilingual Family & Immigration Counsel',
    title: 'Senior Counsel — Family & Immigration Law',
    practice: 'law',
    practiceLabel: 'Legal Counsel',
    photo: null,
    initials: 'EN',
    shortBio:
      'Dedicated advocate for families navigating custody, collaborative divorce, and employment or family-based US immigration filings.',
    fullBio: [
      'Elena combines calm courtroom preparedness with empathetic mediation skills. She guides families through sensitive transitions with structured timelines and clear cost expectations.',
      'Fluency in English and Spanish allows her to serve Austin’s diverse families and international professionals directly without translation gaps.',
    ],
    education: ['J.D., Baylor Law School', 'B.A. Government, Georgetown University'],
    licenses: ['State Bar of Texas', 'American Immigration Lawyers Association (AILA)'],
    languages: ['English', 'Spanish (Fluent)'],
    areasOfFocus: ['Family Law & Mediation', 'Prenuptial Agreements', 'Family & Employment Visas', 'US Naturalization'],
    experienceYears: 11,
  },
  {
    slug: 'marcus-grant-esq',
    name: 'Marcus Grant, Esq.',
    credentials: 'J.D. · Trial & Real Estate Litigation',
    title: 'Senior Litigation & Real Estate Attorney',
    practice: 'law',
    practiceLabel: 'Legal Counsel',
    photo: null,
    initials: 'MG',
    shortBio:
      'Represents injured clients and commercial property owners with disciplined investigation, contract precision, and clear communication.',
    fullBio: [
      'Marcus handles serious personal injury claims and commercial real estate negotiations. Clients value his direct, unhurried explanations of legal risks and insurer tactics.',
    ],
    education: ['J.D., University of Houston Law Center', 'B.A. Economics, Rice University'],
    licenses: ['State Bar of Texas', 'Western District of Texas Federal Court'],
    languages: ['English'],
    areasOfFocus: ['Personal Injury Claims', 'Commercial Lease Negotiation', 'Title & Boundary Disputes'],
    experienceYears: 13,
  },
  {
    slug: 'jordan-chen-nmls',
    name: 'Jordan Chen',
    credentials: 'NMLS #2084119 · Senior Loan Strategist',
    title: 'Senior Mortgage & DSCR Advisor',
    practice: 'mortgage',
    practiceLabel: 'Mortgage Lending',
    photo: null,
    initials: 'JC',
    shortBio:
      'Specializes in first-time homebuyers, VA/FHA comparisons, and investment property DSCR financing for portfolio builders.',
    fullBio: [
      'Jordan brings analytical clarity to home financing, building side-by-side total cost spreadsheets for every borrower so rate, points, PMI, and taxes are crystal clear before closing.',
    ],
    education: ['B.S. Economics, University of California, Berkeley'],
    licenses: ['NMLS Individual #2084119'],
    languages: ['English', 'Mandarin'],
    areasOfFocus: ['First-Time Buyer Coaching', 'FHA / VA / Conventional Loans', 'DSCR & Investment Properties'],
    experienceYears: 9,
  },
];

export interface PricingTier {
  name: string;
  subtitle: string;
  price: string;
  unit: string;
  featured?: boolean;
  features: string[];
  ctaLabel: string;
  ctaPath: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Starter Essentials',
    subtitle: 'Focused single-matter legal, tax, or mortgage readiness',
    price: 'From $250',
    unit: 'flat fee / $0 pre-approval',
    features: [
      'Individual 1040 Tax Return (from $250)',
      'Simple Will & Incapacity Directive (from $395)',
      'Mortgage Pre-Approval & Rate Comparison ($0)',
      'Residential Contract Review (from $550)',
      'Direct portal access & plain-English summary',
    ],
    ctaLabel: 'Request Starter Quote',
    ctaPath: '/consultation',
  },
  {
    name: 'Standard Advisory',
    subtitle: 'Comprehensive household or small-business protection',
    price: 'From $595',
    unit: 'monthly or fixed package',
    featured: true,
    features: [
      'Small Business Accounting + Annual Return (from $595/mo)',
      'Revocable Living Trust Estate Package (from $2,250)',
      'LLC / S-Corp Formation + Operating Agreement ($950)',
      'Wholesale Purchase or Refinance Closing Guidance',
      '1-business-day response commitment',
    ],
    ctaLabel: 'Book Free Consultation',
    ctaPath: '/consultation',
  },
  {
    name: 'Integrated Private & Growth',
    subtitle: 'Coordinated legal, CPA, and financing counsel year-round',
    price: 'From $1,650',
    unit: 'per month / custom retainer',
    features: [
      'Dedicated Attorney, CPA & Mortgage Strategist team',
      'Fractional CFO 12-month cash flow & tax projections',
      'Quarterly entity, payroll & contract audits',
      'Priority jumbo & investment property underwriting',
      'Annual trust, estate, and beneficiary alignment',
    ],
    ctaLabel: 'Request Custom Scope',
    ctaPath: '/consultation',
  },
];

export const FLAT_FEE_EXAMPLES = [
  { service: 'Mortgage Pre-Approval & Program Comparison', category: 'Mortgage', fee: '$0 (No application fee)', note: 'Official Loan Estimate provided upon property match' },
  { service: 'Individual Federal & State Tax Return (Form 1040)', category: 'Accounting', fee: 'Starting at $250', note: 'Includes W-2, standard deductions & electronic filing' },
  { service: 'Simple Will, Financial & Medical Powers of Attorney', category: 'Law', fee: 'Starting at $395', note: 'Flat fee; includes supervised signing instructions' },
  { service: 'IRS Notice & Account Transcript Investigation', category: 'Accounting', fee: '$450 flat fee', note: 'Includes Form 2848 POA filing and written action plan' },
  { service: 'Residential Purchase Contract Review', category: 'Law', fee: 'Starting at $550', note: '48-hour turnaround inside your option period' },
  { service: 'LLC Formation & Custom Operating Agreement', category: 'Law', fee: 'Starting at $950', note: 'Excludes state filing fee; includes S-Corp tax check' },
  { service: 'Revocable Living Trust Family Package', category: 'Law', fee: 'Starting at $2,250', note: 'Trust, pour-over will, POAs, and primary deed transfer' },
  { service: 'Monthly Small Business Accounting + Payroll Oversight', category: 'Accounting', fee: 'Starting at $595 / mo', note: 'Monthly close by 10th + annual business return' },
];

export const SUCCESS_STORIES = [
  {
    id: 'story-1',
    category: 'Business & Tax Integration',
    title: 'Multi-entity S-Corp restructuring & tax savings for a 14-person medical practice',
    outcomeMetric: '$38,400 Annual Tax Reduction',
    summary:
      'Coordinated corporate formation, reasonable officer compensation benchmarking, and quarterly cash forecasting for a growing Central Texas clinic.',
  },
  {
    id: 'story-2',
    category: 'Mortgage & Real Estate Law',
    title: '20-day Jumbo purchase closing with trust vesting for relocating executives',
    outcomeMetric: 'Closed in 20 Days · 0.375% Lower Rate',
    summary:
      'Packaged complex RSU and bonus income for wholesale jumbo underwriting while our real estate attorneys reviewed seller addenda and trust title.',
  },
  {
    id: 'story-3',
    category: 'Estate & IRS Resolution',
    title: 'Resolved 3 years of unfiled returns and established a family revocable trust',
    outcomeMetric: '$14,200 Penalties Abated',
    summary:
      'Secured IRS First-Time Penalty Abatement, brought books current, and finalized guardianship and living trust protections for a young family.',
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  service: string;
  rating: number;
  platform: 'Google' | 'Avvo' | 'Yelp';
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Having our real estate attorney, CPA, and mortgage advisor in the same firm saved us weeks of back-and-forth. Our pre-approval closed in 20 days with zero surprises at the table.',
    author: 'Rachel & Thomas Bennett',
    role: 'Homebuyers · Austin, TX',
    service: 'Home Purchase Loan & Real Estate Review',
    rating: 5,
    platform: 'Google',
  },
  {
    id: 't2',
    quote:
      'Before working with Alden & Brooks, our books were eight months behind and we dreaded tax season. They cleaned up the ledger in three weeks and saved us over $19,000 through proper S-Corp planning.',
    author: 'Daniel Park',
    role: 'Founder, Park Architectural Millwork',
    service: 'Small Business Accounting & Business Law',
    rating: 5,
    platform: 'Google',
  },
  {
    id: 't3',
    quote:
      'Claire walked us through every line of our revocable living trust in plain English. We walked out feeling calm and completely confident our kids are protected.',
    author: 'Melissa Ortega',
    role: 'Pediatrician · Round Rock, TX',
    service: 'Estate Planning',
    rating: 5,
    platform: 'Avvo',
  },
  {
    id: 't4',
    quote:
      'When we received an unexpected IRS notice for an old partnership return, David took over communications the same afternoon and had the penalty fully abated within two months.',
    author: 'Gregory & Hannah Sato',
    role: 'Small Business Owners · Cedar Park, TX',
    service: 'IRS Resolution',
    rating: 5,
    platform: 'Yelp',
  },
  {
    id: 't5',
    quote:
      'Margaret laid out a crystal-clear Conventional vs. VA comparison spreadsheet. We ended up keeping $18,000 in cash reserves and closed smoothly ahead of schedule.',
    author: 'Capt. Nathan Ramirez, USAF (Ret.)',
    role: 'Homebuyer · San Antonio, TX (Remote)',
    service: 'VA Home Loan',
    rating: 5,
    platform: 'Google',
  },
];

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
}

export const BLOG_POSTS: BlogArticle[] = [
  {
    slug: 'estate-planning-checklist-us-households',
    title: 'The 5 Essential Estate Documents Every US Household Needs',
    category: 'Legal Basics',
    date: 'December 8, 2026',
    readTime: '5 min read',
    author: 'Claire Alden, Esq., CPA',
    excerpt:
      'Why a will alone leaves gaps during incapacity, and how powers of attorney, healthcare directives, and trusts work together cleanly.',
    sections: [
      {
        heading: '1. Last Will and Testament vs. Revocable Living Trust',
        body: 'A will names guardians for minor children and directs probate distribution, whereas a properly funded revocable living trust transfers real estate and financial accounts privately without court-supervised probate delays.',
      },
      {
        heading: '2. Durable Financial & Medical Powers of Attorney',
        body: 'If an accident or illness leaves you temporarily unable to sign documents, powers of attorney empower a trusted person to manage mortgage payments, tax filings, and medical decisions without emergency court guardianship.',
      },
      {
        heading: '3. Aligning Retirement Beneficiaries & Property Deeds',
        body: '401(k) and IRA beneficiary designations override what your will says. Review beneficiary forms annually alongside any newly purchased or refinanced home deeds.',
      },
    ],
  },
  {
    slug: 'when-to-elect-s-corp-tax-status',
    title: 'When Does Electing S-Corp Tax Status Actually Save Money?',
    category: 'Tax Strategy',
    date: 'November 24, 2026',
    readTime: '6 min read',
    author: 'David Hale, CPA, CFP®',
    excerpt:
      'Understanding the net-profit threshold, reasonable W-2 compensation rules, and payroll overhead before filing Form 2553.',
    sections: [
      {
        heading: 'Evaluating Net Profit Above Self-Employment Thresholds',
        body: 'For single-member LLCs taxed as sole proprietorships, all net profit is generally subject to 15.3% self-employment tax up to the Social Security wage base. An S-Corp splits income between reasonable W-2 salary and owner distributions.',
      },
      {
        heading: 'Accounting for Reasonable Compensation & Payroll Costs',
        body: 'An S-Corp requires running compliant payroll, filing quarterly 941 returns, and preparing a separate Form 1120S. Once net profit consistently exceeds $85,000–$100,000, tax savings typically outweigh administrative costs.',
      },
    ],
  },
  {
    slug: 'refinance-break-even-guide',
    title: 'How to Calculate Your True Mortgage Refinance Break-Even Point',
    category: 'Mortgage Market',
    date: 'November 10, 2026',
    readTime: '4 min read',
    author: 'Margaret Brooks, CMB',
    excerpt:
      'Skip generic rate rules of thumb—compare net monthly interest savings against itemized closing costs and your planned holding timeline.',
    sections: [
      {
        heading: 'Separate Escrow Prepaids from True Loan Costs',
        body: 'Property taxes and homeowners insurance are paid regardless of whether you refinance. Focus your break-even calculation strictly on lender origination, title, appraisal, and recording fees.',
      },
      {
        heading: 'Watch Your Remaining Amortization Schedule',
        body: 'If you are 8 years into a 30-year mortgage, resetting to a new 30-year schedule can lower monthly cash flow while increasing total lifetime interest unless you consider a 20-year term or principal curtailment.',
      },
    ],
  },
  {
    slug: 'homebuyer-tax-documents-checklist',
    title: 'Preparing Self-Employed Financials for Mortgage Underwriting',
    category: 'Guides & Checklists',
    date: 'October 28, 2026',
    readTime: '5 min read',
    author: 'Jordan Chen, NMLS #2084119',
    excerpt:
      'How business deductions impact mortgage qualification—and how early collaboration between your CPA and loan officer prevents closing delays.',
    sections: [
      {
        heading: 'Underwriters Use Net Taxable Income Plus Select Add-Backs',
        body: 'Aggressive write-offs can shrink Schedule C or K-1 qualifying income. Reviewing your draft tax return with a loan officer before April filing helps balance tax savings with borrowing power.',
      },
      {
        heading: 'Separating Business & Personal Liquidity',
        body: 'Keep earnest money and down payment reserves seasoned in a personal or clearly documented account for at least 60 days prior to contract.',
      },
    ],
  },
];

export const TAX_DEADLINES = [
  { date: 'January 15', event: 'Q4 Prior-Year Estimated Tax Payment Due (Form 1040-ES)' },
  { date: 'January 31', event: 'Employer W-2 & Contractor 1099-NEC Furnishing Deadline' },
  { date: 'March 15', event: 'S-Corp (Form 1120S) & Partnership (Form 1065) Filing or Extension' },
  { date: 'April 15', event: 'Individual (1040), C-Corp (1120), Q1 Estimates & IRA Contribution Deadline' },
  { date: 'June 15', event: 'Q2 Federal Estimated Tax Payment Due' },
  { date: 'September 15', event: 'Extended S-Corp/Partnership Returns & Q3 Estimated Payment Due' },
  { date: 'October 15', event: 'Extended Individual (1040) & C-Corp Returns Final Deadline' },
];

export const LOAN_PROGRAMS = [
  {
    program: 'Conventional',
    minDown: '3% – 5%',
    minCredit: '620+',
    pmiRule: 'Removable at 20% equity (78%–80% LTV)',
    bestFor: 'Strong credit profiles, lowest long-term insurance cost',
  },
  {
    program: 'FHA',
    minDown: '3.5%',
    minCredit: '580+',
    pmiRule: 'Upfront + monthly MIP (duration depends on down payment)',
    bestFor: 'Flexible DTI ratios, lower credit tiers, gift-fund friendly',
  },
  {
    program: 'VA',
    minDown: '0%',
    minCredit: '580–620+',
    pmiRule: 'No monthly PMI (VA funding fee unless exempt)',
    bestFor: 'Eligible veterans, active-duty service members & surviving spouses',
  },
  {
    program: 'USDA',
    minDown: '0%',
    minCredit: '640+',
    pmiRule: 'Low guarantee fee (0.35% annual)',
    bestFor: 'Eligible suburban/rural properties within household income limits',
  },
  {
    program: 'Jumbo',
    minDown: '10% – 20%',
    minCredit: '700+',
    pmiRule: 'Varies by wholesale lender & reserve tier',
    bestFor: 'Loan amounts above county conforming limits up to $3.5M+',
  },
];

export const GLOBAL_FAQS = [
  {
    q: 'How are fees structured across legal, tax, and mortgage services?',
    a: 'We prioritize upfront clarity. Most estate plans, business formations, contract reviews, and tax returns are quoted as fixed flat fees. Litigation or complex disputes use itemized hourly retainers, and mortgage pre-approvals carry zero application fees.',
  },
  {
    q: 'Is my initial consultation truly confidential and free?',
    a: 'Yes. Your initial 20–30 minute consultation is complimentary and used to confirm fit, conflicts, and scope. Please avoid sharing highly sensitive account numbers or confidential documents in web forms prior to signing an engagement letter.',
  },
  {
    q: 'How long do typical matters take?',
    a: 'Simple tax returns take 7–10 business days once documents arrive; estate planning portfolios average 2–4 weeks; residential purchase mortgages regularly close in 18–25 days.',
  },
  {
    q: 'What should I bring to my first meeting?',
    a: 'Bring a brief timeline of your goals, any existing contracts or IRS notices, recent pay stubs or last year’s tax return (for tax/mortgage reviews), and a list of key questions. Check our Printable Document Checklist inside Tools for specifics.',
  },
  {
    q: 'Do you work with clients remotely across the United States?',
    a: 'Yes. We serve Austin and Central Texas in person and conduct secure video consultations nationwide where permitted by federal practice rules (tax, IRS, immigration) and state licensing.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept ACH bank transfer, major credit/debit cards, and checks via our encrypted client portal, with clear itemized invoices prior to payment.',
  },
];

export const CAREERS_POSITIONS = [
  {
    id: 'pos-tax-manager',
    title: 'Senior Tax Manager (CPA)',
    department: 'Tax & Accounting',
    location: 'Austin, TX (Hybrid)',
    type: 'Full-Time',
    summary: 'Lead complex 1040, 1120S, and 1065 reviews, mentor junior staff, and collaborate directly with our estate and business attorneys.',
  },
  {
    id: 'pos-estate-associate',
    title: 'Estate & Real Estate Associate Attorney',
    department: 'Legal Counsel',
    location: 'Austin, TX (In-Office / Hybrid)',
    type: 'Full-Time',
    summary: '3+ years Texas bar experience drafting revocable living trusts, commercial leases, and residential closing reviews.',
  },
  {
    id: 'pos-loan-processor',
    title: 'Senior Mortgage Loan Processor',
    department: 'Mortgage Advisory',
    location: 'Remote (US)',
    type: 'Full-Time',
    summary: 'Manage wholesale underwriting conditions, appraisal tracking, and title coordination for 21-day purchase closings.',
  },
];

export const DEMO_PORTAL_DATA = {
  clientName: 'Sarah & Michael Alvarez',
  accountLabel: 'Household & S-Corp Advisory Plan · Demo Preview',
  documents: [
    { id: 'doc-1', name: '2025_Federal_1040_Final_Signed.pdf', category: 'Tax Return', updated: 'Nov 14, 2026', size: '1.8 MB' },
    { id: 'doc-2', name: 'Alvarez_Revocable_Living_Trust_Executed.pdf', category: 'Estate Plan', updated: 'Oct 02, 2026', size: '3.4 MB' },
    { id: 'doc-3', name: 'PreApproval_Letter_Conventional_650K.pdf', category: 'Mortgage', updated: 'Dec 04, 2026', size: '420 KB' },
    { id: 'doc-4', name: 'Q4_2026_Estimated_Tax_Voucher_Checklist.pdf', category: 'Tax Planning', updated: 'Dec 11, 2026', size: '310 KB' },
  ],
  messages: [
    {
      id: 'msg-1',
      sender: 'Margaret Brooks, CMB',
      role: 'Mortgage Director',
      date: 'Dec 12, 2026 · 10:15 AM',
      subject: 'Updated Loan Estimate scenarios uploaded',
      preview: 'We compared the 30-year fixed at 6.125% vs. a 15-year option—both PDF scenarios are ready for your review before Friday.',
    },
    {
      id: 'msg-2',
      sender: 'David Hale, CPA',
      role: 'Tax Director',
      date: 'Dec 08, 2026 · 3:40 PM',
      subject: 'Year-end S-Corp payroll & Q4 estimate reminder',
      preview: 'Your final December payroll adjustment looks right on target for safe-harbor withholding.',
    },
  ],
  invoices: [
    { id: 'INV-2026-114', description: 'Monthly Small Business Accounting (Dec 2026)', amount: '$595.00', status: 'Paid', date: 'Dec 01, 2026' },
    { id: 'INV-2026-098', description: 'Revocable Trust Deed Recording & Amendment', amount: '$350.00', status: 'Due Jan 05', date: 'Dec 10, 2026' },
  ],
  appointments: [
    { id: 'apt-1', title: 'Year-End Tax & Mortgage Alignment Review', advisor: 'David Hale, CPA & Margaret Brooks, CMB', date: 'Dec 21, 2026 · 2:00 PM CT', format: 'Video Conference' },
    { id: 'apt-2', title: 'Annual Estate Plan Check-In', advisor: 'Claire Alden, Esq.', date: 'Jan 14, 2027 · 10:30 AM CT', format: 'Austin Office · Suite 1400' },
  ],
};

export const TRUST_CREDENTIALS_STRIP = [
  'State Bar of Texas Admitted',
  'AICPA & TXCPA Member Firm',
  'NMLS Licensed Brokerage',
  'MBA & NAMB Accredited',
  '50-State Federal Tax Practice',
];
