import { useEnrolledCourses } from '@/hooks/useTotalEnrolledCourse';
import { VITE_APP_URL } from '@/lib/app-url';
import { useMemo, useState } from 'react';
import Button from '../Button';
import CourseCard from '../CourseCard';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../ui/carousel';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

export default function CourseSlider({ courseSliderData, user }: any) {
    const [filterType, setFilterType] = useState('all');
    const courses = useMemo(() => {
        if (!courseSliderData) return [];

        return courseSliderData.flatMap((menu: any) =>
            menu.courses.map((course: any) => ({
                id: course.id,
                title: course.title,
                alias: course.alias,
                introtext: course.introtext,
                modules_list: course.modules_list,
                introtext1: course.introtext1,
                video: course.video,
                sdg_goals: course.sdg_goals,
                duration: course.duration,
                grade: course.grade,
                tags: course.tags,
                img: course.img || `${VITE_APP_URL}/${course.imgdata}`,
                parentTitle: menu.title,
                parentAlias: menu.alias,
            })),
        );
    }, [courseSliderData]);

    const filteredCourses = useMemo(() => {
        if (filterType === 'all') return courses;
        return courses.filter((course: any) => course.parentAlias === filterType);
    }, [courses, filterType]);

    const { courses: enrolledCourses } = useEnrolledCourses(user?.id);

    const enrolledSet = useMemo(() => new Set(enrolledCourses.map((c) => c.menu_id)), [enrolledCourses]);

    return (
        <section className="pt-10 pb-16 lg:pt-16 lg:pb-28">
            <div className="mx-auto mb-4 w-full max-w-7xl px-4 lg:mb-0">
                <div className="mb-10 flex w-full flex-col items-start justify-between gap-4 lg:flex-row lg:items-center lg:mb-2">
                    <div className="flex flex-col lg:flex-row lg:items-center">
                        <div className="flex w-full shrink-0 items-center justify-between lg:w-auto lg:mb-4">
                            <h2 className="mb-2 shrink-0 font-wwf text-4xl leading-snug font-normal sm:text-4xl lg:mb-4 lg:text-6xl lg:leading-[1.3]">
                                Our Courses
                            </h2>
                            <Button linkType="Link" variant="tertiary" href="/learn-for-nature" className="inline-flex lg:hidden">
                                Explore
                            </Button>
                        </div>
                        <img src="/images/arrow.png" alt="" loading="lazy" className="hidden shrink-0 h-12 rotate-[-9deg] lg:block" />
                        <p className="mt-2 lg:max-w-prose lg:mt-0 lg:ml-8">
                            {/* Choose from our carefully designed courses that will make learning <br className="hidden lg:block" />
                            about the environment and teaching about it fun and easy to understand. */}
                            Explore courses that make learning about the environment simple, engaging, and fun to follow. Learn through videos,
                            stories, activities, readings, and quizzes that help you explore ideas and understand the world around you.
                        </p>
                    </div>
                    <div className="our-course_right flex w-full items-center justify-center gap-3 self-start lg:self-center lg:w-auto lg:justify-start">
                        <Select value={filterType} onValueChange={setFilterType}>
                            <SelectTrigger className="!h-11 rounded-full border border-[var(--wwf-primary)] px-4 text-base sm:w-36 lg:text-[14px] lg:!h-16 lg:px-5">
                                <SelectValue placeholder="Select Course Type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Courses</SelectItem>
                                <SelectItem value="learn-for-nature">Learn for Nature</SelectItem>
                                <SelectItem value="teach-for-nature">Learn for Teach</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button linkType="Link" variant="tertiary" href="/learn-for-nature" className="hidden lg:inline-flex">
                            Explore
                        </Button>
                    </div>
                </div>
            </div>
            {filteredCourses.length > 0 && (
                <Carousel
                    opts={{
                        align: 'center',
                        loop: true,
                    }}
                    className="w-full"
                >
                    <CarouselContent className="-ml-4">
                        {filteredCourses.map((course: any) => (
                            <CarouselItem key={course.id} className="basis-[85%] md:basis-[48%] lg:basis-[36%] xl:basis-[28%]">
                                <div className="h-full p-0.5">
                                    <CourseCard
                                        title={course.title}
                                        alias={course.alias}
                                        description={course.introtext}
                                        modules={course.introtext1}
                                        duration={course.duration}
                                        grade={course.grade}
                                        modules_list={course.modules_list}
                                        imageUrl={course.img}
                                        videoUrl={course.video}
                                        parentTitle={course.parentTitle}
                                        parentAlias={course.parentAlias}
                                        isEnrolled={enrolledSet.has(course.id)}
                                    />
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>

                    {/* Hide arrows on mobile to match your slick settings */}
                    <div className="hidden lg:block">
                        <CarouselPrevious className="left-8 size-16 border border-dashed border-black transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600" />
                        <CarouselNext className="right-8 size-16 border border-dashed border-black transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600" />
                    </div>
                </Carousel>
            )}
        </section>
    );
}
