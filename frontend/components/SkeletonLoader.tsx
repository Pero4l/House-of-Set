import React from 'react';

// Single property card placeholder loader
export function CardSkeleton() {
  return (
    <div className="glass-panel border-gray-900 rounded-xl overflow-hidden shadow-lg animate-pulse">
      {/* Media Box */}
      <div className="h-64 w-full bg-obsidian-800 shimmer"></div>
      
      {/* Content box */}
      <div className="p-6 space-y-4">
        {/* Title and category */}
        <div className="space-y-2">
          <div className="h-4 bg-obsidian-800 rounded w-3/4 shimmer"></div>
          <div className="h-6 bg-obsidian-800 rounded w-1/2 shimmer"></div>
        </div>

        {/* Location pin */}
        <div className="flex space-x-2">
          <div className="h-3.5 bg-obsidian-800 rounded w-4 shimmer"></div>
          <div className="h-3.5 bg-obsidian-800 rounded w-1/3 shimmer"></div>
        </div>

        {/* Specs footer */}
        <div className="flex space-x-1.5 pt-4 border-t border-gray-900">
          <div className="h-5 bg-obsidian-800 rounded w-12 shimmer"></div>
          <div className="h-5 bg-obsidian-800 rounded w-16 shimmer"></div>
          <div className="h-5 bg-obsidian-800 rounded w-10 shimmer"></div>
        </div>
      </div>
    </div>
  );
}

// Grid layout skeleton container
interface GridSkeletonProps {
  count?: number;
}

export function GridSkeleton({ count = 6 }: GridSkeletonProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: count }).map((_, idx) => (
        <CardSkeleton key={idx} />
      ))}
    </div>
  );
}

// Property single page details skeleton
export function DetailSkeleton() {
  return (
    <div className="animate-pulse space-y-8">
      {/* Photo Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[400px]">
        <div className="md:col-span-2 bg-obsidian-800 rounded-xl shimmer h-full"></div>
        <div className="grid grid-rows-2 gap-4 h-full">
          <div className="bg-obsidian-800 rounded-xl shimmer"></div>
          <div className="bg-obsidian-800 rounded-xl shimmer"></div>
        </div>
      </div>

      {/* Main Details block */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-3">
            <div className="h-4 bg-obsidian-800 rounded w-16 shimmer"></div>
            <div className="h-8 bg-obsidian-800 rounded w-2/3 shimmer"></div>
            <div className="h-4 bg-obsidian-800 rounded w-1/3 shimmer"></div>
          </div>

          <div className="border-t border-gray-900 pt-6 space-y-4">
            <div className="h-4 bg-obsidian-800 rounded w-1/4 shimmer"></div>
            <div className="space-y-2">
              <div className="h-3.5 bg-obsidian-800 rounded w-full shimmer"></div>
              <div className="h-3.5 bg-obsidian-800 rounded w-5/6 shimmer"></div>
              <div className="h-3.5 bg-obsidian-800 rounded w-4/5 shimmer"></div>
            </div>
          </div>
        </div>

        {/* Right Side Card Panel */}
        <div className="bg-obsidian-900 border border-gray-900 rounded-xl p-6 h-80 space-y-6">
          <div className="h-8 bg-obsidian-800 rounded w-1/2 shimmer"></div>
          <div className="space-y-3">
            <div className="h-10 bg-obsidian-800 rounded w-full shimmer"></div>
            <div className="h-10 bg-obsidian-800 rounded w-full shimmer"></div>
          </div>
        </div>

      </div>
    </div>
  );
}
