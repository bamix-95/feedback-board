import type { Post } from "../../@types";
import { Bug, Lightbulb } from "lucide-react";

interface PostTypeBadgeProps {
  type: Post["type"];
}

const typeConfig: Record<
  Post["type"],
  { label: string; className: string; icon: React.ReactNode }
> = {
  bug: {
    label: "Bug",
    className: "bg-error/10 text-error border-error/20",
    icon: <Bug size={11} />,
  },
  feature: {
    label: "Feature",
    className: "bg-secondary/10 text-secondary border-secondary/20",
    icon: <Lightbulb size={11} />,
  },
};

const PostTypeBadge = ({ type }: PostTypeBadgeProps) => {
  const { label, className, icon } = typeConfig[type];

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${className}`}
    >
      {icon}
      {label}
    </span>
  );
};

export default PostTypeBadge;
