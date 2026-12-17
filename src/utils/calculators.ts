export interface MortgageInput {
  homePrice: number;
  downPayment: number;
  annualInterestRate: number; // e.g., 6.25 for 6.25%
  termYears: number; // e.g., 30 or 15
  annualPropertyTax: number;
  annualInsurance: number;
  monthlyHoa: number;
}

export interface MortgageResult {
  loanAmount: number;
  downPaymentPercent: number;
  monthlyPrincipalAndInterest: number;
  monthlyPropertyTax: number;
  monthlyInsurance: number;
  monthlyHoa: number;
  estimatedMonthlyPmi: number;
  totalMonthlyPayment: number;
  totalInterestPaid: number;
  totalLoanCost: number;
}

export function calculateMortgagePayment(input: MortgageInput): MortgageResult {
  const homePrice = Math.max(0, input.homePrice);
  const downPayment = Math.min(homePrice, Math.max(0, input.downPayment));
  const loanAmount = Math.max(0, homePrice - downPayment);
  const downPaymentPercent = homePrice > 0 ? (downPayment / homePrice) * 100 : 0;

  const termMonths = Math.max(1, Math.round(input.termYears * 12));
  const monthlyRate = Math.max(0, input.annualInterestRate) / 100 / 12;

  let monthlyPrincipalAndInterest = 0;
  if (loanAmount > 0) {
    if (monthlyRate === 0) {
      monthlyPrincipalAndInterest = loanAmount / termMonths;
    } else {
      const factor = Math.pow(1 + monthlyRate, termMonths);
      monthlyPrincipalAndInterest = (loanAmount * (monthlyRate * factor)) / (factor - 1);
    }
  }

  const monthlyPropertyTax = Math.max(0, input.annualPropertyTax) / 12;
  const monthlyInsurance = Math.max(0, input.annualInsurance) / 12;
  const monthlyHoa = Math.max(0, input.monthlyHoa);

  // Typical conventional PMI estimate (~0.55% annually) when LTV > 80%
  const ltv = homePrice > 0 ? loanAmount / homePrice : 0;
  const estimatedMonthlyPmi = ltv > 0.8 ? (loanAmount * 0.0055) / 12 : 0;

  const totalMonthlyPayment =
    monthlyPrincipalAndInterest +
    monthlyPropertyTax +
    monthlyInsurance +
    monthlyHoa +
    estimatedMonthlyPmi;

  const totalInterestPaid = Math.max(0, monthlyPrincipalAndInterest * termMonths - loanAmount);
  const totalLoanCost = loanAmount + totalInterestPaid;

  return {
    loanAmount: round2(loanAmount),
    downPaymentPercent: round2(downPaymentPercent),
    monthlyPrincipalAndInterest: round2(monthlyPrincipalAndInterest),
    monthlyPropertyTax: round2(monthlyPropertyTax),
    monthlyInsurance: round2(monthlyInsurance),
    monthlyHoa: round2(monthlyHoa),
    estimatedMonthlyPmi: round2(estimatedMonthlyPmi),
    totalMonthlyPayment: round2(totalMonthlyPayment),
    totalInterestPaid: round2(totalInterestPaid),
    totalLoanCost: round2(totalLoanCost),
  };
}

export interface RefinanceInput {
  currentBalance: number;
  currentRate: number;
  currentRemainingYears: number;
  newRate: number;
  newTermYears: number;
  closingCosts: number;
}

export interface RefinanceResult {
  currentMonthlyPI: number;
  newMonthlyPI: number;
  monthlySavings: number;
  breakEvenMonths: number | null;
  fiveYearNetSavings: number;
  isBeneficial: boolean;
}

export function calculateRefinanceBreakEven(input: RefinanceInput): RefinanceResult {
  const balance = Math.max(0, input.currentBalance);
  const currentMonthlyPI = computePI(balance, input.currentRate, input.currentRemainingYears);
  const newMonthlyPI = computePI(balance, input.newRate, input.newTermYears);
  const monthlySavings = currentMonthlyPI - newMonthlyPI;
  const closingCosts = Math.max(0, input.closingCosts);

  let breakEvenMonths: number | null = null;
  if (monthlySavings > 0) {
    breakEvenMonths = closingCosts === 0 ? 0 : Math.ceil(closingCosts / monthlySavings);
  }

  const fiveYearNetSavings = monthlySavings * 60 - closingCosts;

  return {
    currentMonthlyPI: round2(currentMonthlyPI),
    newMonthlyPI: round2(newMonthlyPI),
    monthlySavings: round2(monthlySavings),
    breakEvenMonths,
    fiveYearNetSavings: round2(fiveYearNetSavings),
    isBeneficial: monthlySavings > 0 && fiveYearNetSavings > 0,
  };
}

