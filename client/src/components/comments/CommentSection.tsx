import { Link } from "react-router-dom";
import { useGetComments } from "../../hooks/useComment";
import useCommentStore from "../../stores/comment.store";
import useAuthStore from "../../stores/auth.store";

import CommentList from "./CommentList";
import CreateCommentForm from "./CreateCommentForm";
import Spinner from "../ui/Spinner";

interface CommentsSectionProps {
  postId: string;
}

const CommentsSection = ({ postId }: CommentsSectionProps) => {
  const { isLoading } = useGetComments(postId);

  const comments = useCommentStore((state) => state.comments);

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <div className="space-y-6">
      <h3 className="font-black text-foreground">
        Comments{" "}
        <span className="text-muted font-normal text-sm">
          ({comments.length})
        </span>
      </h3>

      {isLoading ? (
        <Spinner />
      ) : (
        <CommentList comments={comments} postId={postId} />
      )}

      {isAuthenticated ? (
        <CreateCommentForm postId={postId} />
      ) : (
        <p className="text-sm text-muted text-center py-4">
          Please{" "}
          <Link
            to="/login"
            className="text-primary hover:underline underline-offset-2"
          >
            sign in
          </Link>{" "}
          to leave a comment.
        </p>
      )}
    </div>
  );
};

export default CommentsSection;
