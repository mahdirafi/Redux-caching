const SkeletonCard = () => (
  <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-md">
    <div className="animate-pulse">
      {/* Avatar + Name */}
      <div className="flex items-center gap-4 mb-5">
        <div className="size-12 rounded-full bg-gray-200" />
        <div className="h-4 w-1/2 rounded bg-gray-200" />
      </div>

      {/* Email + Phone */}
      <div className="space-y-3">
        <div className="h-3 w-4/5 rounded bg-gray-200" />
        <div className="h-3 w-3/5 rounded bg-gray-200" />
      </div>
    </div>
  </div>
);

const Loader = ({ count = 6 }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 my-10" role="status" aria-label="Loading users">
      {/* Title skeleton */}
      <div className="mx-auto mb-8 h-8 w-48 animate-pulse rounded bg-gray-200" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: count }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>

      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default Loader;
