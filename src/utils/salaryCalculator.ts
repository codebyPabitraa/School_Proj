import type { SalaryCalculationResult } from "@/types/salary";

/**
 * Computes the full salary breakdown for an employee based on the school's
 * salary policy rules.
 *
 * Rule 1: If the annual 3% increment is enabled, the basic pay is bumped up
 *         by 3% once: newBasic = basicPay * 1.03 (otherwise newBasic = basicPay).
 *
 * Rule 2: Employees with more than 18 years of service receive an *additional*
 *         compounded 3% increment for every year of service beyond 18:
 *         finalBasic = newBasic * (1.03 ** extraYears), where
 *         extraYears = yearsOfService - 18 (only when yearsOfService > 18).
 *
 * Rule 3: Dearness Allowance (DA) is a percentage of the final basic pay.
 * Rule 4: House Rent Allowance (HRA) is a percentage of the final basic pay.
 * Rule 5: Gross salary is the sum of final basic pay, DA, and HRA.
 */
export function calculateSalary(params: {
  basicPay: number;
  yearsOfService: number;
  applyIncrement: boolean;
  daPercentage: number;
  hraPercentage: number;
}): SalaryCalculationResult {
  const { basicPay, yearsOfService, applyIncrement, daPercentage, hraPercentage } = params;

  // Rule 1: optional flat 3% annual increment.
  const newBasic = applyIncrement ? basicPay * 1.03 : basicPay;

  // Rule 2: extra compounded 3% increment per year of service beyond 18.
  const extraYears = yearsOfService > 18 ? yearsOfService - 18 : 0;
  const finalBasicPay = extraYears > 0 ? newBasic * Math.pow(1.03, extraYears) : newBasic;

  // Rule 3 & 4: DA and HRA are calculated against the final basic pay.
  const daAmount = finalBasicPay * (daPercentage / 100);
  const hraAmount = finalBasicPay * (hraPercentage / 100);

  // Rule 5: gross salary combines basic, DA, and HRA.
  const grossSalary = finalBasicPay + daAmount + hraAmount;

  return {
    finalBasicPay: roundCurrency(finalBasicPay),
    daAmount: roundCurrency(daAmount),
    hraAmount: roundCurrency(hraAmount),
    grossSalary: roundCurrency(grossSalary),
  };
}

/** Rounds a currency value to 2 decimal places, avoiding floating point noise. */
export function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/** Formats a number as Indian Rupee currency for display. */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value);
}

/** Formats an ISO date string into a friendly, locale-aware date. */
export function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}
