import Papa from "papaparse";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import type { SalaryRecord } from "@/types/salary";
import { formatDate } from "@/utils/salaryCalculator";

/** Flattens a salary record into a plain row object suitable for CSV/Excel export. */
function toExportRow(r: SalaryRecord) {
  return {
    Name: r.name,
    "Years of Service": r.yearsOfService,
    Profession: r.profession === "Other" ? r.otherProfession || "Other" : r.profession,
    "Original Basic Pay": r.basicPay,
    "Annual Increment Applied": r.applyIncrement ? "Yes" : "No",
    "Final Basic Pay": r.finalBasicPay,
    "DA Percentage": r.daPercentage,
    "DA Amount": r.daAmount,
    "HRA Percentage": r.hraPercentage,
    "HRA Amount": r.hraAmount,
    "Gross Salary": r.grossSalary,
    "Created Date": formatDate(r.createdDate),
  };
}

export function exportToCSV(records: SalaryRecord[], filename = "salary-records.csv") {
  const rows = records.map(toExportRow);
  const csv = Papa.unparse(rows);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  saveAs(blob, filename);
}

export function exportToExcel(records: SalaryRecord[], filename = "salary-records.xlsx") {
  const rows = records.map(toExportRow);
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Salary Records");
  const buffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
  const blob = new Blob([buffer], { type: "application/octet-stream" });
  saveAs(blob, filename);
}

export async function copyTableToClipboard(records: SalaryRecord[]): Promise<void> {
  const rows = records.map(toExportRow);
  if (rows.length === 0) {
    await navigator.clipboard.writeText("");
    return;
  }
  const headers = Object.keys(rows[0]);
  const lines = [
    headers.join("\t"),
    ...rows.map((row) => headers.map((h) => String((row as Record<string, unknown>)[h])).join("\t")),
  ];
  await navigator.clipboard.writeText(lines.join("\n"));
}
