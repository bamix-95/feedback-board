import { useState } from "react";
import type { Post } from "../../@types";
import PostStatusBadge from "./PostStatusBadge";
import PostTypeBadge from "./PostTypeBadge";
import VoteButton from "../votes/VoteButton";
import ConfirmDialog from "../ui/ConfirmDialog";
import { Trash2 } from "lucide-react";
import useAuthStore from "../../stores/auth.store";

interface PostCardProps {
  post: Post;
  onDelete?: (postId: string) => void;
  onSelect?: (post: Post) => void;
}

const PostCard = ({ post, onDelete, onSelect }: PostCardProps) => {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const isAdmin = user?.role === "admin";

  return (
    <>
      <div className="flex gap-4 p-5 bg-surface border border-border rounded-xl hover:border-primary/50 transition-colors">
        <VoteButton postId={post.id} />

        <div
          className="flex-1 min-w-0 space-y-2 cursor-pointer"
          onClick={() => onSelect?.(post)}
        >
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-foreground text-sm leading-snug">
              {post.title}
            </h3>
            {isAdmin && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsDeleteDialogOpen(true);
                }}
                className="text-muted hover:text-error transition-colors outline-none shrink-0"
              >
                <Trash2 size={15} />
              </button>
            )}
          </div>
          <p className="text-sm text-muted line-clamp-2">{post.description}</p>
          <div className="flex items-center gap-2 flex-wrap">
            <PostTypeBadge type={post.type} />
            <PostStatusBadge status={post.status} />
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        title="Delete Post"
        description="This will permanently delete the post along with all its votes and comments. This cannot be undone."
        onConfirm={() => {
          onDelete?.(post.id);
          setIsDeleteDialogOpen(false);
        }}
        onCancel={() => setIsDeleteDialogOpen(false)}
      />
    </>
  );
};

export default PostCard;
