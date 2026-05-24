import { useUpdatePostStatus } from "../../hooks/usePost";
import type { Post } from "../../@types";

interface UpdatePostStatusProps {
  post: Post;
  boardId: string;
}

const statusOptions: { value: Post["status"]; label: string }[] = [
  { value: "open", label: "Open" },
  { value: "in_progress", label: "In Progress" },
  { value: "shipped", label: "Shipped" },
  { value: "closed", label: "Closed" },
];

const UpdatePostStatus = ({ post, boardId }: UpdatePostStatusProps) => {
  const { updateStatus, isLoading } = useUpdatePostStatus();

  const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const status = e.target.value as Post["status"];
    if (status === post.status) return;
    await updateStatus(boardId, post.id, { status });
  };

  return (
    <select
      value={post.status}
      onChange={handleChange}
      disabled={isLoading}
      className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-border bg-surface-raised text-foreground 
      outline-none focus:border-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
    >
      {statusOptions.map(({ value, label }) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
};

export default UpdatePostStatus;
