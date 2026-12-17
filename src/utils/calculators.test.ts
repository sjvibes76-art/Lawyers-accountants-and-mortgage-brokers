import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMortgagePayment,
  calculateRefinanceBreakEven,
  estimateFederalTax,
  validateEmail,
  validateUSPhone,
  validateUSZip,
} from './calculators';

test('calculateMortgagePayment computes standard 30-year loan with 20% down accurately', () => {
  const result = calculateMortgagePayment({
    homePrice: 500000,
    downPayment: 100000,
    annualInterestRate: 6.0,
    termYears: 30,
    annualPropertyTax: 6000,
    annualInsurance: 1800,
    monthlyHoa: 100,
  });

  assert.equal(result.loanAmount, 400000);
  assert.equal(result.downPaymentPercent, 20);
  assert.equal(result.estimatedMonthlyPmi, 0);
  assert.equal(result.monthlyPrincipalAndInterest, 2398.2);
  assert.equal(result.monthlyPropertyTax, 500);
  assert.equal(result.monthlyInsurance, 150);
  assert.equal(result.totalMonthlyPayment, 3148.2);
});

test('calculateMortgagePayment adds PMI when down payment is below 20% and handles 0% rate', () => {
  const result = calculateMortgagePayment({
    homePrice: 300000,
    downPayment: 15000,
    annualInterestRate: 0,
    termYears: 15,
    annualPropertyTax: 0,
    annualInsurance: 0,
    monthlyHoa: 0,
  });

  assert.equal(result.loanAmount, 285000);
  assert.equal(result.monthlyPrincipalAndInterest, 1583.33);
  assert.ok(result.estimatedMonthlyPmi > 0);
});

test('calculateRefinanceBreakEven computes monthly savings and break-even months', () => {
  const result = calculateRefinanceBreakEven({
    currentBalance: 400000,
    currentRate: 7.25,
    currentRemainingYears: 28,
    newRate: 5.75,
    newTermYears: 28,
    closingCosts: 4800,
  });

  assert.ok(result.monthlySavings > 350);
  assert.ok(result.breakEvenMonths !== null && result.breakEvenMonths > 0 && result.breakEvenMonths < 24);
  assert.equal(result.isBeneficial, true);
});

test('calculateRefinanceBreakEven marks higher rate refinance as non-beneficial', () => {
  const result = calculateRefinanceBreakEven({
    currentBalance: 300000,
    currentRate: 4.0,
    currentRemainingYears: 25,
    newRate: 6.5,
    newTermYears: 30,
    closingCosts: 3500,
  });

  assert.equal(result.breakEvenMonths, null);
  assert.equal(result.isBeneficial, false);
});

test('estimateFederalTax computes single vs married joint brackets and self-employment tax', () => {
  const single = estimateFederalTax({
    grossIncome: 120000,
    filingStatus: 'single',
    retirementContributions: 10000,
    isSelfEmployed: false,
  });

  const married = estimateFederalTax({
    grossIncome: 120000,
    filingStatus: 'married_joint',
    retirementContributions: 10000,
    isSelfEmployed: false,
  });

  assert.equal(single.standardDeduction, 15000);
  assert.equal(married.standardDeduction, 30000);
  assert.ok(single.totalEstimatedTax > married.totalEstimatedTax);

  const se = estimateFederalTax({
    grossIncome: 120000,
    filingStatus: 'single',
    retirementContributions: 0,
    isSelfEmployed: true,
  });
  assert.ok(se.estimatedSelfEmploymentTax > 15000);
});

test('US form validators accept valid inputs and reject invalid ones', () => {
  assert.equal(validateEmail('client@austin.com'), true);
  assert.equal(validateEmail('not-an-email'), false);

  assert.equal(validateUSPhone('(555) 123-4567'), true);
  assert.equal(validateUSPhone('555-123-4567'), true);
  assert.equal(validateUSPhone('12345'), false);

  assert.equal(validateUSZip('78701'), true);
  assert.equal(validateUSZip('78701-1234'), true);
  assert.equal(validateUSZip('7870'), false);
});
