interface BadgeProps {
  label: string;
}

const Badge = ({ label }: BadgeProps) => (
  <span
    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-surface-raised
   text-muted border border-border"
  >
    {label}
  </span>
);

export default Badge;
