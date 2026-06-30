/**
 * Core domain types for the School Salary Management System.
 */

/** Predefined teaching/non-teaching designations. "Other" allows a custom value. */
export const PROFESSIONS = [
  "Headmaster/Headmistress",
  "Assistant Teacher",
  "Senior Teacher",
  "Physical Education Teacher",
  "Librarian",
  "Lab Assistant",
  "Clerk",
  "Peon/Support Staff",
  "Other",
] as const;

export type Profession = (typeof PROFESSIONS)[number];

/** Raw values captured by the employee salary form before calculation. */
export interface EmployeeFormValues {
  name: string;
  yearsOfService: number;
  profession: Profession;
  otherProfession?: string;
  basicPay: number;
  applyIncrement: boolean;
  daPercentage: number;
  hraPercentage: number;
}

/**
 * Full salary record persisted in localStorage, including the original
 * inputs and every value derived from the salary calculation rules.
 */
export interface SalaryRecord {
  id: string;
  name: string;
  yearsOfService: number;
  profession: Profession;
  otherProfession?: string;
  basicPay: number;
  applyIncrement: boolean;
  finalBasicPay: number;
  daPercentage: number;
  daAmount: number;
  hraPercentage: number;
  hraAmount: number;
  grossSalary: number;
  createdDate: string; // ISO date string
  updatedDate?: string;
}

/** Result of running the salary calculation engine on a set of inputs. */
export interface SalaryCalculationResult {
  finalBasicPay: number;
  daAmount: number;
  hraAmount: number;
  grossSalary: number;
}

/** Aggregate dashboard statistics derived from all salary records. */
export interface SalaryStats {
  totalEmployees: number;
  totalSalaryBill: number;
  averageSalary: number;
  highestSalary: number;
}
