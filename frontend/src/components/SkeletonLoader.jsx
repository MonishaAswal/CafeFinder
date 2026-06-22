import React from 'react';

// Single Cafe Card skeleton
export const CafeCardSkeleton = () => {
  return (
    <div className="glass-card rounded-2xl overflow-hidden border border-white/20 dark:border-white/5 animate-pulse">
      {/* Image Skeleton */}
      <div className="h-48 bg-coffee-200 dark:bg-dark-400 w-full"></div>
      
      {/* Content Skeleton */}
      <div className="p-5 space-y-3">
        <div className="flex justify-between items-start">
          <div className="h-5 bg-coffee-300 dark:bg-dark-300 rounded w-2/3"></div>
          <div className="h-5 bg-coffee-300 dark:bg-dark-300 rounded w-1/6"></div>
        </div>
        
        <div className="h-4 bg-coffee-200 dark:bg-dark-400 rounded w-5/6"></div>
        
        <div className="flex items-center gap-2 pt-2">
          <div className="h-4 bg-coffee-200 dark:bg-dark-400 rounded w-1/4"></div>
          <div className="h-4 bg-coffee-200 dark:bg-dark-400 rounded w-1/4"></div>
        </div>
        
        <div className="pt-4 border-t border-coffee-100 dark:border-dark-300 flex justify-between items-center">
          <div className="h-4 bg-coffee-200 dark:bg-dark-400 rounded w-1/3"></div>
          <div className="h-7 bg-coffee-300 dark:bg-dark-300 rounded-full w-20"></div>
        </div>
      </div>
    </div>
  );
};

// Cafe Details page skeleton
export const CafeDetailsSkeleton = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-pulse space-y-8">
      {/* Header Skeleton */}
      <div className="space-y-4">
        <div className="h-10 bg-coffee-300 dark:bg-dark-300 rounded w-1/3"></div>
        <div className="flex gap-4">
          <div className="h-5 bg-coffee-200 dark:bg-dark-400 rounded w-24"></div>
          <div className="h-5 bg-coffee-200 dark:bg-dark-400 rounded w-32"></div>
        </div>
      </div>

      {/* Grid Layout Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left main content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="h-[400px] bg-coffee-200 dark:bg-dark-400 rounded-3xl w-full"></div>
          <div className="space-y-3">
            <div className="h-6 bg-coffee-300 dark:bg-dark-300 rounded w-1/4"></div>
            <div className="h-4 bg-coffee-200 dark:bg-dark-400 rounded w-full"></div>
            <div className="h-4 bg-coffee-200 dark:bg-dark-400 rounded w-full"></div>
            <div className="h-4 bg-coffee-200 dark:bg-dark-400 rounded w-2/3"></div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-6">
          <div className="h-64 bg-coffee-200 dark:bg-dark-400 rounded-3xl w-full"></div>
          <div className="h-48 bg-coffee-200 dark:bg-dark-400 rounded-3xl w-full"></div>
        </div>
      </div>
    </div>
  );
};

// Grid container of card skeletons
export const CafeGridSkeleton = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <CafeCardSkeleton key={index} />
      ))}
    </div>
  );
};
