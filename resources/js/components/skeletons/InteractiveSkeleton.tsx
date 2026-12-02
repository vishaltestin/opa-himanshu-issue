import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export function InteractiveSkeleton() {
  return (
    <Card className="group flex flex-col h-full bg-white rounded-xl overflow-hidden shadow-lg border border-slate-200 mb-8">
      {/* Image Container Skeleton - Matches aspect-video */}
      <div className="relative overflow-hidden aspect-video">
        <Skeleton className="w-full h-full rounded-none" />
        
        {/* Floating Bookmark Button Placeholder */}
        <div className="absolute top-2 right-2">
          <Skeleton className="size-8 rounded-md shadow-md" />
        </div>
      </div>

      {/* Content Area Skeleton */}
      <div className="flex flex-col flex-grow px-6 pt-6 pb-3 relative">
        {/* Title Placeholder */}
        <div className="mb-3">
          <Skeleton className="h-7 w-3/4" />
        </div>

        {/* Intro Text / HtmlContent Placeholder */}
        <div className="mb-2 flex-grow space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>

        {/* Bottom Action Bar Skeleton */}
        <div className="border-t border-stone-200 pt-2 mt-auto flex items-center justify-between">
          {/* Like Button Placeholder */}
          <div className="flex items-center gap-2">
            <Skeleton className="h-8 w-14 rounded-full" />
          </div>

          {/* Explore Button Placeholder */}
          <Skeleton className="h-10 w-24 rounded-sm" />
        </div>
      </div>
    </Card>
  );
}