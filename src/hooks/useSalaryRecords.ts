import { useCallback, useEffect, useMemo, useState } from "react";
import type { EmployeeFormValues, SalaryRecord, SalaryStats } from "@/types/salary";
import { calculateSalary } from "@/utils/salaryCalculator";
import { salaryStorageService } from "@/services/storageService";

/**
 * Central data hook for the salary register. Owns the in-memory list of
 * salary records, keeps it synced with localStorage, and exposes CRUD
 * operations plus derived dashboard statistics.
 */
export function useSalaryRecords() {
  const [records, setRecords] = useState<SalaryRecord[]>(() => salaryStorageService.load());

  // Persist to localStorage whenever the records change.
  useEffect(() => {
    salaryStorageService.save(records);
  }, [records]);

  const addRecord = useCallback((values: EmployeeFormValues) => {
    const calc = calculateSalary({
      basicPay: values.basicPay,
      yearsOfService: values.yearsOfService,
      applyIncrement: values.applyIncrement,
      daPercentage: values.daPercentage,
      hraPercentage: values.hraPercentage,
    });

    const newRecord: SalaryRecord = {
      id: crypto.randomUUID(),
      name: values.name.trim(),
      yearsOfService: values.yearsOfService,
      profession: values.profession,
      otherProfession: values.otherProfession?.trim() || undefined,
      basicPay: values.basicPay,
      applyIncrement: values.applyIncrement,
      finalBasicPay: calc.finalBasicPay,
      daPercentage: values.daPercentage,
      daAmount: calc.daAmount,
      hraPercentage: values.hraPercentage,
      hraAmount: calc.hraAmount,
      grossSalary: calc.grossSalary,
      createdDate: new Date().toISOString(),
    };

    setRecords((prev) => [newRecord, ...prev]);
    return newRecord;
  }, []);

  const updateRecord = useCallback((id: string, values: EmployeeFormValues) => {
    setRecords((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const calc = calculateSalary({
          basicPay: values.basicPay,
          yearsOfService: values.yearsOfService,
          applyIncrement: values.applyIncrement,
          daPercentage: values.daPercentage,
          hraPercentage: values.hraPercentage,
        });
        return {
          ...r,
          name: values.name.trim(),
          yearsOfService: values.yearsOfService,
          profession: values.profession,
          otherProfession: values.otherProfession?.trim() || undefined,
          basicPay: values.basicPay,
          applyIncrement: values.applyIncrement,
          finalBasicPay: calc.finalBasicPay,
          daPercentage: values.daPercentage,
          daAmount: calc.daAmount,
          hraPercentage: values.hraPercentage,
          hraAmount: calc.hraAmount,
          grossSalary: calc.grossSalary,
          updatedDate: new Date().toISOString(),
        };
      })
    );
  }, []);

  const deleteRecord = useCallback((id: string) => {
    setRecords((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const duplicateRecord = useCallback((id: string) => {
    setRecords((prev) => {
      const target = prev.find((r) => r.id === id);
      if (!target) return prev;
      const copy: SalaryRecord = {
        ...target,
        id: crypto.randomUUID(),
        name: `${target.name} (Copy)`,
        createdDate: new Date().toISOString(),
        updatedDate: undefined,
      };
      return [copy, ...prev];
    });
  }, []);

  const clearAll = useCallback(() => {
    setRecords([]);
  }, []);

  const stats: SalaryStats = useMemo(() => {
    const totalEmployees = records.length;
    const totalSalaryBill = records.reduce((sum, r) => sum + r.grossSalary, 0);
    const averageSalary = totalEmployees > 0 ? totalSalaryBill / totalEmployees : 0;
    const highestSalary = records.reduce((max, r) => Math.max(max, r.grossSalary), 0);
    return { totalEmployees, totalSalaryBill, averageSalary, highestSalary };
  }, [records]);

  return { records, addRecord, updateRecord, deleteRecord, duplicateRecord, clearAll, stats };
}
