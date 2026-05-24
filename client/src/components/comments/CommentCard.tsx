import type { Comment } from "../../@types";
import { Trash2 } from "lucide-react";
import useAuthStore from "../../stores/auth.store";
import { useDeleteComment } from "../../hooks/useComment";

interface CommentCardProps {
  comment: Comment;
  postId: string;
}

const CommentCard = ({ comment, postId }: CommentCardProps) => {
  const user = useAuthStore((state) => state.user);
  const isAdmin = user?.role === "admin";
  const isOwner = user?.id === comment.authorId;
  const { remove, isLoading } = useDeleteComment();

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  return (
    <div className="flex items-start gap-3 py-4 border-b border-border last:border-0">
      {/* Avatar */}
      <div className="w-8 h-8 rounded-full bg-surface-raised flex items-center justify-center text-xs font-black text-primary shrink-0">
        {comment.authorName.charAt(0).toUpperCase()}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-foreground">
              {comment.authorName}
            </span>
            <span className="text-xs text-muted">
              {formatDate(comment.createdAt)}
            </span>
          </div>
          {(isAdmin || isOwner) && (
            <button
              onClick={() => remove(postId, comment.id)}
              disabled={isLoading}
              className="text-muted hover:text-error transition-colors outline-none disabled:opacity-50 shrink-0"
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>
        <p className="text-sm text-muted leading-relaxed">{comment.content}</p>
      </div>
    </div>
  );
};

export default CommentCard;
