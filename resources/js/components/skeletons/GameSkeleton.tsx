import { Skeleton } from "@/components/ui/skeleton";

export function GameSkeleton() {
  return (
    <div className="w-full flex flex-col">
      {/* Game Image Container Placeholder */}
      <div className="relative w-full h-73.5 rounded-lg overflow-hidden"> 
        {/* Note: h-86.5 is roughly 346px in standard Tailwind config */}
        <Skeleton className="w-full h-full" />
        
        {/* Play Button Placeholder (Bottom-centered) */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[80%]">
          <Skeleton className="h-11 w-full rounded-lg" />
        </div>

        {/* Bookmark Button Placeholder (Top-right) */}
        <div className="absolute top-2 right-2">
          <Skeleton className="size-8 rounded-md" />
        </div>
      </div>

      {/* Bottom Content Area */}
      <div className="flex justify-between items-start gap-3 mt-3">
        {/* Game Title Placeholder */}
        <div className="flex-1">
          <Skeleton className="h-8 w-3/4 rounded" />
        </div>

        {/* Like Button Placeholder */}
        <Skeleton className="h-8 w-14 rounded-full" />
      </div>
    </div>
  );
}