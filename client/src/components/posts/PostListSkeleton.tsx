import PostCardSkeleton from "./PostCardSkeleton";

const PostListSkeleton = () => (
  <div className="flex flex-col gap-3">
    {Array.from({ length: 4 }).map((_, i) => (
      <PostCardSkeleton key={i} />
    ))}
  </div>
);

export default PostListSkeleton;
