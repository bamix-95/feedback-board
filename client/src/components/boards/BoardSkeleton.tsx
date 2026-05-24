import Skeleton from "../ui/Skeleton";

const BoardCardSkeleton = () => (
  <div className="flex flex-col gap-3 p-5 bg-surface border border-border rounded-xl">
    <div className="flex items-center justify-between">
      <Skeleton className="w-9 h-9 rounded-lg" />
      <Skeleton className="w-4 h-4 rounded" />
    </div>
    <div className="space-y-2">
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-4/5" />
    </div>
  </div>
);

export default BoardCardSkeleton;
