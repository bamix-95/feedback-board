import type { Post } from "../../@types";
import PostCard from "./PostCard";
import EmptyState from "../ui/EmptyState";
import { MessageSquare } from "lucide-react";

interface PostListProps {
  posts: Post[];
  onDelete?: (postId: string) => void;
  onSelect?: (post: Post) => void;
}

const PostList = ({ posts, onDelete, onSelect }: PostListProps) => {
  if (posts.length === 0)
    return (
      <EmptyState
        icon={MessageSquare}
        title="No posts yet"
        description="Be the first to submit a bug report or feature request."
      />
    );

  return (
    <div className="flex flex-col gap-3">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onDelete={onDelete}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
};

export default PostList;
