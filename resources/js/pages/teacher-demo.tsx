import Button from '@/components/Button';
import CourseCard from '@/components/CourseCard';
import FAQSection from '@/components/Faq';
import Footer from '@/components/Footer';
import TestimonialsSection from '@/components/TeacheTestimonial';
import { Badge } from '@/components/ui/badge';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Skeleton } from '@/components/ui/skeleton';
import Worksheet from '@/components/WorkSheet2';
import { useIsMobile } from '@/hooks/useMobile';
import { useEnrolledCourses } from '@/hooks/useTotalEnrolledCourse';
import AppLayout from '@/layout/AppLayout';
import axios from '@/lib/api';
import { VITE_APP_URL } from '@/lib/app-url';
import { useAuthStore } from '@/store/authStore';
import { Link } from '@inertiajs/react';
import { useQuery } from '@tanstack/react-query';
import Autoplay from 'embla-carousel-autoplay';
import Fade from 'embla-carousel-fade';
import { BookMarked } from 'lucide-react';
import React, { useMemo, useRef, useState } from 'react';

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

const staticEducators: TopLearner[] = [
    { id: 'e1', name: 'Kunal Sharma', profileImg: '/images/male-teacher.jpg', classGrade: 'Teacher', module: 2, certificateCount: 1 },
    { id: 'e2', name: 'Riya Patel', profileImg: '/images/female-teacher.jpg', classGrade: 'Teacher', module: 2, certificateCount: 1 },
    { id: 'e3', name: 'Rohan Chauhan', profileImg: '/images/male-teacher-2.jpg', classGrade: 'Teacher', module: 1, certificateCount: 1 },
    { id: 'e1', name: 'Kunal Sharma', profileImg: '/images/male-teacher.jpg', classGrade: 'Teacher', module: 2, certificateCount: 1 },
    { id: 'e2', name: 'Riya Patel', profileImg: '/images/female-teacher.jpg', classGrade: 'Teacher', module: 2, certificateCount: 1 },
    { id: 'e3', name: 'Rohan Chauhan', profileImg: '/images/male-teacher-2.jpg', classGrade: 'Teacher', module: 1, certificateCount: 1 },
];

