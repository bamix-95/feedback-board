import { LayoutDashboard } from "lucide-react";
import BoardCard from "./BoardCard";
import EmptyState from "../ui/EmptyState";
import type { Board } from "../../@types";

interface BoardListProps {
  boards: Board[];
}

const BoardList = ({ boards }: BoardListProps) => {
  if (boards.length === 0)
    return (
      <EmptyState
        icon={LayoutDashboard}
        title="No boards yet"
        description="No feedback boards have been created yet. Check back later."
      />
    );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {boards.map((board) => (
        <BoardCard key={board.id} board={board} />
      ))}
    </div>
  );
};

export default BoardList;
