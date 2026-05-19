import { Card } from "@/components/ui/Card";

interface StatCardProps {
  icon: string;
  label: string;
  value: string;
  accent?: string;
}

export function StatCard({ icon, label, value, accent = "text-sky-600" }: StatCardProps) {
  return (
    <Card className="flex flex-col gap-1">
      <span className="text-2xl">{icon}</span>
      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</span>
      <span className={`text-lg font-bold ${accent} dark:text-sky-300`}>{value}</span>
    </Card>
  );
}
