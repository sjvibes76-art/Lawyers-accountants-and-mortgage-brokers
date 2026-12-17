import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Calculator, RefreshCw, Landmark, Printer, CheckSquare, Square } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { SITE_CONFIG } from '../data/firmData';
import {
  calculateMortgagePayment,
  calculateRefinanceBreakEven,
  estimateFederalTax,
  formatUSD,
  type FilingStatus,
} from '../utils/calculators';

const CHECKLISTS: Record<string, string[]> = {
  'Estate Planning': [
    'List of all real estate deeds and approximate equity',
    'Current retirement (401k/IRA) and life insurance beneficiary summaries',
    'Names and contact info for proposed guardians, executors, and trustees',
    'Existing wills, trusts, or divorce decrees (if applicable)',
  ],
  'Personal & Business Tax': [
    'Prior 2 years of federal and state tax returns',
    'W-2s, 1099-NEC/DIV/INT/B forms, and K-1 schedules',
    'Year-end Profit & Loss statement and Balance Sheet (if business owner)',
    'IRS or state notices (all pages) if requesting notice resolution',
  ],
  'Mortgage Application': [
    'Last 30 days of pay stubs and last 2 years of W-2s',
    'Last 2 years of personal/business tax returns (if self-employed)',
    'Last 2 months of full checking/savings/investment asset statements',
    'Government-issued photo ID and current mortgage statement (if refinancing)',
  ],
  'Business Formation & Tax': [
    'Proposed entity name choices and ownership percentages',
    'Registered agent physical address in formation state',
    'Projected 12-month revenue and owner compensation goals',
    'Existing partner or contractor agreements to harmonize',
  ],
};

