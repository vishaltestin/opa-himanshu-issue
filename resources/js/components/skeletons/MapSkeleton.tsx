import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function MapSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("w-full", className)}>
      {/* Outer Card Wrapper */}
      <div className="p-2 rounded-lg border border-slate-200 bg-card shadow-sm">
        
        {/* Media Area Skeleton (The parts that normally tilt) */}
        <div className="relative aspect-square w-full rounded-lg overflow-hidden">
          <Skeleton className="h-full w-full" />
          
          {/* Bookmark Button Placeholder (top-right) */}
          <div className="absolute top-2 right-2">
            <Skeleton className="size-8 rounded-md" />
          </div>

          {/* "View Map" Button Placeholder (bottom-center) */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[80%]">
            <Skeleton className="h-11 w-full rounded-lg" />
          </div>
        </div>

        {/* Footer Area Skeleton */}
        <div className="pt-4 px-2 flex w-full justify-between items-center">
          {/* Title and Icon Placeholder */}
          <div className="flex items-center gap-2">
            <Skeleton className="size-5 rounded-full" /> {/* MapPin icon */}
            <Skeleton className="h-7 w-32 md:w-48" /> {/* Title text */}
          </div>

          {/* Like Button Placeholder */}
          <Skeleton className="h-8 w-14 rounded-full" />
        </div>
      </div>
    </div>
  );
}