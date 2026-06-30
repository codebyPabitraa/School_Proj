import { z } from "zod";
import { PROFESSIONS } from "@/types/salary";

/**
 * Validation rules:
 * - Name cannot be empty.
 * - Years of service: 0-60, no negatives.
 * - Basic pay must be greater than zero.
 * - DA / HRA percentages cannot be negative.
 *
 * Numeric fields are read via RHF's `valueAsNumber` so the schema can work
 * directly with `number` types instead of needing coercion.
 */
export const employeeFormSchema = z
  .object({
    name: z.string().trim().min(1, "Employee name is required"),
    yearsOfService: z
      .number({ error: "Years of service must be a number" })
      .min(0, "Years of service cannot be negative")
      .max(60, "Years of service cannot exceed 60"),
    profession: z.enum(PROFESSIONS, { error: "Profession is required" }),
    otherProfession: z.string().trim().optional(),
    basicPay: z
      .number({ error: "Basic pay must be a number" })
      .gt(0, "Basic pay must be greater than zero"),
    applyIncrement: z.boolean(),
    daPercentage: z
      .number({ error: "DA percentage must be a number" })
      .min(0, "DA percentage cannot be negative"),
    hraPercentage: z
      .number({ error: "HRA percentage must be a number" })
      .min(0, "HRA percentage cannot be negative"),
  })
  .refine(
    (data) => data.profession !== "Other" || (data.otherProfession && data.otherProfession.length > 0),
    {
      message: "Please specify the profession",
      path: ["otherProfession"],
    }
  );

export type EmployeeFormSchema = z.infer<typeof employeeFormSchema>;