export function ToolsPage() {
  const [searchParams] = useSearchParams();
  const initialChecklist = searchParams.get('checklist');
  const defaultChecklistKey =
    initialChecklist && CHECKLISTS[initialChecklist] ? initialChecklist : 'Mortgage Application';

  // 1. Mortgage Payment Calculator State
  const [homePrice, setHomePrice] = useState(485000);
  const [downPayment, setDownPayment] = useState(97000);
  const [interestRate, setInterestRate] = useState(6.125);
  const [termYears, setTermYears] = useState(30);
  const [annualTax, setAnnualTax] = useState(7200);
  const [annualInsurance, setAnnualInsurance] = useState(2100);
  const [monthlyHoa, setMonthlyHoa] = useState(75);

  const mortgageResult = calculateMortgagePayment({
    homePrice,
    downPayment,
    annualInterestRate: interestRate,
    termYears,
    annualPropertyTax: annualTax,
    annualInsurance,
    monthlyHoa,
  });

  // 2. Refinance Break-Even Calculator State
  const [currentBalance, setCurrentBalance] = useState(380000);
  const [currentRate, setCurrentRate] = useState(7.125);
  const [currentRemainingYears, setCurrentRemainingYears] = useState(28);
  const [newRate, setNewRate] = useState(5.75);
  const [newTermYears, setNewTermYears] = useState(28);
  const [closingCosts, setClosingCosts] = useState(4600);

  const refiResult = calculateRefinanceBreakEven({
    currentBalance,
    currentRate,
    currentRemainingYears,
    newRate,
    newTermYears,
    closingCosts,
  });

  // 3. Federal Tax Estimator State
  const [grossIncome, setGrossIncome] = useState(145000);
  const [filingStatus, setFilingStatus] = useState<FilingStatus>('married_joint');
  const [retirementContrib, setRetirementContrib] = useState(15000);
  const [isSelfEmployed, setIsSelfEmployed] = useState(false);

  const taxResult = estimateFederalTax({
    grossIncome,
    filingStatus,
    retirementContributions: retirementContrib,
    isSelfEmployed,
  });

  // 4. Printable Checklist State
  const [selectedChecklist, setSelectedChecklist] = useState(defaultChecklistKey);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const toggleItem = (item: string) => {
    setCheckedItems((prev) => ({ ...prev, [item]: !prev[item] }));
  };

  return (
    <div className="py-12 sm:py-16 bg-[#F8F9FB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
        <div>
          <Breadcrumb items={[{ label: 'Calculators & Tools' }]} />
          <div className="max-w-2xl">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1F26]">
              Financial Calculators &amp; Preparation Checklists
            </h1>
            <p className="mt-3 text-base text-[#6B7280] leading-relaxed">
              Model monthly mortgage costs, refinance break-even timing, illustrative federal tax estimates, and printable document checklists.
            </p>
          </div>
          <nav aria-label="Calculator sections" className="mt-5 flex flex-wrap gap-4 text-xs font-medium text-[#2F5BEA] no-print">
            <a href="#mortgage-calc" className="hover:underline">Mortgage Payment Calculator</a>
            <a href="#refi-calc" className="hover:underline">Refinance Break-Even</a>
            <a href="#tax-calc" className="hover:underline">Federal Tax Estimator</a>
            <a href="#checklist" className="hover:underline">Printable Checklists</a>
          </nav>
        </div>

        {/* 1. MORTGAGE PAYMENT CALCULATOR */}
        <section id="mortgage-calc" className="bg-white rounded-lg border border-[#D5DAE3] p-6 sm:p-8">
          <div className="flex items-center gap-2.5 mb-6">
            <Calculator className="h-5 w-5 text-[#2F5BEA]" aria-hidden="true" />
            <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">
              Mortgage Payment Calculator (PITI + HOA)
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="calc-home-price" className="block text-xs font-medium text-[#1C1F26] mb-1">
                  Home Price ($)
                </label>
                <input
                  id="calc-home-price"
                  type="number"
                  min={0}
                  step={5000}
                  value={homePrice}
                  onChange={(e) => setHomePrice(Number(e.target.value) || 0)}
                  className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="calc-down" className="block text-xs font-medium text-[#1C1F26] mb-1">
                  Down Payment ($ — {mortgageResult.downPaymentPercent}%)
                </label>
                <input
                  id="calc-down"
                  type="number"
                  min={0}
                  step={1000}
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value) || 0)}
                  className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="calc-rate" className="block text-xs font-medium text-[#1C1F26] mb-1">
                  Interest Rate (% APR)
                </label>
                <input
                  id="calc-rate"
                  type="number"
                  min={0}
                  max={20}
                  step={0.125}
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value) || 0)}
                  className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="calc-term" className="block text-xs font-medium text-[#1C1F26] mb-1">
                  Loan Term
                </label>
                <select
                  id="calc-term"
                  value={termYears}
                  onChange={(e) => setTermYears(Number(e.target.value))}
                  className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                >
                  <option value={30}>30 Years Fixed</option>
                  <option value={20}>20 Years Fixed</option>
                  <option value={15}>15 Years Fixed</option>
                </select>
              </div>
              <div>
                <label htmlFor="calc-tax" className="block text-xs font-medium text-[#1C1F26] mb-1">
                  Annual Property Tax ($)
                </label>
                <input
                  id="calc-tax"
                  type="number"
                  min={0}
                  step={250}
                  value={annualTax}
                  onChange={(e) => setAnnualTax(Number(e.target.value) || 0)}
                  className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="calc-ins" className="block text-xs font-medium text-[#1C1F26] mb-1">
                  Annual Home Insurance ($)
                </label>
                <input
                  id="calc-ins"
                  type="number"
                  min={0}
                  step={100}
                  value={annualInsurance}
                  onChange={(e) => setAnnualInsurance(Number(e.target.value) || 0)}
                  className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="calc-hoa" className="block text-xs font-medium text-[#1C1F26] mb-1">
                  Monthly HOA Dues ($)
                </label>
                <input
                  id="calc-hoa"
                  type="number"
                  min={0}
                  step={25}
                  value={monthlyHoa}
                  onChange={(e) => setMonthlyHoa(Number(e.target.value) || 0)}
                  className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                />
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#EDF0F5] rounded-lg border border-[#D5DAE3] p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#6B7280]">Estimated Total Monthly Payment</p>
                <p className="mt-1 font-serif text-4xl font-semibold text-[#1C1F26] tabular-nums" data-testid="mortgage-total-monthly">
                  {formatUSD(mortgageResult.totalMonthlyPayment, 2)}
                </p>
                <p className="text-xs text-[#6B7280] mt-1 tabular-nums">
                  Loan Principal: {formatUSD(mortgageResult.loanAmount)}
                </p>

                <dl className="mt-5 space-y-2.5 text-sm border-t border-[#D5DAE3] pt-4">
                  <div className="flex justify-between">
                    <dt className="text-[#6B7280]">Principal &amp; Interest</dt>
                    <dd className="font-medium text-[#1C1F26] tabular-nums">
                      {formatUSD(mortgageResult.monthlyPrincipalAndInterest, 2)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#6B7280]">Property Tax</dt>
                    <dd className="font-medium text-[#1C1F26] tabular-nums">
                      {formatUSD(mortgageResult.monthlyPropertyTax, 2)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#6B7280]">Homeowners Insurance</dt>
                    <dd className="font-medium text-[#1C1F26] tabular-nums">
                      {formatUSD(mortgageResult.monthlyInsurance, 2)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#6B7280]">Monthly HOA</dt>
                    <dd className="font-medium text-[#1C1F26] tabular-nums">
                      {formatUSD(mortgageResult.monthlyHoa, 2)}
                    </dd>
                  </div>
                  {mortgageResult.estimatedMonthlyPmi > 0 && (
                    <div className="flex justify-between">
                      <dt className="text-[#6B7280]">Est. PMI (&lt;20% down)</dt>
                      <dd className="font-medium text-[#2F5BEA] tabular-nums">
                        {formatUSD(mortgageResult.estimatedMonthlyPmi, 2)}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="mt-6 pt-4 border-t border-[#D5DAE3] flex items-center justify-between gap-2">
                <span className="text-xs text-[#6B7280] tabular-nums">
                  Lifetime interest: {formatUSD(mortgageResult.totalInterestPaid)}
                </span>
                <Link to="/mortgage" className="text-xs font-semibold text-[#2F5BEA] hover:underline">
                  Get Pre-Approved →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. REFINANCE BREAK-EVEN CALCULATOR */}
        <section id="refi-calc" className="bg-white rounded-lg border border-[#D5DAE3] p-6 sm:p-8">
          <div className="flex items-center gap-2.5 mb-6">
            <RefreshCw className="h-5 w-5 text-[#2F5BEA]" aria-hidden="true" />
            <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">
              Refinance Break-Even Calculator
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="refi-balance" className="block text-xs font-medium text-[#1C1F26] mb-1">
                  Current Loan Balance ($)
                </label>
                <input
                  id="refi-balance"
                  type="number"
                  min={0}
                  step={5000}
                  value={currentBalance}
                  onChange={(e) => setCurrentBalance(Number(e.target.value) || 0)}
                  className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="refi-costs" className="block text-xs font-medium text-[#1C1F26] mb-1">
                  Estimated Closing Costs ($)
                </label>
                <input
                  id="refi-costs"
                  type="number"
                  min={0}
                  step={250}
                  value={closingCosts}
                  onChange={(e) => setClosingCosts(Number(e.target.value) || 0)}
                  className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="refi-cur-rate" className="block text-xs font-medium text-[#1C1F26] mb-1">
                  Current Rate (%)
                </label>
                <input
                  id="refi-cur-rate"
                  type="number"
                  min={0}
                  step={0.125}
                  value={currentRate}
                  onChange={(e) => setCurrentRate(Number(e.target.value) || 0)}
                  className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="refi-new-rate" className="block text-xs font-medium text-[#1C1F26] mb-1">
                  New Rate (%)
                </label>
                <input
                  id="refi-new-rate"
                  type="number"
                  min={0}
                  step={0.125}
                  value={newRate}
                  onChange={(e) => setNewRate(Number(e.target.value) || 0)}
                  className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="refi-cur-years" className="block text-xs font-medium text-[#1C1F26] mb-1">
                  Remaining Term (Years)
                </label>
                <input
                  id="refi-cur-years"
                  type="number"
                  min={1}
                  max={30}
                  value={currentRemainingYears}
                  onChange={(e) => setCurrentRemainingYears(Number(e.target.value) || 1)}
                  className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="refi-new-years" className="block text-xs font-medium text-[#1C1F26] mb-1">
                  New Term (Years)
                </label>
                <input
                  id="refi-new-years"
                  type="number"
                  min={1}
                  max={30}
                  value={newTermYears}
                  onChange={(e) => setNewTermYears(Number(e.target.value) || 1)}
                  className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                />
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#EDF0F5] rounded-lg border border-[#D5DAE3] p-6 space-y-4">
              <div>
                <p className="text-xs font-medium text-[#6B7280]">Break-Even Timeline</p>
                <p className="mt-1 font-serif text-3xl font-semibold text-[#1C1F26] tabular-nums" data-testid="refi-breakeven">
                  {refiResult.breakEvenMonths !== null
                    ? `${refiResult.breakEvenMonths} months`
                    : 'No monthly savings'}
                </p>
              </div>
              <dl className="space-y-2.5 text-sm border-t border-[#D5DAE3] pt-4">
                <div className="flex justify-between">
                  <dt className="text-[#6B7280]">Current P&amp;I</dt>
                  <dd className="tabular-nums font-medium">{formatUSD(refiResult.currentMonthlyPI, 2)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#6B7280]">New P&amp;I</dt>
                  <dd className="tabular-nums font-medium">{formatUSD(refiResult.newMonthlyPI, 2)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#6B7280]">Monthly Savings</dt>
                  <dd className="tabular-nums font-semibold text-[#2F5BEA]">
                    {formatUSD(refiResult.monthlySavings, 2)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#6B7280]">Est. 5-Year Net Savings</dt>
                  <dd className="tabular-nums font-semibold text-[#1C1F26]">
                    {formatUSD(refiResult.fiveYearNetSavings)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* 3. FEDERAL TAX ESTIMATOR */}
        <section id="tax-calc" className="bg-white rounded-lg border border-[#D5DAE3] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div className="flex items-center gap-2.5">
              <Landmark className="h-5 w-5 text-[#2F5BEA]" aria-hidden="true" />
              <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">
                Federal Income Tax Estimator (Illustrative Estimate)
              </h2>
            </div>
            <span className="text-xs text-[#6B7280]">Planning estimate only — not formal tax advice</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="tax-gross" className="block text-xs font-medium text-[#1C1F26] mb-1">
                  Annual Gross Income ($)
                </label>
                <input
                  id="tax-gross"
                  type="number"
                  min={0}
                  step={5000}
                  value={grossIncome}
                  onChange={(e) => setGrossIncome(Number(e.target.value) || 0)}
                  className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="tax-status" className="block text-xs font-medium text-[#1C1F26] mb-1">
                  Filing Status
                </label>
                <select
                  id="tax-status"
                  value={filingStatus}
                  onChange={(e) => setFilingStatus(e.target.value as FilingStatus)}
                  className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm"
                >
                  <option value="single">Single</option>
                  <option value="married_joint">Married Filing Jointly</option>
                  <option value="head_household">Head of Household</option>
                </select>
              </div>
              <div>
                <label htmlFor="tax-retire" className="block text-xs font-medium text-[#1C1F26] mb-1">
                  Pre-Tax 401(k) / IRA Contributions ($)
                </label>
                <input
                  id="tax-retire"
                  type="number"
                  min={0}
                  step={1000}
                  value={retirementContrib}
                  onChange={(e) => setRetirementContrib(Number(e.target.value) || 0)}
                  className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                />
              </div>
              <div className="flex items-end pb-2">
                <label className="inline-flex items-center gap-2.5 text-sm text-[#1C1F26] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isSelfEmployed}
                    onChange={(e) => setIsSelfEmployed(e.target.checked)}
                    className="h-4 w-4 rounded border-[#D5DAE3] text-[#2F5BEA]"
                  />
                  <span>Self-Employed / Schedule C Income</span>
                </label>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#EDF0F5] rounded-lg border border-[#D5DAE3] p-6 space-y-4">
              <div>
                <p className="text-xs font-medium text-[#6B7280]">Estimated Total Federal Tax</p>
                <p className="mt-1 font-serif text-3xl font-semibold text-[#1C1F26] tabular-nums" data-testid="tax-total">
                  {formatUSD(taxResult.totalEstimatedTax)}
                </p>
              </div>
              <dl className="space-y-2 text-sm border-t border-[#D5DAE3] pt-4">
                <div className="flex justify-between">
                  <dt className="text-[#6B7280]">Standard Deduction</dt>
                  <dd className="tabular-nums font-medium">{formatUSD(taxResult.standardDeduction)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#6B7280]">Est. Taxable Income</dt>
                  <dd className="tabular-nums font-medium">{formatUSD(taxResult.taxableIncome)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#6B7280]">Effective Federal Rate</dt>
                  <dd className="tabular-nums font-semibold text-[#2F5BEA]">{taxResult.effectiveRatePercent}%</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#6B7280]">Marginal Bracket</dt>
                  <dd className="tabular-nums font-medium">{taxResult.marginalBracketPercent}%</dd>
                </div>
              </dl>
            </div>
          </div>
          <p className="mt-4 text-xs text-[#6B7280]">{SITE_CONFIG.disclaimers.accounting}</p>
        </section>

        {/* 4. PRINTABLE DOCUMENT CHECKLIST */}
        <section id="checklist" className="bg-white rounded-lg border border-[#D5DAE3] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">
                Printable Preparation Checklist
              </h2>
              <p className="mt-1 text-sm text-[#6B7280]">
                Choose a service below to check off documents before your consultation or print a clean copy.
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] hover:bg-[#EDF0F5] text-sm font-medium text-[#1C1F26] self-start no-print"
            >
              <Printer className="h-4 w-4 text-[#2F5BEA]" aria-hidden="true" />
              <span>Print Checklist</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 bg-[#EDF0F5] rounded-lg border border-[#D5DAE3] mb-6 no-print">
            {Object.keys(CHECKLISTS).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedChecklist(key)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors ${
                  selectedChecklist === key
                    ? 'bg-white text-[#1C1F26] shadow-xs'
                    : 'text-[#6B7280] hover:text-[#1C1F26]'
                }`}
              >
                {key}
              </button>
            ))}
          </div>

          <h3 className="font-serif text-lg font-semibold text-[#1C1F26] mb-3">
            {selectedChecklist} — Document Checklist
          </h3>
          <ul className="space-y-2.5">
            {CHECKLISTS[selectedChecklist].map((item) => {
              const checked = !!checkedItems[item];
              return (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => toggleItem(item)}
                    className="w-full text-left p-3.5 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] hover:bg-[#EDF0F5] flex items-start gap-3 transition-colors"
                  >
                    {checked ? (
                      <CheckSquare className="h-5 w-5 text-[#2F5BEA] shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <Square className="h-5 w-5 text-[#6B7280] shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <span className={`text-sm ${checked ? 'line-through text-[#6B7280]' : 'text-[#1C1F26]'}`}>
                      {item}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
