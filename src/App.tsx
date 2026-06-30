import { ToastProvider } from "@/hooks/useToast";
import { Toaster } from "@/components/ui/toaster";
import { DashboardPage } from "@/pages/DashboardPage";

function App() {
  return (
    <ToastProvider>
      <DashboardPage />
      <Toaster />
    </ToastProvider>
  );
}

export default App;
