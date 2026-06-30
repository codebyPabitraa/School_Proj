import type { ColumnDef } from "@tanstack/react-table";
import { Copy, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { SalaryRecord } from "@/types/salary";
import { formatCurrency, formatDate } from "@/utils/salaryCalculator";

interface ColumnActions {
  onEdit: (record: SalaryRecord) => void;
  onDelete: (record: SalaryRecord) => void;
  onDuplicate: (record: SalaryRecord) => void;
}

export function buildColumns({ onEdit, onDelete, onDuplicate }: ColumnActions): ColumnDef<SalaryRecord>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => <span className="font-medium">{row.original.name}</span>,
    },
    {
      accessorKey: "yearsOfService",
      header: "Service Years",
      cell: ({ row }) => row.original.yearsOfService,
    },
    {
      accessorKey: "profession",
      header: "Profession",
      cell: ({ row }) =>
        row.original.profession === "Other" ? row.original.otherProfession || "Other" : row.original.profession,
    },
    {
      accessorKey: "basicPay",
      header: "Basic Pay",
      cell: ({ row }) => formatCurrency(row.original.basicPay),
    },
    {
      accessorKey: "applyIncrement",
      header: "Increment Applied",
      cell: ({ row }) => (
        <Badge variant={row.original.applyIncrement ? "success" : "muted"}>
          {row.original.applyIncrement ? "Yes" : "No"}
        </Badge>
      ),
    },
    {
      accessorKey: "finalBasicPay",
      header: "Final Basic",
      cell: ({ row }) => formatCurrency(row.original.finalBasicPay),
    },
    {
      accessorKey: "daAmount",
      header: "DA Amount",
      cell: ({ row }) => formatCurrency(row.original.daAmount),
    },
    {
      accessorKey: "hraAmount",
      header: "HRA Amount",
      cell: ({ row }) => formatCurrency(row.original.hraAmount),
    },
    {
      accessorKey: "grossSalary",
      header: "Gross Salary",
      cell: ({ row }) => <span className="font-semibold text-success">{formatCurrency(row.original.grossSalary)}</span>,
    },
    {
      accessorKey: "createdDate",
      header: "Created Date",
      cell: ({ row }) => formatDate(row.original.createdDate),
    },
    {
      id: "actions",
      header: "Actions",
      enableSorting: false,
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            title="Edit"
            aria-label={`Edit ${row.original.name}`}
            onClick={() => onEdit(row.original)}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            title="Duplicate"
            aria-label={`Duplicate ${row.original.name}`}
            onClick={() => onDuplicate(row.original)}
          >
            <Copy className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            title="Delete"
            aria-label={`Delete ${row.original.name}`}
            onClick={() => onDelete(row.original)}
          >
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      ),
    },
  ];
}
