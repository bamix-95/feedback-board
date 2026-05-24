import { Link } from "react-router-dom";
import { ArrowRight, LayoutDashboard, MessageSquare } from "lucide-react";
import type { Board } from "../../@types";

interface BoardCardProps {
  board: Board;
}

const BoardCard = ({ board }: BoardCardProps) => (
  <Link
    to={`/boards/${board.id}`}
    className="flex flex-col gap-3 p-5 bg-surface border border-border rounded-xl hover:border-primary transition-colors group"
  >
    <div className="flex items-center justify-between">
      <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-surface-raised text-primary">
        <LayoutDashboard size={18} />
      </div>
      <ArrowRight
        size={16}
        className="text-muted group-hover:text-primary transition-colors"
      />
    </div>
    <div className="space-y-1">
      <h3 className="font-bold text-foreground">{board.name}</h3>
      <p className="text-sm text-muted line-clamp-2">{board.description}</p>
    </div>
    <div className="flex items-center gap-1.5 text-xs text-muted font-medium">
      <MessageSquare size={13} />
      {board.postCount} {board.postCount === 1 ? "post" : "posts"}
    </div>
  </Link>
);

export default BoardCard;
