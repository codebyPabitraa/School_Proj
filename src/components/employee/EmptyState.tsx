import { ClipboardList } from "lucide-react";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
        <ClipboardList className="h-8 w-8 text-muted-foreground" />
      </div>
      <div>
        <p className="font-medium">No salary records yet</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Add your first employee using the form above to get started.
        </p>
      </div>
    </div>
  );
}
