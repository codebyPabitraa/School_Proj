import { useEffect, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calculator, UserPlus, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { employeeFormSchema, type EmployeeFormSchema } from "@/lib/validation";
import { PROFESSIONS } from "@/types/salary";
import type { EmployeeFormValues, SalaryRecord } from "@/types/salary";
import { calculateSalary, formatCurrency } from "@/utils/salaryCalculator";

const DEFAULT_VALUES: EmployeeFormSchema = {
  name: "",
  yearsOfService: 0,
  profession: "Assistant Teacher",
  otherProfession: "",
  basicPay: 0,
  applyIncrement: false,
  daPercentage: 0,
  hraPercentage: 0,
};

interface EmployeeFormProps {
  onSubmit: (values: EmployeeFormValues) => void;
  editingRecord?: SalaryRecord | null;
  onCancelEdit?: () => void;
}

export function EmployeeForm({ onSubmit, editingRecord, onCancelEdit }: EmployeeFormProps) {
  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors },
  } = useForm<EmployeeFormSchema>({
    resolver: zodResolver(employeeFormSchema),
    defaultValues: DEFAULT_VALUES,
  });

  // When an existing record is selected for editing, populate the form.
  useEffect(() => {
    if (editingRecord) {
      reset({
        name: editingRecord.name,
        yearsOfService: editingRecord.yearsOfService,
        profession: editingRecord.profession,
        otherProfession: editingRecord.otherProfession || "",
        basicPay: editingRecord.basicPay,
        applyIncrement: editingRecord.applyIncrement,
        daPercentage: editingRecord.daPercentage,
        hraPercentage: editingRecord.hraPercentage,
      });
    } else {
      reset(DEFAULT_VALUES);
    }
  }, [editingRecord, reset]);

  const watched = watch();
  const profession = watch("profession");

  // Live salary preview, recalculated as the user types.
  const preview = useMemo(() => {
    const basicPay = Number(watched.basicPay) || 0;
    const yearsOfService = Number(watched.yearsOfService) || 0;
    const daPercentage = Number(watched.daPercentage) || 0;
    const hraPercentage = Number(watched.hraPercentage) || 0;
    if (basicPay <= 0) return null;
    return calculateSalary({
      basicPay,
      yearsOfService,
      applyIncrement: watched.applyIncrement,
      daPercentage,
      hraPercentage,
    });
  }, [watched.basicPay, watched.yearsOfService, watched.applyIncrement, watched.daPercentage, watched.hraPercentage]);

  const submitHandler = (values: EmployeeFormSchema) => {
    onSubmit(values as EmployeeFormValues);
    reset(DEFAULT_VALUES);
  };

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between gap-2 sm:flex">
        <div>
          <CardTitle className="flex items-center gap-2 text-base font-semibold text-foreground">
            <UserPlus className="h-4 w-4 text-primary" />
            {editingRecord ? "Edit Employee Salary" : "Add Employee Salary"}
          </CardTitle>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Fill in employee details to calculate and save salary.
          </p>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(submitHandler)} className="space-y-5" noValidate>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Name */}
            <div className="space-y-1.5">
              <Label htmlFor="name">Employee Name *</Label>
              <Input id="name" placeholder="e.g. Anita Sharma" {...register("name")} aria-invalid={!!errors.name} />
              {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
            </div>

            {/* Years of service */}
            <div className="space-y-1.5">
              <Label htmlFor="yearsOfService">Years of Service *</Label>
              <Input
                id="yearsOfService"
                type="number"
                min={0}
                max={60}
                step="0.5"
                placeholder="e.g. 12"
                {...register("yearsOfService", { valueAsNumber: true })}
                aria-invalid={!!errors.yearsOfService}
              />
              {errors.yearsOfService && <p className="text-xs text-destructive">{errors.yearsOfService.message}</p>}
            </div>

            {/* Profession */}
            <div className="space-y-1.5">
              <Label htmlFor="profession">Profession / Designation *</Label>
              <Controller
                control={control}
                name="profession"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger id="profession">
                      <SelectValue placeholder="Select profession" />
                    </SelectTrigger>
                    <SelectContent>
                      {PROFESSIONS.map((p) => (
                        <SelectItem key={p} value={p}>
                          {p}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.profession && <p className="text-xs text-destructive">{errors.profession.message}</p>}
            </div>

            {/* Other profession */}
            <div className="space-y-1.5">
              <Label htmlFor="otherProfession">
                Other Profession {profession === "Other" ? "*" : "(optional)"}
              </Label>
              <Input
                id="otherProfession"
                placeholder="Specify if not listed above"
                {...register("otherProfession")}
                aria-invalid={!!errors.otherProfession}
              />
              {errors.otherProfession && <p className="text-xs text-destructive">{errors.otherProfession.message}</p>}
            </div>

            {/* Basic pay */}
            <div className="space-y-1.5">
              <Label htmlFor="basicPay">Basic Pay (₹) *</Label>
              <Input
                id="basicPay"
                type="number"
                min={0}
                step="0.01"
                placeholder="e.g. 35000"
                {...register("basicPay", { valueAsNumber: true })}
                aria-invalid={!!errors.basicPay}
              />
              {errors.basicPay && <p className="text-xs text-destructive">{errors.basicPay.message}</p>}
            </div>

            {/* Increment toggle */}
            <div className="flex items-center justify-between rounded-md border border-border px-3 py-2">
              <div>
                <Label htmlFor="applyIncrement">Apply Annual 3% Increment?</Label>
                <p className="text-xs text-muted-foreground">Adds a one-time 3% bump to basic pay</p>
              </div>
              <Controller
                control={control}
                name="applyIncrement"
                render={({ field }) => (
                  <Switch id="applyIncrement" checked={field.value} onCheckedChange={field.onChange} />
                )}
              />
            </div>

            {/* DA percentage */}
            <div className="space-y-1.5">
              <Label htmlFor="daPercentage">DA Percentage (%) *</Label>
              <Input
                id="daPercentage"
                type="number"
                min={0}
                step="0.01"
                placeholder="e.g. 12"
                {...register("daPercentage", { valueAsNumber: true })}
                aria-invalid={!!errors.daPercentage}
              />
              {errors.daPercentage && <p className="text-xs text-destructive">{errors.daPercentage.message}</p>}
            </div>

            {/* HRA percentage */}
            <div className="space-y-1.5">
              <Label htmlFor="hraPercentage">HRA Percentage (%) *</Label>
              <Input
                id="hraPercentage"
                type="number"
                min={0}
                step="0.01"
                placeholder="e.g. 8"
                {...register("hraPercentage", { valueAsNumber: true })}
                aria-invalid={!!errors.hraPercentage}
              />
              {errors.hraPercentage && <p className="text-xs text-destructive">{errors.hraPercentage.message}</p>}
            </div>
          </div>

          {/* Live preview */}
          {preview && (
            <div className="rounded-lg border border-dashed border-primary/40 bg-primary/5 p-4">
              <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
                <Calculator className="h-4 w-4" />
                Salary Preview
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                <div>
                  <p className="text-xs text-muted-foreground">Final Basic</p>
                  <p className="font-semibold">{formatCurrency(preview.finalBasicPay)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">DA Amount</p>
                  <p className="font-semibold">{formatCurrency(preview.daAmount)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">HRA Amount</p>
                  <p className="font-semibold">{formatCurrency(preview.hraAmount)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Gross Salary</p>
                  <p className="font-semibold text-success">{formatCurrency(preview.grossSalary)}</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            {editingRecord && (
              <Button type="button" variant="outline" onClick={onCancelEdit}>
                Cancel
              </Button>
            )}
            <Button type="submit" className="gap-2">
              <Save className="h-4 w-4" />
              {editingRecord ? "Update Employee" : "Add Employee"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
