import type { Post } from "../../@types";

interface PostFiltersProps {
  typeFilter: Post["type"] | "all";
  statusFilter: Post["status"] | "all";
  sortBy: "latest" | "votes";
  onTypeChange: (type: Post["type"] | "all") => void;
  onStatusChange: (status: Post["status"] | "all") => void;
  onSortChange: (sort: "latest" | "votes") => void;
}

const PostFilters = ({
  typeFilter,
  statusFilter,
  sortBy,
  onTypeChange,
  onStatusChange,
  onSortChange,
}: PostFiltersProps) => {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Type Filter */}
      <select
        value={typeFilter}
        onChange={(e) => onTypeChange(e.target.value as Post["type"] | "all")}
        className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-border bg-surface text-foreground outline-none 
        focus:border-primary transition-colors cursor-pointer"
      >
        <option value="all">All Types</option>
        <option value="bug">Bug</option>
        <option value="feature">Feature</option>
      </select>

      <select
        value={statusFilter}
        onChange={(e) =>
          onStatusChange(e.target.value as Post["status"] | "all")
        }
        className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-border bg-surface text-foreground outline-none 
        focus:border-primary transition-colors cursor-pointer"
      >
        <option value="all">All Statuses</option>
        <option value="open">Open</option>
        <option value="in_progress">In Progress</option>
        <option value="shipped">Shipped</option>
        <option value="closed">Closed</option>
      </select>

      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value as "latest" | "votes")}
        className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-border bg-surface text-foreground outline-none 
        focus:border-primary transition-colors cursor-pointer"
      >
        <option value="latest">Latest</option>
        <option value="votes">Most Voted</option>
      </select>
    </div>
  );
};

export default PostFilters;
