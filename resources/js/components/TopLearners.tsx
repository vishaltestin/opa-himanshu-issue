'use client';

import axios from '@/lib/api';
import { VITE_APP_URL } from '@/lib/app-url';
import { useQuery } from '@tanstack/react-query';
import { BookMarked, CircleArrowUp } from 'lucide-react';
import { Badge } from './ui/badge';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { Skeleton } from './ui/skeleton';
import { useRef } from 'react';
import Autoplay from 'embla-carousel-autoplay';

// --- Interfaces ---
interface TopLearner {
    id: number | string;
    rank?: number;
    name: string;
    profileImg: string;
    classGrade: string;
    module: number;
    certificateCount: number;
}

interface ApiResponseItem {
    role_name: string;
    id: number;
    user_name: string;
    avatar: string;
    courses_completed: number;
    certificates_earned: string;
}

// --- Static Fallback Data ---
const staticLearners: TopLearner[] = [
    { id: 's1', name: 'Arjun Sharma', profileImg: 'images/Boy-Learner.webp', classGrade: 'Student', module: 1, certificateCount: 1 },
    { id: 's2', name: 'Priya Patel', profileImg: 'images/Girl-Learner.webp', classGrade: 'Student', module: 2, certificateCount: 1 },
    { id: 's3', name: 'Vikram Singh', profileImg: 'images/Boy-Learner.webp', classGrade: 'Student', module: 1, certificateCount: 1 },
];

const staticEducators: TopLearner[] = [
    { id: 'e1', name: 'Kunal Sharma', profileImg: 'images/Male-Educator.webp', classGrade: 'Teacher', module: 2, certificateCount: 1 },
    { id: 'e2', name: 'Riya Patel', profileImg: 'images/Female-Educator.webp', classGrade: 'Teacher', module: 2, certificateCount: 1 },
    { id: 'e3', name: 'Rohan Chauhan', profileImg: 'images/Male-Educator.webp', classGrade: 'Teacher', module: 1, certificateCount: 1 },
];  

