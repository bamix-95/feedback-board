import type { Comment } from "../../@types";
import CommentCard from "./CommentCard";
import EmptyState from "../ui/EmptyState";
import { MessageSquare } from "lucide-react";

interface CommentListProps {
  comments: Comment[];
  postId: string;
}

const CommentList = ({ comments, postId }: CommentListProps) => {
  if (comments.length === 0)
    return (
      <EmptyState
        icon={MessageSquare}
        title="No comments yet"
        description="Be the first to leave a comment."
      />
    );

  return (
    <div className="divide-y divide-border">
      {comments.map((comment) => (
        <CommentCard key={comment.id} comment={comment} postId={postId} />
      ))}
    </div>
  );
};

export default CommentList;
