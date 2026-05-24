import { useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGetBoardById, useDeleteBoard } from "../hooks/useBoard";
import { useGetPostsByBoard, useDeletePost } from "../hooks/usePost";
import useBoardStore from "../stores/board.store";
import usePostStore from "../stores/post.store";
import useAuthStore from "../stores/auth.store";
import useVoteStore from "../stores/vote.store";
import PostList from "../components/posts/PostList";
import PostListSkeleton from "../components/posts/PostListSkeleton";
import PostFilters from "../components/posts/PostFilters";
import CreatePostForm from "../components/posts/CreatePostForm";
import UpdateBoardForm from "../components/boards/UpdateBoardForm";
import UpdatePostStatus from "../components/posts/UpdatePostStatus";
import PostTypeBadge from "../components/posts/PostTypeBadge";
import PostStatusBadge from "../components/posts/PostStatusBadge";
import Modal from "../components/ui/Modal";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import Button from "../components/ui/Button";
import Spinner from "../components/ui/Spinner";
import { LayoutDashboard, Plus, Pencil, Trash2, ArrowLeft } from "lucide-react";
import type { Post } from "../@types";
import CommentsSection from "../components/comments/CommentSection";
import usePageTitle from "../hooks/usePageTitle";

const BoardDetailPage = () => {
  const board = useBoardStore((state) => state.selectedBoard);
  usePageTitle(board?.name ?? "Board");
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const [typeFilter, setTypeFilter] = useState<Post["type"] | "all">("all");
  const [statusFilter, setStatusFilter] = useState<Post["status"] | "all">(
    "all",
  );
  const [sortBy, setSortBy] = useState<"latest" | "votes">("latest");

  const { isLoading: boardLoading } = useGetBoardById(id!);
  const { isLoading: postsLoading } = useGetPostsByBoard(id!);
  const { remove: removeBoard, isLoading: deletingBoard } = useDeleteBoard();

  const posts = usePostStore((state) => state.posts);
  const votes = useVoteStore((state) => state.votes);
  const user = useAuthStore((state) => state.user);
  const isAdmin = user?.role === "admin";
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const { remove: removePost } = useDeletePost();

  const filteredAndSortedPosts = useMemo(() => {
    let result = [...posts];

    if (typeFilter !== "all") {
      result = result.filter((p) => p.type === typeFilter);
    }

    if (statusFilter !== "all") {
      result = result.filter((p) => p.status === statusFilter);
    }

    if (sortBy === "votes") {
      result.sort((a, b) => {
        const aVotes = votes[a.id]?.count ?? 0;
        const bVotes = votes[b.id]?.count ?? 0;
        return bVotes - aVotes;
      });
    } else {
      result.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    }

    return result;
  }, [posts, typeFilter, statusFilter, sortBy, votes]);

  const handleDeletePost = async (postId: string) => {
    await removePost(id!, postId);
    if (selectedPost?.id === postId) setSelectedPost(null);
  };

  const handleDeleteBoard = async () => {
    await removeBoard(id!, () => navigate("/boards"));
  };

  const currentSelectedPost = selectedPost
    ? (posts.find((p) => p.id === selectedPost.id) ?? selectedPost)
    : null;

  if (boardLoading) return <Spinner />;
  if (!board) return null;

  return (
    <main className="max-w-4xl mx-auto px-4 py-10 w-full">
      {/* Board Header */}
      <div className="flex items-start justify-between gap-4 mb-8">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-surface-raised text-primary shrink-0">
            <LayoutDashboard size={20} />
          </div>
          <div className="space-y-1">
            <h1 className="text-2xl font-black text-foreground">
              {board.name}
            </h1>
            <p className="text-sm text-muted">{board.description}</p>
          </div>
        </div>

        {isAdmin && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-muted hover:text-foreground border border-border hover:border-foreground rounded-lg transition-colors outline-none"
            >
              <Pencil size={14} />
              <span className="hidden sm:inline">Edit</span>
            </button>
            <button
              onClick={() => setIsDeleteDialogOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-error border border-error/30 hover:bg-error hover:text-error-foreground rounded-lg transition-colors outline-none"
            >
              <Trash2 size={14} />
              <span className="hidden sm:inline">Delete</span>
            </button>
          </div>
        )}
      </div>

      <div className="border-t border-border mb-8" />

      {currentSelectedPost ? (
        <div className="space-y-8">
          <button
            onClick={() => setSelectedPost(null)}
            className="flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors outline-none"
          >
            <ArrowLeft size={16} />
            Back to posts
          </button>

          <div className="p-5 bg-surface border border-border rounded-xl space-y-4">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <h2 className="text-lg font-black text-foreground">
                {currentSelectedPost.title}
              </h2>
              {isAdmin && (
                <UpdatePostStatus post={currentSelectedPost} boardId={id!} />
              )}
            </div>
            <p className="text-sm text-muted leading-relaxed">
              {currentSelectedPost.description}
            </p>
            <div className="flex items-center gap-2 flex-wrap">
              <PostTypeBadge type={currentSelectedPost.type} />
              <PostStatusBadge status={currentSelectedPost.status} />
            </div>
          </div>

          <CommentsSection postId={currentSelectedPost.id} />
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
            <h2 className="text-lg font-black text-foreground">
              Posts{" "}
              <span className="text-muted font-normal text-sm">
                ({filteredAndSortedPosts.length})
              </span>
            </h2>
            {isAuthenticated && (
              <Button
                label="New Post"
                icon={Plus}
                onClick={() => setIsPostModalOpen(true)}
              />
            )}
          </div>

          <div className="mb-6">
            <PostFilters
              typeFilter={typeFilter}
              statusFilter={statusFilter}
              sortBy={sortBy}
              onTypeChange={setTypeFilter}
              onStatusChange={setStatusFilter}
              onSortChange={setSortBy}
            />
          </div>

          {postsLoading ? (
            <PostListSkeleton />
          ) : (
            <PostList
              posts={filteredAndSortedPosts}
              onDelete={handleDeletePost}
              onSelect={setSelectedPost}
            />
          )}
        </>
      )}

      <Modal
        title="Submit a Post"
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
      >
        <CreatePostForm
          boardId={id!}
          onSuccess={() => setIsPostModalOpen(false)}
        />
      </Modal>

      <Modal
        title="Edit Board"
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
      >
        <UpdateBoardForm
          board={board}
          onSuccess={() => setIsEditModalOpen(false)}
        />
      </Modal>

      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        title="Delete Board"
        description="This will permanently delete the board and all its posts, votes and comments. This cannot be undone."
        isLoading={deletingBoard}
        onConfirm={handleDeleteBoard}
        onCancel={() => setIsDeleteDialogOpen(false)}
      />
    </main>
  );
};

export default BoardDetailPage;
