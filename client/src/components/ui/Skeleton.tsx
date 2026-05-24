const Skeleton = ({ className }: { className?: string }) => (
  <div
    className={`animate-pulse bg-surface-overlay rounded-lg ${className ?? ""}`}
  />
);

export default Skeleton;
