import { Skeleton } from "@/components/ui/skeleton";

export function PodcastSkeleton() {
  return (
    <div className="flex flex-col items-start gap-2 p-4 transition-all duration-300 rounded-2xl">
      {/* Image Container Skeleton */}
      <div className="w-full relative overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {/* Aspect square for the podcast cover */}
        <Skeleton className="aspect-square w-full rounded-2xl" />
        
        {/* Bookmark Button Placeholder */}
        <div className="absolute top-2 right-2">
          <Skeleton className="h-9 w-9 rounded-full shadow-md" />
        </div>
        
        {/* Floating Action Button (the mic icon) Placeholder */}
        <div className="absolute bottom-4 right-4">
          <Skeleton className="w-14 h-14 rounded-full" />
        </div>
      </div>

      {/* Content Area Skeleton */}
      <div className="w-full mt-1">
        <div className="flex items-start justify-between w-full">
          {/* Subtitle / Season info placeholder */}
          <Skeleton className="h-5 w-24 rounded" />
          
          {/* Like Button placeholder */}
          <Skeleton className="h-8 w-12 rounded-full" />
        </div>

        {/* Title Placeholder - Two lines to look realistic */}
        <div className="mt-2 space-y-2">
          <Skeleton className="h-6 w-full rounded" />
          <Skeleton className="h-6 w-3/4 rounded" />
        </div>
      </div>
    </div>
  );
}