export default function TopLearners() {
    const autoplay = useRef(Autoplay({ delay: 3000, stopOnInteraction: false }));

    const { data, isLoading } = useQuery({
        queryKey: ['leaderboard'],
        queryFn: async () => {
            const response = await axios.post('/role-leaderboard');
            const rawData = response.data;

            const processRole = (apiItems: ApiResponseItem[], fallbacks: TopLearner[]) => {
                const formatted = (apiItems || []).map((item) => ({
                    id: item.id,
                    name: item.user_name,
                    profileImg: item.avatar || '/images/default-user.jpg',
                    classGrade: item.role_name,
                    module: item.courses_completed,
                    certificateCount: parseInt(item.certificates_earned) || 0,
                }));
                if (formatted.length < 3) {
                    const needed = 3 - formatted.length;
                    return [...formatted, ...fallbacks.slice(0, needed)];
                }
                return formatted;
            };

            return {
                students: processRole(rawData.Student, staticLearners),
                teachers: processRole(rawData.Teacher, staticEducators),
            };
        },
    });

    const LoadingSkeleton = () => (
        <div className="relative flex w-full flex-col items-center p-4">
            <Skeleton className="absolute top-0 left-1/2 z-1 h-24 w-24 -translate-x-1/2 rounded-full" />
            <div className="relative mt-10 flex w-full flex-col items-center gap-2 rounded-tl-md rounded-tr-3xl rounded-br-md rounded-bl-3xl bg-gray-100 p-3 pt-12 pb-4">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="mt-2 h-8 w-full" />
            </div>
        </div>
    );

    const LearnerCard = ({ person, index }: { person: TopLearner; index: number }) => (
        <div className="relative flex flex-col items-center p-4" key={person.id}>
            <div className="absolute top-0 left-1/2 z-1 h-24 w-24 -translate-x-1/2 rounded-full bg-gray-200 p-2">
                <img
                    className="h-full w-full rounded-full object-cover"
                    src={person.profileImg && person.profileImg !== 'N/A' ? `${VITE_APP_URL}/${person.profileImg}` : '/images/Boy-Learner.webp'}
                    alt=""
                    loading="lazy"
                />
            </div>
            <div className="relative mt-10 flex w-full flex-col items-center gap-1 rounded-tl-md rounded-tr-3xl rounded-br-md rounded-bl-3xl bg-gray-200 p-3 pt-12 pb-4">
                <span className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--wwf-secondry)] font-bold text-white">
                    #{index + 1}
                </span>
                <p className="text-center text-lg font-semibold text-black">{person.name}</p>
                <p className="text-sm text-muted-foreground">{person.classGrade}</p>
                <p className="flex items-center gap-1 rounded-sm text-sm">
                    <BookMarked className="size-3" />
                    {person.module} Course Enrolled
                </p>
                <Badge className="mt-2 rounded-sm border-[var(--wwf-secondry)] bg-transparent text-accent-foreground">
                    <i className="bi bi-award mr-1"></i>
                    {person.certificateCount} Certificate Achieved
                </Badge>
            </div>
        </div>
    );
    const TeacherCard = ({ person, index }: { person: TopLearner; index: number }) => (
        <div className="relative flex flex-col items-center p-4" key={person.id}>
            <div className="absolute top-0 left-1/2 z-1 h-24 w-24 -translate-x-1/2 rounded-full bg-gray-200 p-2">
                <img
                    className="h-full w-full rounded-full object-cover"
                    src={person.profileImg && person.profileImg !== 'N/A' ? `${VITE_APP_URL}/${person.profileImg}` : '/images/Male-Educator.webp'}
                    alt=""
                    loading="lazy"
                />
            </div>
            <div className="relative mt-10 flex w-full flex-col items-center gap-1 rounded-tl-md rounded-tr-3xl rounded-br-md rounded-bl-3xl bg-gray-200 p-3 pt-12 pb-4">
                <span className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--wwf-secondry)] font-bold text-white">
                    #{index + 1}
                </span>
                <p className="text-center text-lg font-semibold text-black">{person.name}</p>
                <p className="text-sm text-muted-foreground">{person.classGrade}</p>
                <p className="flex items-center gap-1 rounded-sm text-sm">
                    <BookMarked className="size-3" />
                    {person.module} Course Enrolled
                </p>
                <Badge className="mt-2 rounded-sm border-[var(--wwf-secondry)] bg-transparent text-accent-foreground">
                    <i className="bi bi-award mr-1"></i>
                    {person.certificateCount} Certificate Achieved
                </Badge>
            </div>
        </div>
    );

    return (
        <section className="pb-16 lg:pb-28">
            <div
                className="mx-auto w-full max-w-7xl bg-[url('/images/t-l-bg.webp')] bg-cover bg-no-repeat"
                style={{ backgroundPosition: '100% -8%' }}
            >
                <div className="flex flex-wrap gap-y-12">
                    {/* Student Section */}
                    <div className="w-full px-4 lg:w-1/2 lg:px-4">
                        <div className="mb-6 flex flex-col items-center lg:items-start">
                            <p className="mb-1 flex items-center rounded-sm bg-[var(--wwf-secondry)] px-2 py-0.5 text-sm font-semibold tracking-[3px] text-white sm:text-[18px] lg:bg-transparent lg:px-0 lg:py-0 lg:text-black">
                                Meet Our <CircleArrowUp strokeWidth={2} className="ms-1 size-4.5 rotate-45" />
                            </p>
                            <h2 className="mb-2 font-wwf text-3xl leading-snug font-normal sm:text-4xl md:mb-4 md:text-6xl md:leading-[1.3]">
                                Top Learners
                            </h2>
                            <p className="max-w-prose text-center md:mt-0 lg:text-start">
                                Celebrating the achievements of our most dedicated learners.
                            </p>
                        </div>
                        {isLoading ? (
                            <div className="flex gap-4 px-8">
                                <LoadingSkeleton />
                                <LoadingSkeleton />
                            </div>
                        ) : (
                            // <Slider {...sliderSettings} className="top-learner-slider lg:px-8">
                            //     {data?.students?.map((learner, index) => (
                            //         <LearnerCard person={learner} index={index} key={learner.id} />
                            //     ))}
                            // </Slider>
                            <section className="relative w-full lg:px-8">
                                <Carousel
                                    plugins={[autoplay.current]}
                                    opts={{
                                        align: 'start',
                                        loop: true,
                                    }}
                                    className="w-full"
                                >
                                    {/* -ml-4 and pl-4 create the gutter between LearnerCards */}
                                    <CarouselContent className="-ml-4">
                                        {data?.students?.map((learner: any, index: number) => (
                                            <CarouselItem
                                                key={learner.id}
                                                className="basis-full pl-4 md:basis-1/2" // 1 slide on mobile, 2 on tablet/desktop
                                            >
                                                <div className="h-full py-2">
                                                    <LearnerCard person={learner} index={index} />
                                                </div>
                                            </CarouselItem>
                                        ))}
                                    </CarouselContent>

                                    {/* Arrows are visible on all breakpoints per your settings */}
                                    <CarouselPrevious className="left-0 size-10 md:size-12 lg:size-16 border border-dashed border-black transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600 lg:-left-7" />
                                    <CarouselNext className="right-0 size-10 md:size-12 lg:size-16 border border-dashed border-black transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600 lg:-right-7" />
                                </Carousel>
                            </section>
                        )}
                    </div>

                    {/* Educator Section */}
                    <div className="w-full px-4 lg:w-1/2 lg:px-6">
                        <div className="mb-6 flex flex-col items-center lg:items-start">
                            <p className="mb-1 flex items-center rounded-sm bg-[var(--wwf-secondry)] px-2 py-0.5 text-sm font-semibold tracking-[3px] text-white sm:text-[18px] lg:bg-transparent lg:px-0 lg:py-0 lg:text-black">
                                Meet Our <CircleArrowUp strokeWidth={2} className="ms-1 size-4.5 rotate-45" />
                            </p>
                            <h2 className="mb-2 font-wwf text-3xl leading-snug font-normal sm:text-4xl md:mb-4 md:text-6xl md:leading-[1.3]">
                                Top Educators
                            </h2>
                            <p className="max-w-prose text-center md:mt-0 lg:text-start">
                                Celebrating the achievements of our most dedicated educators.
                            </p>
                        </div>
                        {isLoading ? (
                            <div className="flex gap-4 px-8">
                                <LoadingSkeleton />
                                <LoadingSkeleton />
                            </div>
                        ) : (
                            // <Slider {...sliderSettings} className="top-learner-slider lg:px-8">
                            //     {data?.teachers?.map((educator, index) => (
                            //         <LearnerCard person={educator} index={index} key={educator.id} />
                            //     ))}
                            // </Slider>
                            <section className="relative w-full lg:px-8">
                                <Carousel
                                    plugins={[autoplay.current]}
                                    opts={{
                                        align: 'start',
                                        loop: true,
                                    }}
                                    className="w-full"
                                >
                                    {/* -ml-4 and pl-4 create the gutter between LearnerCards */}
                                    <CarouselContent className="-ml-4">
                                        {data?.teachers?.map((educator: any, index: number) => (
                                            <CarouselItem key={educator.id} className="basis-full pl-4 md:basis-1/2">
                                                <div className="h-full py-2">
                                                    <TeacherCard person={educator} index={index} />
                                                </div>
                                            </CarouselItem>
                                        ))}
                                    </CarouselContent>

                                    {/* Arrows are visible on all breakpoints per your settings */}
                                    <CarouselPrevious className="left-0 size-10 md:size-12 lg:size-16 border border-dashed border-black transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600 lg:-left-7" />
                                    <CarouselNext className="right-0 size-10 md:size-12 lg:size-16 border border-dashed border-black transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600 lg:-right-7" />
                                </Carousel>
                            </section>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
