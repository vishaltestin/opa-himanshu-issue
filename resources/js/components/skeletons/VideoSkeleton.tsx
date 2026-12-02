import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function VideoTabSkeleton() {
  return (
    <div className="w-full flex flex-col md:flex-row gap-4">
      {/* Main Video Content Area */}
      <div className="flex-1">
        <div className="relative z-10 rounded-xl overflow-hidden">
          <div className="w-full relative">
            {/* Aspect Video for the main player */}
            <Skeleton className="aspect-video h-auto w-full rounded-xl" />
            
            {/* Play Button Overlay Placeholder */}
            <div className="absolute bottom-8 right-8">
              <Skeleton className="w-16 h-16 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar Tabs List (1/4 Width) */}
      <div className="flex items-center w-full md:w-1/4">
        <div className="w-full space-y-2">
          {/* Creating 4 Tab Trigger Skeletons */}
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div 
              key={i} 
              className="flex w-full items-center justify-start p-2.5 rounded-xl border border-transparent gap-3 bg-slate-50/50"
            >
              {/* Thumbnail Placeholder */}
              <div className="relative h-14 aspect-video flex-shrink-0">
                <Skeleton className="h-full w-full rounded-sm" />
                {/* Center Play Icon Placeholder */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                   <Skeleton className="size-7 rounded-full" />
                </div>
              </div>

              {/* Title Text Placeholders */}
              <div className="flex flex-col gap-2 w-full">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function VideoListSkeleton() {
  return (
    <div className="w-full px-4">
      <div className="flex flex-col gap-4 items-start">
        {/* Thumbnail Area */}
        <div className="w-full relative flex items-center justify-center">
          {/* Main Video Thumbnail Placeholder */}
          <Skeleton className="h-56 w-full rounded-lg" />

          {/* Pulse Play Button Placeholder (Center) */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Skeleton className="h-12 w-12 rounded-full opacity-50" />
          </div>

          {/* Bookmark Button Placeholder (Top Right) */}
          <div className="absolute top-2 right-2">
            <Skeleton className="size-8 rounded-md shadow-md" />
          </div>

          {/* Like Button Placeholder (Bottom Right) */}
          <div className="absolute right-3 bottom-3">
            <Skeleton className="h-8 w-14 rounded-full shadow-md" />
          </div>
        </div>

        {/* Content Area (Avatar + Title) */}
        <div className="w-full flex gap-3">
          {/* WWF Logo / Channel Avatar Placeholder */}
          <div className="flex-shrink-0">
            <Skeleton className="h-10 w-10 rounded-full border" />
          </div>

          {/* Video Title Placeholder */}
          <div className="w-full space-y-2 pt-1">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-2/3" />
          </div>
        </div>
      </div>
    </div>
  );
}