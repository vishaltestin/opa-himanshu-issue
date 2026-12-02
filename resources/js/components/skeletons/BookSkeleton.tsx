import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "../ui/card";

export function BookCardSkeleton() {
  return (
    <Card className="overflow-hidden border-border gap-2 bg-card py-0">
      {/* Aspect Ratio Box for Image */}
      <div className="relative aspect-square bg-[#F7F8FA] flex justify-center items-center">
        <Skeleton className="h-72 w-full rounded-lg" />
      </div>

      {/* Content Area */}
      <div className="space-y-4 px-5 py-6 flex flex-col items-center">
        {/* Title Lines */}
        <div className="space-y-2 w-full flex flex-col items-center">
          <Skeleton className="h-5 w-4/5" />
          <Skeleton className="h-5 w-2/3" />
        </div>

        {/* Tags */}
        <div className="flex gap-2 justify-center">
          <Skeleton className="h-6 w-16 rounded-md" />
          <Skeleton className="h-6 w-16 rounded-md" />
          <Skeleton className="h-6 w-16 rounded-md" />
        </div>

        {/* Like Button area */}
        <Skeleton className="h-8 w-20 rounded-full" />
      </div>
    </Card>
  );
}