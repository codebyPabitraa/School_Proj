import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { EmployeeForm } from "@/components/employee/EmployeeForm";
import { SalaryTable } from "@/components/employee/SalaryTable";
import { ExportToolbar } from "@/components/employee/ExportToolbar";
import { DeleteConfirmDialog } from "@/components/employee/DeleteConfirmDialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSalaryRecords } from "@/hooks/useSalaryRecords";
import { useToast } from "@/hooks/useToast";
import type { EmployeeFormValues, SalaryRecord } from "@/types/salary";

export function DashboardPage() {
  const { records, addRecord, updateRecord, deleteRecord, duplicateRecord, clearAll } = useSalaryRecords();
  const { showToast } = useToast();

  const [editingRecord, setEditingRecord] = useState<SalaryRecord | null>(null);
  const [recordPendingDelete, setRecordPendingDelete] = useState<SalaryRecord | null>(null);

  const handleSubmit = (values: EmployeeFormValues) => {
    if (editingRecord) {
      updateRecord(editingRecord.id, values);
      showToast({ title: "Employee updated", description: `${values.name}'s salary record was updated.`, variant: "success" });
      setEditingRecord(null);
    } else {
      addRecord(values);
      showToast({ title: "Employee added", description: `${values.name} was added to the salary register.`, variant: "success" });
    }
  };

  const handleEdit = (record: SalaryRecord) => {
    setEditingRecord(record);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDuplicate = (record: SalaryRecord) => {
    duplicateRecord(record.id);
    showToast({ title: "Record duplicated", description: `A copy of ${record.name}'s record was created.`, variant: "success" });
  };

  const handleConfirmDelete = () => {
    if (!recordPendingDelete) return;
    deleteRecord(recordPendingDelete.id);
    showToast({ title: "Employee deleted", description: `${recordPendingDelete.name}'s record was removed.`, variant: "success" });
    setRecordPendingDelete(null);
  };

  return (
    <div className="min-h-screen bg-background pb-16">
      <Header />

      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6">
        <EmployeeForm
          onSubmit={handleSubmit}
          editingRecord={editingRecord}
          onCancelEdit={() => setEditingRecord(null)}
        />

        <Card>
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-base font-semibold text-foreground">Salary Register</CardTitle>
            <ExportToolbar records={records} onClearAll={clearAll} />
          </CardHeader>
          <CardContent>
            <SalaryTable
              records={records}
              onEdit={handleEdit}
              onDelete={(record) => setRecordPendingDelete(record)}
              onDuplicate={handleDuplicate}
            />
          </CardContent>
        </Card>
      </main>

      <DeleteConfirmDialog
        record={recordPendingDelete}
        onOpenChange={(open) => !open && setRecordPendingDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}