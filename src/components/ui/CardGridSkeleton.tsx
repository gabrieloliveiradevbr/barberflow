export type CardGridSkeletonProps = {
  count?: number;
  heightClass?: string;
};

export default function CardGridSkeleton({
  count = 3,
  heightClass = "h-36",
}: CardGridSkeletonProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-pulse">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={`${heightClass} rounded-2xl border border-slate-800/60 bg-[#0D131F]/50`}
        />
      ))}
    </div>
  );
}
