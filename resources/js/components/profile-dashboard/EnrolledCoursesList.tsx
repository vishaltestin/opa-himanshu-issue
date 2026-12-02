import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';
import { BookOpen, Search } from 'lucide-react';
import { useState } from 'react';
import EnrolledCourseCard from './EnrolledCourseCard'; // Import the component below

const EnrolledCourses = ({ courses, certificate, VITE_APP_URL, router, isLoading }) => {
    // State to manage how many courses to show
    const [displayLimit, setDisplayLimit] = useState(4);

    const hasMore = courses?.length > displayLimit;

    if (isLoading) {
        return (
            <div className="mt-6 flex w-full flex-col">
                <CourseCardSkeleton />
                <CourseCardSkeleton />
                <CourseCardSkeleton />
                <CourseCardSkeleton />
            </div>
        );
    }

    if (!courses || courses.length === 0) {
        return (
            <div className="custom-dashed-border-secondry flex flex-col items-center justify-center gap-3 rounded-xl py-10 shadow-lg px-4">
                <div className="relative mb-4">
                    <div className="absolute inset-0 rounded-full bg-blue-100 opacity-50 blur-2xl" />
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-gray-100 bg-white shadow-sm">
                        <BookOpen className="h-10 w-10 text-[var(--wwf-secondry)]" />
                        <div className="absolute -right-1 -bottom-1 rounded-full border border-gray-50 bg-white p-1 shadow-sm">
                            <Search className="h-4 w-4 text-gray-400" />
                        </div>
                    </div>
                </div>
                <p className="mb-2 sm:text-lg text-center font-medium text-gray-700">You haven’t enrolled in any course yet</p>
                <Button asChild variant="grnOutline" size="lg2">
                    <Link href="/learn-for-nature">Explore Courses</Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="mt-6 flex w-full flex-col">
            {/* Show only the number of courses based on displayLimit */}
            {courses.slice(0, displayLimit).map((course) => (
                <EnrolledCourseCard key={course.menu_id} course={course} certificate={certificate} VITE_APP_URL={VITE_APP_URL} router={router} />
            ))}

            {/* Load More Button */}
            {hasMore && (
                <div className="mt-4 flex justify-center">
                    <Button onClick={() => setDisplayLimit((prev) => prev + 3)} variant="orgOutline" size="lg2">
                        Load More
                    </Button>
                </div>
            )}
        </div>
    );
};

export default EnrolledCourses;

export const CourseCardSkeleton = () => {
    return (
        <div className="mb-6 w-full animate-pulse">
            <div className="flex flex-col gap-3 overflow-hidden rounded-2xl border border-border bg-white p-3 shadow-lg md:flex-row">
                {/* Image Skeleton */}
                <div className="h-48 w-full flex-shrink-0 rounded-xl bg-gray-200 md:h-40 md:w-56" />

                <div className="flex flex-1 flex-col md:flex-row md:gap-4">
                    {/* Content Section */}
                    <div className="flex flex-1 flex-col justify-center p-2 md:p-4">
                        {/* Title (2 lines roughly) */}
                        <div className="mb-4 h-6 w-3/4 rounded-md bg-gray-200 md:h-7" />

                        {/* Date & Icon */}
                        <div className="mb-3 h-4 w-1/3 rounded-md bg-gray-200" />

                        {/* Modules Completed & Icon */}
                        <div className="mb-3 h-4 w-1/2 rounded-md bg-gray-200" />

                        {/* Progress Bar Area */}
                        <div className="mt-2 mb-2 flex items-center gap-3">
                            <div className="h-2.5 flex-1 rounded-full bg-gray-200" />
                            <div className="h-4 w-12 flex-shrink-0 rounded-md bg-gray-200" />
                        </div>
                    </div>

                    {/* Action Buttons Section */}
                    <div className="flex w-full items-center justify-between gap-3 md:w-auto md:justify-center">
                        {/* Main Action Button (Resume/Download) */}
                        <div className="h-10 w-32 rounded-md bg-gray-200 md:h-11 md:w-36" />

                        {/* Ellipsis Button */}
                        <div className="flex justify-center md:w-full">
                            <div className="h-8 w-8 rounded-full bg-gray-200" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
