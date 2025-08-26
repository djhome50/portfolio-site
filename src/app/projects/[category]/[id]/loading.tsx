export default function ProjectLoading() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Header Skeleton */}
      <div className="mb-8">
        <div className="flex items-center space-x-2 mb-4">
          <div className="h-6 w-24 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
          <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
        </div>
        <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-lg w-3/4 mb-6 animate-pulse"></div>
      </div>
      
      {/* Image Skeleton */}
      <div className="rounded-xl overflow-hidden mb-10 bg-gray-200 dark:bg-gray-700 aspect-video animate-pulse"></div>
      
      {/* Tags Skeleton */}
      <div className="flex flex-wrap gap-3 mb-12">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-8 w-20 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
        ))}
      </div>
      
      {/* Buttons Skeleton */}
      <div className="flex space-x-4 mb-12">
        <div className="h-12 w-36 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
        <div className="h-12 w-28 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
      </div>
      
      {/* Content Skeleton */}
      <div className="space-y-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
        ))}
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6 animate-pulse"></div>
        
        <div className="pt-4">
          {[...Array(4)].map((_, i) => (
            <div key={`p2-${i}`} className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-3"></div>
          ))}
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-4/5 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
