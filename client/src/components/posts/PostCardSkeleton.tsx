import Skeleton from "../ui/Skeleton";

const PostCardSkeleton = () => (
  <div className="flex gap-4 p-5 bg-surface border border-border rounded-xl">
    <div className="flex flex-col items-center gap-1 shrink-0">
      <Skeleton className="w-5 h-5 rounded" />
      <Skeleton className="w-4 h-3 rounded" />
    </div>
    <div className="flex-1 space-y-2">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-5/6" />
      <div className="flex gap-2">
        <Skeleton className="h-5 w-14 rounded-full" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
    </div>
  </div>
);

export default PostCardSkeleton;
