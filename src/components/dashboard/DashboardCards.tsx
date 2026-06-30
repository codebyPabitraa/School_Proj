import { Users, Wallet, TrendingUp, Award } from "lucide-react";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import type { SalaryStats } from "@/types/salary";
import { formatCurrency } from "@/utils/salaryCalculator";

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  accent: string;
}

function StatCard({ title, value, icon, accent }: StatCardProps) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between gap-4 p-5">
        <div>
          <CardTitle>{title}</CardTitle>
          <p className="mt-1 text-2xl font-semibold tracking-tight">{value}</p>
        </div>
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${accent}`}>{icon}</div>
      </CardContent>
    </Card>
  );
}

export function DashboardCards({ stats }: { stats: SalaryStats }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total Employees"
        value={stats.totalEmployees.toString()}
        icon={<Users className="h-5 w-5 text-primary" />}
        accent="bg-primary/10"
      />
      <StatCard
        title="Total Salary Bill"
        value={formatCurrency(stats.totalSalaryBill)}
        icon={<Wallet className="h-5 w-5 text-success" />}
        accent="bg-success/10"
      />
      <StatCard
        title="Average Salary"
        value={formatCurrency(stats.averageSalary)}
        icon={<TrendingUp className="h-5 w-5 text-primary" />}
        accent="bg-primary/10"
      />
      <StatCard
        title="Highest Salary"
        value={formatCurrency(stats.highestSalary)}
        icon={<Award className="h-5 w-5 text-amber-500" />}
        accent="bg-amber-500/10"
      />
    </div>
  );
}