export default function TeacherDemo() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const isMobile = useIsMobile();
    const [expanded, setExpanded] = useState(false);
    const { user } = useAuthStore();
    const autoplay = useRef(Autoplay({ delay: 3000, stopOnInteraction: false }));
    const plugin = useRef(
        Autoplay({
            delay: 3000,
            stopOnInteraction: false,
            stopOnMouseEnter: false,
        }),
    );

    const text =
        'Reflects a commitment to supporting educators with the right tools, resources, and strategies to deliver impactful instruction. By enabling thoughtful lesson planning, engaging content, and learner-centered approaches, it enhances teaching effectiveness while creating meaningful, enriching learning experiences for students.';

    const { data: popupBlogs } = useQuery({
        queryKey: ['blog-listing'],
        queryFn: async () => {
            const { data } = await axios.get('/blog');

            if (data?.status !== 1) {
                throw new Error('Failed to load blogs');
            }

            return data?.Latest_Blogs;
        },
        staleTime: 1000 * 60 * 5, // 5 minutes
    });

    const { data: courseMenus } = useQuery({
        queryKey: ['courses', 'all'],
        queryFn: async () => {
            const res = await axios.get('/courses');
            return res.data.Data;
        },
        staleTime: 1000 * 60 * 10,
        refetchOnWindowFocus: false,
    });

    const teachForNatureCourses = useMemo(() => {
        if (!courseMenus) return [];

        const menu = courseMenus.find((m: any) => m.alias === 'teach-for-nature');

        if (!menu) return [];

        return menu.courses.map((course: any) => ({
            id: course.id,
            title: course.title,
            alias: course.alias,
            introtext: course.introtext,
            introtext1: course.introtext1,
            img: course.img || `${import.meta.env.VITE_APP_URL}/${course.imgdata}`,
            video: course.video,
            parent_title: menu.title,
            parent_alias: menu.alias,
        }));
    }, [courseMenus]);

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

                // Logic: If less than 3, fill with static data
                if (formatted.length < 5) {
                    const needed = 5 - formatted.length;
                    return [...formatted, ...fallbacks.slice(0, needed)];
                }
                return formatted;
            };

            return {
                teachers: processRole(rawData.Teacher, staticEducators),
            };
        },
    });

    const { courses: enrolledCourses } = useEnrolledCourses(user?.id);

    const enrolledSet = useMemo(() => new Set(enrolledCourses.map((c) => c.menu_id)), [enrolledCourses]);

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
            <div className="custom-border-slate-200 absolute top-0 left-1/2 z-1 h-24 w-24 -translate-x-1/2 rounded-full bg-white p-2">
                <img className="h-full w-full rounded-full object-cover" src={`${VITE_APP_URL}/${person.profileImg}`} alt="" loading="lazy" />
            </div>
            <div className="relative mt-10 flex w-full flex-col items-center gap-1 rounded-tl-md rounded-tr-3xl rounded-br-md rounded-bl-3xl bg-white p-3 pt-12 pb-4 shadow-md">
                {/* <span className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--wwf-secondry)] font-bold text-white">
                    #{index + 1}
                </span> */}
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
        <>
            {/* {isMobile ? (
                <div className="relative flex items-center justify-center">
                    <img src="/images/home/teacher-home-mobile-new.webp" alt="" />
                    <div className="absolute top-[30%] left-1/2 mb-26 flex w-full -translate-x-1/2 flex-col items-center gap-3">
                        <span className="w-76.5">
                            <img src="/images/home/Element-09.webp" alt="" className="fade-in-down-hero" />
                        </span>
                        <AnimatedSlogan />
                    </div>
                </div>
            ) : (
                <div className="relative flex h-[42vw] items-center justify-center overflow-hidden bg-white">
                    <img src="/images/home/Background.webp" alt="" className="absolute" />
                    <span className="absolute top-0 left-0 z-1">
                        <img src="/images/home/Elements-08.webp" alt="" className="leaf-crawl w-full" />
                    </span>
                    <div className="relative z-10 mb-26 flex flex-col items-center gap-3">
                        <span className="w-[43vw] max-w-[578px]">
                            <img src="/images/home/Element-09.webp" alt="" className="fade-in-down-hero" />
                        </span>
                        <AnimatedSlogan />
                    </div>
                    <span className="absolute bottom-0 left-0 z-4 w-[35vw]">
                        <img src="/images/home/Elements-19.webp" alt="" className="fade-in-up-hero delay-4" />
                    </span>
                    <span className="absolute bottom-[6.45%] left-[2.65%] z-3 w-[22.5vw]">
                        <img src="/images/home/Elements-10.webp" alt="" className="fade-in-up-hero delay-2" />
                    </span>
                    <span className="fade-in-up-hero absolute bottom-[12.5%] left-[13.2%] z-5 w-14 delay-5">
                        <img src="/images/home/Elements-20.webp" alt="" className="butterfly" />
                    </span>
                    <span className="absolute bottom-[26%] left-0 z-2 flex w-[12vw] justify-center">
                        <img src="/images/home/Elements-01.webp" alt="" className="reveal" />
                    </span>
                    <span className="absolute top-[31%] left-[7.5%] z-2 w-[5.21vw]">
                        <img src="/images/home/Elements-06.webp" alt="" className="animate-[spin_24s_infinite]" />
                    </span>
                    <span className="absolute top-[42%] left-[21%] z-2 w-[4.2vw]">
                        <img src="/images/home/Elements-07.webp" alt="" className="spin-grow-hero" />
                    </span>
                    <span className="absolute bottom-[25%] left-[16.8%] z-2 flex w-[6.8vw] justify-center">
                        <img src="/images/home/Elements-02.webp" alt="" className="reveal" />
                    </span>
                    <span className="absolute right-[19.5%] bottom-[17%] z-2 flex w-[12vw] justify-center">
                        <img src="/images/home/Elements-03.webp" alt="" className="reveal" />
                    </span>
                    <span className="absolute right-[9%] bottom-[19%] z-2 flex w-[6.8vw] justify-center">
                        <img src="/images/home/Elements-04.webp" alt="" className="reveal" />
                    </span>
                    <span className="absolute top-[20%] right-[4%] z-2 flex w-[8.81vw] justify-center">
                        <img src="/images/home/Element-20.webp" alt="" className="animate-[spin_24s_infinite_reverse]" />
                    </span>
                    <span className="absolute right-0 bottom-[37.5%] z-2 flex w-[6.8vw] justify-center">
                        <img src="/images/home/Elements-05.webp" alt="" className="reveal" />
                    </span>
                    <span className="absolute right-0 bottom-0 z-5 w-[36.5vw]">
                        <img src="/images/home/Elements-14.webp" alt="" className="fade-in-up-hero delay-2" />
                    </span>
                </div>
            )} */}

            <div className="relative flex flex-col items-center justify-center overflow-hidden bg-[#EFf1FE] p-4 font-sans md:h-[34rem] md:p-8">
                {/* <VideoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} /> */}
                <div className="pointer-events-none absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-purple-200/30 blur-3xl"></div>
                <div className="pointer-events-none absolute right-[-10%] bottom-[-10%] h-[600px] w-[600px] rounded-full bg-indigo-200/30 blur-3xl"></div>

                <main className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-center">
                    <div className="flex w-full flex-col gap-6 md:flex-row md:gap-0">
                        <div className="flex flex-col items-center justify-center space-y-6 text-center md:w-1/2 md:items-start md:ps-10 md:text-start">
                            <h1 className="mt-8 font-wwf text-4xl md:mt-0 md:text-5xl lg:text-[4rem]">
                                Empowering Teaching. <br />
                                <span className="text-[var(--wwf-secondry)]">Enriching Learning.</span>
                            </h1>

                            <p className="max-w-prose text-lg leading-relaxed font-medium md:text-xl">
                                {expanded ? text : `${text.substring(0, 150)}... `}
                                <button
                                    onClick={() => setExpanded(!expanded)}
                                    className="cursor-pointer font-semibold text-slate-700 underline underline-offset-2 hover:text-black"
                                >
                                    {expanded ? 'Read Less' : 'Read More'}
                                </button>{' '}
                            </p>
                            <div className="relative z-10">
                                <Button linkType="Link" variant="tertiary-white" href="/register">
                                    Join Now
                                </Button>
                            </div>
                        </div>

                        <div className="relative w-full md:w-1/2">
                            <div className="relative flex h-full w-full items-end justify-center md:p-6">
                                <img src="/images/teach-bg-2.png" alt="" className="md:max-w-[500px]" />
                            </div>
                            <div className="absolute inset-0 -z-10 translate-y-8 scale-90 transform rounded-full bg-[var(--wwf-primary)]/20 blur-3xl"></div>
                        </div>
                    </div>
                </main>
            </div>

            <section className="pt-8 pb-16 md:pt-16 md:pb-28">
                <div className="mx-auto w-full max-w-7xl px-4">
                    <div className="flex flex-col items-center gap-4 md:flex-row md:gap-0">
                        <div className="md:w-1/2 md:pe-12">
                            <div className="w-full">
                                <img src="/images/lession-plan-2.png" alt="" />
                            </div>
                        </div>
                        <div className="md:w-1/2 md:ps-12">
                            <div className="flex w-full flex-col items-center text-center md:items-start md:text-start">
                                {/* <SectionBadge icon={Wand2} text="Create Instantly" colorClass="text-blue-600" bgClass="bg-blue-50" borderClass="border-blue-100" /> */}
                                <h2 className="mb-4 font-wwf text-3xl leading-snug font-normal text-black sm:text-4xl md:text-5xl lg:text-6xl">
                                    Lesson Plan Builder
                                </h2>
                                <p className="sm:tex-lg mb-4 text-black md:max-w-prose md:text-xl">
                                    Streamline your teaching workflow with intelligent tools that help you design structured worksheets and lesson
                                    plans in minutes.
                                </p>
                                <p className="sm:tex-lg mb-8 text-black md:max-w-prose md:text-xl">
                                    Streamline your teaching workflow with intelligent tools that help you design structured worksheets and lesson
                                    plans in minutes.
                                </p>
                                <Button href={route('ai-lesson-plan-generator')} variant="secondary" className="w-auto">
                                    Generate Lesson Plan
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Worksheet />
            <section className="pb-16 lg:pb-28">
                <div className="mb-4 w-full lg:mb-0">
                    <div className="mx-auto mb-10 flex w-full max-w-7xl flex-col items-start justify-between gap-4 px-4 md:flex-row md:items-center">
                        <div className="flex flex-col md:flex-row md:items-center">
                            <div className="flex w-full items-center justify-between lg:w-auto">
                                <h2 className="mb-2 flex-shrink-0 font-wwf text-4xl leading-snug font-normal sm:text-4xl md:mb-4 md:text-6xl md:leading-[1.3]">
                                    Our Courses
                                </h2>
                                <Button variant="tertiary" className="inline-flex sm:hidden">
                                    Explore
                                </Button>
                            </div>
                            <img src="/images/arrow.png" alt="" loading="lazy" className="hidden h-20 rotate-[-9deg] lg:block" />
                            <p className="mt-2 max-w-prose md:mt-0 md:ml-8">
                                Choose from our carefully designed courses that will make learning <br className="hidden md:block" />
                                about the environment and teaching about it fun and easy to understand.
                            </p>
                        </div>

                        {/* Right section */}
                        <div className="our-course_right flex w-full items-center justify-center gap-3 self-start md:self-center lg:w-auto lg:justify-start">
                            <Button variant="tertiary" className="hidden sm:inline-flex" linkType="Link" href="/teach-for-nature">
                                Explore
                            </Button>
                        </div>
                    </div>
                    <Carousel
                        opts={{
                            align: 'center',
                            loop: true,
                        }}
                        className="w-full"
                    >
                        <CarouselContent className="-ml-4">
                            {teachForNatureCourses?.map((course: any) => (
                                <CarouselItem key={course.id} className="basis-[85%] md:basis-[48%] lg:basis-[28%]">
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
                        <div className="hidden md:block">
                            <CarouselPrevious className="left-8 size-16 border border-dashed border-black transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600" />
                            <CarouselNext className="right-8 size-16 border border-dashed border-black transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600" />
                        </div>
                    </Carousel>
                </div>
            </section>
            <section className="px-4 pb-16 md:pb-24">
                <div className="mx-auto w-full max-w-7xl">
                    <div className="flex flex-col items-center gap-4 md:flex-row md:gap-0">
                        <div className="order-2 md:order-1 md:w-1/2 md:pe-12">
                            <div className="flex w-full flex-col items-center text-center md:items-start md:text-start">
                                {/* <SectionBadge icon={Leaf} text="Eco Insights" colorClass="text-blue-600" bgClass="bg-blue-50" borderClass="border-blue-100" /> */}
                                <h2 className="mb-4 font-wwf text-3xl leading-snug font-normal text-black sm:text-4xl md:text-5xl lg:text-6xl">
                                    Carbon Footprint Tracker
                                </h2>
                                <p className="mb-8 text-black sm:text-lg md:max-w-prose md:text-xl">
                                    Every time we turn on a light, travel to school, or dispose of waste, we leave an impact on the environment. This
                                    tracker helps us understand how everyday actions contribute to our carbon footprint and encourages more
                                    responsible, sustainable choices.
                                </p>
                                <Button variant="secondary" href="https://academy.wwfindia.org/cfc/" target="_blank" className="w-auto">
                                    Explore
                                </Button>
                            </div>
                        </div>
                        <div className="order-1 md:order-2 md:w-1/2 md:ps-12">
                            <div className="w-full">
                                <img src="/images/carbon-bg.png" alt="" className="rounded-xl" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mb-10 bg-[#f7f8fa] py-16 lg:py-18">
                <div className="mx-auto w-full max-w-7xl">
                    <div className="w-full px-4 lg:px-6">
                        <div className="mb-12 text-center">
                            <span className="rounded-full bg-[var(--wwf-secondry)]/10 px-3 py-1 text-xs font-bold text-[var(--wwf-secondry)]">
                                Meet Our
                            </span>
                            <h2 className="mb-4 font-wwf text-3xl leading-snug font-normal sm:text-4xl md:text-5xl lg:text-6xl">Top Educators</h2>
                            <p className="mx-auto leading-relaxed font-medium sm:text-lg md:max-w-prose">
                                Celebrating the achievements of our most dedicated learners who continue to inspire with their commitment and growth
                            </p>
                        </div>
                        {isLoading ? (
                            <div className="flex gap-4 px-8">
                                <LoadingSkeleton />
                                <LoadingSkeleton />
                            </div>
                        ) : (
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
                                        {data?.teachers?.map((learner: any, index: number) => (
                                            <CarouselItem key={`${learner.id}-${index}`} className="basis-full pl-4 md:basis-1/4">
                                                <div className="h-full py-2">
                                                    <LearnerCard person={learner} index={index} />
                                                </div>
                                            </CarouselItem>
                                        ))}
                                    </CarouselContent>

                                    {/* Arrows are visible on all breakpoints per your settings */}
                                    <CarouselPrevious className="left-0 size-10 border border-dashed border-black bg-white transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600 md:size-12 lg:-left-7 lg:size-16" />
                                    <CarouselNext className="right-0 size-10 border border-dashed border-black bg-white transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600 md:size-12 lg:-right-7 lg:size-16" />
                                </Carousel>
                            </section>
                        )}
                    </div>
                </div>
            </section>

            <TestimonialsSection />

            <FAQSection />

            <section className="wwf-about relative overflow-hidden px-4 pt-10 pb-16 md:pt-16 md:pb-28">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col gap-10 md:flex-row md:gap-0">
                        <div className="md:w-1/2 md:pe-6">
                            <div className="image-box relative block h-full sm:px-4">
                                <div className="shape !-top-7">
                                    <img src="images/shape-1.png" alt="" />
                                </div>
                                <div className="shape-2">
                                    <img src="images/ring.png" alt="" className="spin-animation" />
                                </div>
                                <Carousel
                                    plugins={[plugin.current, Fade()]}
                                    opts={{
                                        loop: true,
                                        watchDrag: false,
                                    }}
                                    className="h-full w-full"
                                >
                                    <CarouselContent>
                                        <CarouselItem className="basis-full">
                                            <div className="h-full">
                                                <div className="image">
                                                    <img
                                                        loading="lazy"
                                                        src="https://natureconnect.digitalfueled.in/public/photos/shares/image/banner/TN_Bonds-with-Biodiversity.jpg"
                                                        alt=""
                                                    />
                                                </div>
                                            </div>
                                        </CarouselItem>
                                        <CarouselItem className="basis-full">
                                            <div className="h-full">
                                                <div className="image">
                                                    <img
                                                        loading="lazy"
                                                        src="https://natureconnect.digitalfueled.in/public/photos/shares/image/banner/TN_Ours-is-Nature.jpg"
                                                        alt=""
                                                    />
                                                </div>
                                            </div>
                                        </CarouselItem>
                                        <CarouselItem className="basis-full">
                                            <div className="h-full">
                                                <div className="image">
                                                    <img
                                                        loading="lazy"
                                                        src="https://natureconnect.digitalfueled.in/public/frontend/images/Gallery/gallery-11.webp"
                                                        alt=""
                                                    />
                                                </div>
                                            </div>
                                        </CarouselItem>
                                        <CarouselItem className="basis-full">
                                            <div className="h-full">
                                                <div className="image">
                                                    <img
                                                        loading="lazy"
                                                        src="https://natureconnect.digitalfueled.in/public/frontend/images/Gallery/gallery-9.png"
                                                        alt=""
                                                    />
                                                </div>
                                            </div>
                                        </CarouselItem>
                                    </CarouselContent>
                                </Carousel>
                            </div>
                        </div>
                        <div className="md:w-1/2 md:ps-12">
                            <div className="flex h-full flex-col items-center justify-center text-center md:items-start md:text-start">
                                <h2 className="mb-4 font-wwf text-3xl leading-snug font-normal sm:text-4xl lg:text-6xl lg:leading-[1.3]">
                                    About One Planet Academy
                                </h2>
                                <p className="mb-4 text-lg font-semibold sm:text-xl">
                                    One planet academy is a unique learning platform as it brings together the best resources for learning as well as
                                    teaching about the environment.
                                </p>
                                <p className="mb-4 text-base sm:text-lg">
                                    Our interesting array of immersive courses and interactive resources has been carefully curated to empower
                                    teachers, and inspire the future conservation leaders of the world.
                                </p>
                                <div className="mt-8 flex flex-row justify-center gap-4 lg:justify-start">
                                    <Button variant="secondary" linkType="Link" href="/about-us">
                                        Learn More
                                    </Button>
                                    <Button variant="tertiary" linkType="Link" href="/register">
                                        Join Us
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}

const AnimatedSlogan = () => {
    const phrases = [
        { text: 'Learn', color: 'text-[var(--wwf-primary)]', glow: 'rgba(132, 204, 22, 0.5)' },
        { text: 'Today.', color: 'text-white', glow: 'transparent' },
        { text: 'Teach', color: 'text-[var(--wwf-primary)]', glow: 'rgba(132, 204, 22, 0.5)' },
        { text: 'Tomorrow.', color: 'text-white', glow: 'transparent' },
        { text: 'Act', color: 'text-[var(--wwf-primary)]', glow: 'rgba(132, 204, 22, 0.5)' },
        { text: 'Forever', color: 'text-white', glow: 'transparent' },
    ];

    return (
        <>
            {/* keep animation CSS */}
            <style>{`
        @keyframes reveal2 {
          0% {
            opacity: 0;
            transform: translateY(30px);
            filter: blur(12px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }

        @keyframes breath {
          0%, 100% {
            text-shadow: 0 0 0px rgba(0,0,0,0);
          }
          50% {
            text-shadow: 0 0 15px var(--glow-color);
          }
        }

        /* Staggered Exit-Enter Keyframes */
        @keyframes exit-reenter {
          0%, 75% {
            transform: translateY(0);
            opacity: 1;
            filter: blur(0);
          }
          80% {
            /* Quick Exit Up */
            transform: translateY(-30px);
            opacity: 0;
            filter: blur(8px);
          }
          80.1% {
            /* Teleport to start position below */
            transform: translateY(30px);
            opacity: 0;
            filter: blur(8px);
          }
          88%, 100% {
            /* Re-enter from bottom */
            transform: translateY(0);
            opacity: 1;
            filter: blur(0);
          }
        }

        .phrase-unit {
          opacity: 0;
          display: inline-block;
          will-change: transform, opacity, filter;
        }

        /* Logic for words without glow */
        .animate-standard {
          animation: 
            reveal2 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards,
            exit-reenter 6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          animation-delay: var(--entry-delay), var(--loop-delay);
        }

        /* Logic for words with glow (breath animation added) */
        .animate-glow {
          animation: 
            reveal2 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards,
            breath 4s ease-in-out infinite,
            exit-reenter 6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          animation-delay: var(--entry-delay), var(--breath-delay), var(--loop-delay);
        }
      `}</style>

            {/* TEXT ONLY (no full screen wrapper) */}
            <p className="fluid-text text-center tracking-tight md:font-semibold">
                {phrases.map((phrase, index) => {
                    const isGlow = phrase.glow !== 'transparent';
                    const entryDelay = 0.2 + index * 0.15;
                    const loopDelay = 4 + index * 0.15; // Staggered start for the 6s loop
                    const breathDelay = 2 + index * 0.2;

                    return (
                        <React.Fragment key={index}>
                            <span
                                className={`phrase-unit ${isGlow ? 'animate-glow' : 'animate-standard'} ${phrase.color}`}
                                style={{
                                    '--glow-color': phrase.glow,
                                    '--entry-delay': `${entryDelay}s`,
                                    '--loop-delay': `${loopDelay}s`,
                                    '--breath-delay': `${breathDelay}s`,
                                }}
                            >
                                {phrase.text}
                            </span>
                            {index < phrases.length - 1 && <span className="inline-block">&nbsp;</span>}
                        </React.Fragment>
                    );
                })}
            </p>
        </>
    );
};

TeacherDemo.layout = (page: React.ReactNode) => <AppLayout children={page} />;