function computePI(principal: number, annualRate: number, years: number): number {
  if (principal <= 0) return 0;
  const months = Math.max(1, Math.round(years * 12));
  const r = Math.max(0, annualRate) / 100 / 12;
  if (r === 0) return principal / months;
  const factor = Math.pow(1 + r, months);
  return (principal * (r * factor)) / (factor - 1);
}

export type FilingStatus = 'single' | 'married_joint' | 'head_household';

export interface TaxEstimatorInput {
  grossIncome: number;
  filingStatus: FilingStatus;
  retirementContributions: number; // pre-tax 401k / traditional IRA
  isSelfEmployed: boolean;
}

export interface TaxEstimatorResult {
  standardDeduction: number;
  taxableIncome: number;
  estimatedFederalIncomeTax: number;
  estimatedSelfEmploymentTax: number;
  totalEstimatedTax: number;
  effectiveRatePercent: number;
  marginalBracketPercent: number;
}

// Illustrative 2026 US Federal brackets for planning estimate purposes only
const STANDARD_DEDUCTIONS: Record<FilingStatus, number> = {
  single: 15000,
  married_joint: 30000,
  head_household: 22500,
};

const BRACKETS: Record<FilingStatus, { upTo: number; rate: number }[]> = {
  single: [
    { upTo: 11925, rate: 0.1 },
    { upTo: 48475, rate: 0.12 },
    { upTo: 103350, rate: 0.22 },
    { upTo: 197300, rate: 0.24 },
    { upTo: 250525, rate: 0.32 },
    { upTo: 626350, rate: 0.35 },
    { upTo: Infinity, rate: 0.37 },
  ],
  married_joint: [
    { upTo: 23850, rate: 0.1 },
    { upTo: 96950, rate: 0.12 },
    { upTo: 206700, rate: 0.22 },
    { upTo: 394600, rate: 0.24 },
    { upTo: 501050, rate: 0.32 },
    { upTo: 751600, rate: 0.35 },
    { upTo: Infinity, rate: 0.37 },
  ],
  head_household: [
    { upTo: 17000, rate: 0.1 },
    { upTo: 64850, rate: 0.12 },
    { upTo: 103350, rate: 0.22 },
    { upTo: 197300, rate: 0.24 },
    { upTo: 250500, rate: 0.32 },
    { upTo: 626350, rate: 0.35 },
    { upTo: Infinity, rate: 0.37 },
  ],
};

export function estimateFederalTax(input: TaxEstimatorInput): TaxEstimatorResult {
  const gross = Math.max(0, input.grossIncome);
  const preTax = Math.min(gross, Math.max(0, input.retirementContributions));
  const standardDeduction = STANDARD_DEDUCTIONS[input.filingStatus];

  // 15.3% SE tax on 92.35% of net SE income (simplified SS cap at 176,100)
  let estimatedSelfEmploymentTax = 0;
  let seHalfDeduction = 0;
  if (input.isSelfEmployed && gross > 0) {
    const netEarnings = gross * 0.9235;
    const ssPortion = Math.min(netEarnings, 176100) * 0.124;
    const medicarePortion = netEarnings * 0.029;
    estimatedSelfEmploymentTax = ssPortion + medicarePortion;
    seHalfDeduction = estimatedSelfEmploymentTax * 0.5;
  }

  const agi = Math.max(0, gross - preTax - seHalfDeduction);
  const taxableIncome = Math.max(0, agi - standardDeduction);

  const brackets = BRACKETS[input.filingStatus];
  let remaining = taxableIncome;
  let prevCap = 0;
  let incomeTax = 0;
  let marginalBracketPercent = 10;

  for (const tier of brackets) {
    if (taxableIncome <= prevCap) break;
    const slice = Math.min(remaining, tier.upTo - prevCap);
    if (slice > 0) {
      incomeTax += slice * tier.rate;
      marginalBracketPercent = Math.round(tier.rate * 100);
      remaining -= slice;
    }
    prevCap = tier.upTo;
  }

  const totalEstimatedTax = incomeTax + estimatedSelfEmploymentTax;
  const effectiveRatePercent = gross > 0 ? (totalEstimatedTax / gross) * 100 : 0;

  return {
    standardDeduction,
    taxableIncome: round2(taxableIncome),
    estimatedFederalIncomeTax: round2(incomeTax),
    estimatedSelfEmploymentTax: round2(estimatedSelfEmploymentTax),
    totalEstimatedTax: round2(totalEstimatedTax),
    effectiveRatePercent: round2(effectiveRatePercent),
    marginalBracketPercent,
  };
}

export function formatUSD(amount: number, decimals = 0): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validateUSPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 || (digits.length === 11 && digits.startsWith('1'));
}

export function validateUSZip(zip: string): boolean {
  return /^\d{5}(-\d{4})?$/.test(zip.trim());
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
