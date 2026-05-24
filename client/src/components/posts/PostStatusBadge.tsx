import type { Post } from "../../@types";

interface PostStatusBadgeProps {
  status: Post["status"];
}

const statusConfig: Record<
  Post["status"],
  { label: string; className: string }
> = {
  open: {
    label: "Open",
    className: "bg-info/10 text-info border-info/20",
  },

  in_progress: {
    label: "In Progress",
    className: "bg-warning/10 text-warning border-warning/20",
  },

  shipped: {
    label: "Shipped",
    className: "bg-success/10 text-success border-success/20",
  },

  closed: {
    label: "Closed",
    className: "bg-surface-raised text-muted border-border",
  },
};

const PostStatusBadge = ({ status }: PostStatusBadgeProps) => {
  const { label, className } = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${className}`}
    >
      {label}
    </span>
  );
};

export default PostStatusBadge;
