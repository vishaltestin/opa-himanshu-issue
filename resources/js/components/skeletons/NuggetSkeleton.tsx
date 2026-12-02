import { Skeleton } from "@/components/ui/skeleton";
import { Fragment } from "react";


export function LatestNuggetSkeleton() {
    return (
        <div className="w-full space-y-16">
            {/* --- LATEST SECTION SKELETON (The Grid) --- */}
            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 md:h-[450px]">

                {/* Large Feature Card Skeleton */}
                <div className="col-span-1 md:col-span-2 relative rounded-xl overflow-hidden px-6 py-8 md:px-10 flex flex-col justify-end items-start border shadow-xl md:min-h-[450px] bg-slate-50">
                    <div className="absolute top-4 right-4 z-20">
                        <Skeleton className="h-7 w-24 rounded-lg" />
                    </div>

                    <div className="w-full space-y-4 relative z-10">
                        <Skeleton className="h-8 w-20 rounded-sm" /> {/* "Latest" tag */}
                        <Skeleton className="h-10 w-3/4" /> {/* Title */}
                        <Skeleton className="h-5 w-full" /> {/* Intro text line 1 */}
                        <Skeleton className="h-5 w-2/3" /> {/* Intro text line 2 */}
                        <Skeleton className="h-12 w-32 mt-4" /> {/* Learn more button */}
                    </div>
                </div>

                {/* Side Column Skeletons */}
                <div className="grid grid-cols-1 md:grid-rows-2 gap-6">
                    {[1, 2].map((i) => (
                        <div key={i} className="relative rounded-xl overflow-hidden px-5 py-5 flex flex-col justify-end items-start border shadow-lg min-h-[250px] md:min-h-0 bg-slate-50">
                            <div className="absolute top-4 right-4">
                                <Skeleton className="h-6 w-20 rounded-lg" />
                            </div>
                            <div className="w-full space-y-3">
                                <Skeleton className="h-6 w-full" /> {/* Title line 1 */}
                                <Skeleton className="h-6 w-2/3" /> {/* Title line 2 */}
                                <Skeleton className="h-10 w-28 mt-2" /> {/* Learn more button */}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export function AcheiveNuggetSkeleton() {
    return (
        <div className="w-full space-y-8">
            {[1, 2, 3].map((item) => (
                <Fragment key={item}>
                    <div className="w-full">
                        <div className="flex flex-col md:flex-row gap-4 md:gap-10">
                            {/* List Image Skeleton */}
                            <div className="relative md:h-50 aspect-video rounded-lg overflow-hidden flex-shrink-0">
                                <Skeleton className="h-full w-full" />
                                <div className="absolute top-2 right-2">
                                    <Skeleton className="size-8 rounded-md" />
                                </div>
                            </div>

                            {/* List Content Skeleton */}
                            <div className="space-y-4 flex-1">
                                <div className="flex items-center justify-between w-full">
                                    <Skeleton className="h-5 w-32" /> {/* Date */}
                                    <Skeleton className="h-8 w-14 rounded-full md:hidden" /> {/* Mobile Like */}
                                </div>

                                <Skeleton className="h-7 w-3/4" /> {/* Title */}
                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-full" /> {/* Intro line 1 */}
                                    <Skeleton className="h-4 w-5/6" /> {/* Intro line 2 */}
                                </div>

                                <div className="flex w-full flex-col gap-8 md:gap-0 md:flex-row justify-between items-start md:items-center pt-2">
                                    <div className="flex-1 flex flex-col items-start gap-3">
                                        {/* Tags Row */}
                                        <div className="flex flex-wrap gap-2">
                                            <Skeleton className="h-6 w-16 rounded-md" />
                                            <Skeleton className="h-6 w-16 rounded-md" />
                                            <Skeleton className="h-6 w-16 rounded-md" />
                                        </div>
                                        <div className="hidden md:block">
                                            <Skeleton className="h-8 w-14 rounded-full" /> {/* Desktop Like */}
                                        </div>
                                    </div>
                                    <Skeleton className="h-12 w-32 rounded-lg" /> {/* Button */}
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Divider */}
                    <div className="w-full h-[1px] bg-gray-200" />
                </Fragment>
            ))}
        </div>
    )
}