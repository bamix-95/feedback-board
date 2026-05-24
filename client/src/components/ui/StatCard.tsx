interface StatCardProps {
  value: string;
  label: string;
}

const StatCard = ({ value, label }: StatCardProps) => (
  <div className="flex flex-col items-center gap-1 p-6 bg-surface border border-border rounded-xl">
    <span className="text-3xl font-black text-foreground">{value}</span>
    <span className="text-sm text-muted">{label}</span>
  </div>
);

export default StatCard;
