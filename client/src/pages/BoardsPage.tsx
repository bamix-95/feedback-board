import useBoardStore from "../stores/board.store";
import useAuthStore from "../stores/auth.store";
import BoardList from "../components/boards/BoardList";
import BoardListSkeleton from "../components/boards/BoardListSkeleton";
import Modal from "../components/ui/Modal";
import Button from "../components/ui/Button";
import CreateBoardForm from "../components/boards/CreateBoardForm";
import { useState } from "react";
import { Plus } from "lucide-react";
import { useGetBoards } from "../hooks/useBoard";
import usePageTitle from "../hooks/usePageTitle";

const BoardsPage = () => {
  usePageTitle("Boards");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { isLoading } = useGetBoards();
  const boards = useBoardStore((state) => state.boards);
  const user = useAuthStore((state) => state.user);
  const isAdmin = user?.role === "admin";

  return (
    <main className="max-w-6xl mx-auto px-4 py-10 w-full">
      <div className="flex items-center justify-between gap-4 mb-8">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-black text-foreground">
            Public Boards
          </h1>
          <p className="text-muted text-sm">
            Browse and vote on feedback from the community.
          </p>
        </div>
        {isAdmin && (
          <Button
            label="New Board"
            icon={Plus}
            onClick={() => setIsModalOpen(true)}
          />
        )}
      </div>

      {isLoading ? <BoardListSkeleton /> : <BoardList boards={boards} />}

      <Modal
        title="Create a Board"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      >
        <CreateBoardForm onSuccess={() => setIsModalOpen(false)} />
      </Modal>
    </main>
  );
};

export default BoardsPage;
