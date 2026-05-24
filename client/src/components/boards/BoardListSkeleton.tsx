import BoardCardSkeleton from "./BoardSkeleton";

const BoardListSkeleton = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    {Array.from({ length: 6 }).map((_, i) => (
      <BoardCardSkeleton key={i} />
    ))}
  </div>
);

export default BoardListSkeleton;
