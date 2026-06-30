import { useState } from "react";
import { FileSpreadsheet, FileText, ClipboardCopy, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import type { SalaryRecord } from "@/types/salary";
import { exportToCSV, exportToExcel, copyTableToClipboard } from "@/utils/exportUtils";
import { useToast } from "@/hooks/useToast";

interface ExportToolbarProps {
  records: SalaryRecord[];
  onClearAll: () => void;
}

export function ExportToolbar({ records, onClearAll }: ExportToolbarProps) {
  const { showToast } = useToast();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleExportCSV = () => {
    if (records.length === 0) {
      showToast({ title: "Nothing to export", description: "Add salary records first.", variant: "destructive" });
      return;
    }
    exportToCSV(records);
    showToast({ title: "Exported as CSV", description: `${records.length} records exported.`, variant: "success" });
  };

  const handleExportExcel = () => {
    if (records.length === 0) {
      showToast({ title: "Nothing to export", description: "Add salary records first.", variant: "destructive" });
      return;
    }
    exportToExcel(records);
    showToast({ title: "Exported as Excel", description: `${records.length} records exported.`, variant: "success" });
  };

  const handleCopy = async () => {
    if (records.length === 0) {
      showToast({ title: "Nothing to copy", description: "Add salary records first.", variant: "destructive" });
      return;
    }
    try {
      await copyTableToClipboard(records);
      showToast({ title: "Copied to clipboard", description: "Table data copied successfully.", variant: "success" });
    } catch {
      showToast({ title: "Copy failed", description: "Could not access clipboard.", variant: "destructive" });
    }
  };

  const handleClearAll = () => {
    onClearAll();
    setConfirmOpen(false);
    showToast({ title: "All records cleared", variant: "success" });
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="outline" size="sm" className="gap-2" onClick={handleExportCSV}>
        <FileText className="h-4 w-4" />
        Export CSV
      </Button>
      <Button variant="outline" size="sm" className="gap-2" onClick={handleExportExcel}>
        <FileSpreadsheet className="h-4 w-4" />
        Export Excel
      </Button>
      <Button variant="outline" size="sm" className="gap-2" onClick={handleCopy}>
        <ClipboardCopy className="h-4 w-4" />
        Copy Table
      </Button>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <Button
          variant="outline"
          size="sm"
          className="gap-2 text-destructive hover:text-destructive"
          onClick={() => setConfirmOpen(true)}
        >
          <Trash2 className="h-4 w-4" />
          Clear All
        </Button>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Clear all salary records?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete all {records.length} salary record(s) from this browser. This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setConfirmOpen(false)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleClearAll}>Clear All</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
