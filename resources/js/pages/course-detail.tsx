import React, { useEffect, useMemo, useRef, useState } from 'react';

import CourseAccordion from '@/components/CourseAccordion';
import CourseCard from '@/components/CourseCard';
import useFancybox from '@/components/FancyBoxWrapper';
import Footer from '@/components/Footer';
import { HtmlContent } from '@/components/HtmlContent';
import { ShareButton } from '@/components/like-bookmark/ShareButton';
import { JumpingBarsLoader } from '@/components/loaders/JumpingBarsLoader';
import LoginModal from '@/components/LoginModal';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselApi, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useContent, useLesson } from '@/hooks/useContent';
import AppLayout from '@/layout/AppLayout';
import axios from '@/lib/api';
import { VITE_APP_URL } from '@/lib/app-url';
import { getYoutubeThumbnail } from '@/lib/helpers';
import { SCORE_POINTS } from '@/lib/score';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Autoplay from 'embla-carousel-autoplay';
import { ArrowDownToLine, ArrowRight, ChevronLeft, ChevronRight, CircleArrowUp, FileQuestion, Quote } from 'lucide-react';

type Props = {
    alias: string | null;
    section: string | null;
};

export default function CourseDetail({ section, alias }: Props) {
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);
    const autoplay = useRef(Autoplay({ delay: 3000, stopOnInteraction: false }));

    const { url } = usePage();

    const sections = [
        { id: 'overview', label: 'Description', icon: 'bi-file-earmark-text' },
        { id: 'details', label: "What you'll learn", icon: 'bi-file-text' },
        { id: 'plan', label: 'Course Status', icon: 'bi bi-patch-check' },
        { id: 'course-content', label: 'Course Content', icon: 'bi-grid-1x2' },
    ];

    const { user, isAuthenticated } = useAuthStore();

    const authUserId = user?.id;

    const [fancyboxRef] = useFancybox();

    const queryClient = useQueryClient();

    const [hideNav, setHideNav] = useState(false);

    const [active, setActive] = useState<string>('overview');
    const navRef = useRef<HTMLDivElement>(null);

    const queryString = url.includes('?') ? url.split('?')[1] : '';
    const previewToken = new URLSearchParams(queryString).get('preview_token');

    useEffect(() => {
        const navHeight = navRef.current?.offsetHeight || 0;
        const lastSectionId = sections[sections.length - 1].id;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.target.id === lastSectionId) {
                        // When the last section leaves the viewport (we've scrolled past it), hide the nav
                        if (!entry.isIntersecting && entry.boundingClientRect.top < 0) {
                            setHideNav(true);
                        } else {
                            setHideNav(false);
                        }
                    }
                });

                // Still update active section for normal navigation
                const visibleSection = entries.find((entry) => entry.isIntersecting);
                if (visibleSection?.target.id) {
                    setActive(visibleSection.target.id);
                }
            },
            {
                rootMargin: `-${navHeight + 100}px 0px -50% 0px`,
                threshold: 0.25,
            },
        );

        sections.forEach((s) => {
            const el = document.getElementById(s.id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    const handleScroll = (id: string) => {
        const target = document.getElementById(id);
        const navHeight = navRef.current?.offsetHeight || 0;
        if (target) {
            const top = target.offsetTop - navHeight - 180;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    };

    const { data, isPending, isError } = useContent(alias as string, previewToken);

    const content = data?.ContentData;

    // const banner = data?.BannerData[0] || [];
    const banner = data?.BannerData?.[0] || null;

    const isMissionPrakritiGroup = section === 'teach-for-nature' && content?.catid === 5;

    const { data: languageGroupData } = useQuery({
        queryKey: ['mission-prakriti-languages', content?.catid],
        queryFn: async () => {
            const res = await axios.post('/contentbycategory', {
                category_id: content!.catid,
            });

            return res.data;
        },
        enabled: isMissionPrakritiGroup && !!content?.catid,
    });

    const languageVersions = languageGroupData?.ContentData ?? [];

    const goToLanguageAlias = (targetAlias: string) => {
        if (targetAlias === alias) return;

        router.get(
            route('content.child', {
                section,
                alias: targetAlias,
            }),
            {},
            {
                preserveScroll: true,
                replace: true,
            },
        );
    };

    const isPolicyPage = alias?.includes('child-safeguarding-policy');

    const { data: lesson } = useLesson(content?.mid as string);

    // const lessonModule = lesson?.Data;

    const { data: testimonialData, isLoading } = useQuery({
        queryKey: ['testimonialscategory', 'student', content?.id],
        queryFn: async () => {
            const res = await axios.post('/testimonialbycategory', {
                type: 'student',
                category: content!.id,
            });

            return res.data;
        },
        enabled: !!content?.id,
        staleTime: 1000 * 60 * 5,
    });

    const courseTestimonial = testimonialData?.TestimonialData;

    const { data: commonTestimonialData } = useQuery({
        queryKey: ['testimonials', 'student'],
        queryFn: async () => {
            const res = await axios.post('/testimonial', {
                type: 'student',
            });

            return res.data;
        },
        staleTime: 1000 * 60 * 5,
    });

    const commonTestimonial = commonTestimonialData?.TestimonialData;

    const allTestimonials = useMemo(() => {
        return [...(courseTestimonial || []), ...(commonTestimonial || [])];
    }, [courseTestimonial, commonTestimonial]);

    const { data: coursePercentage } = useQuery({
        queryKey: ['enroll-course-details', user?.id, content?.mid],
        refetchOnMount: 'always',
        queryFn: async () => {
            const res = await axios.post('/enroll-to-course-details', {
                user_id: user!.id,
                course_id: content!.mid,
            });
            return res.data;
        },
        enabled: !!user?.id && !!content?.mid,
    });

    const lessons = coursePercentage?.course?.[0]?.lessons ?? [];

    const isCourseCompleted = lessons.length > 0 && lessons.every((lesson: any) => lesson.progress_percentage === 100);

    const hasLowQuizScore = lessons.some((lesson: any) => lesson.quiz && lesson.quiz.total_question > 0 && lesson.quiz.percentage < 50);

    const progressValue =
        lessons.length > 0 ? Math.round(lessons.reduce((acc: any, lesson: any) => acc + (lesson.progress_percentage || 0), 0) / lessons.length) : 0;
    const progressWidth = progressValue === 0 ? 5 : progressValue;

    const { data: courseMenus } = useQuery({
        queryKey: ['courses', 'all'],
        queryFn: async () => {
            const res = await axios.get('/courses');
            return res.data.Data;
        },
        staleTime: 1000 * 60 * 10,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
    });

    const learnForNatureCourses = useMemo(() => {
        if (!courseMenus) return [];

        const menu = courseMenus.find((m: any) => m.alias === section);

        if (!menu) return [];

        return menu.courses.map((course: any) => ({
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
        }));
    }, [courseMenus]);

    const relatedCourse = learnForNatureCourses?.filter((item: any) => item.alias !== alias)?.slice(0, 3); // limit to 4

    // Enrollment Query
    const { data: enrollStatus } = useQuery({
        queryKey: ['enroll-check', user?.id, content?.mid],
        queryFn: async () => {
            const res = await axios.post('/check-enroll-to-course', {
                user_id: user!.id,
                course_id: content!.mid,
            });
            return res.data.status;
        },
        enabled: !!user?.id && !!content?.mid,
    });

    // OPTIMIZATION: Robust type checking (handles "1" or 1)
    const isEnrolled = useMemo(() => String(enrollStatus) === '1', [enrollStatus]);

    const scoreMutation = useMutation({
        mutationFn: async () => {
            return axios.post('/score', {
                user_id: user?.id,
                score_type: alias,
                score: SCORE_POINTS.courseEnrolled,
            });
        },
        onSuccess() {
            queryClient.invalidateQueries({
                queryKey: ['total-score', user?.id],
            });
        },
    });

    const enrollMutation = useMutation({
        mutationFn: async () => {
            const res = await axios.post('/enroll-to-course', {
                user_id: authUserId,
                course_id: content!.mid,
            });
            return res.data;
        },
        onSuccess: () => {
            scoreMutation.mutate();

            queryClient.invalidateQueries({
                queryKey: ['enroll-check', authUserId, content?.mid],
            });

            queryClient.invalidateQueries({
                queryKey: ['enroll-course-details', authUserId, content?.mid],
            });

            queryClient.refetchQueries({
                queryKey: ['total-enroll-to-course', authUserId],
            });
        },
    });

    useEffect(() => {
        if (!api) return;
        const onSelect = () => setCurrent(api.selectedScrollSnap());
        onSelect();
        api.on('select', onSelect);
    }, [api]);

    if (isPending || !data) {
        return <JumpingBarsLoader />;
    }

    if (isError || !data.ContentData) {
        return (
            <>
                <Head title="Course Not Found | One Planet Academy | WWF-India" />
                <div className="flex min-h-[60vh] flex-col items-center justify-center bg-[#F7F8FA] px-4 py-24 text-center md:py-32">
                    <div className="mb-6 inline-flex rounded-full bg-white p-6 shadow-sm md:p-8">
                        <FileQuestion size={64} className="text-gray-400" strokeWidth={1.5} />
                    </div>
                    <h2 className="mb-4 font-wwf text-3xl text-gray-800 md:text-5xl">Course Not Found</h2>
                    <p className="mx-auto mb-8 max-w-md text-base text-gray-500 md:text-lg">
                        The course you are looking for does not exist, or it has been removed.
                    </p>
                    <Link href={`/${section}`}>
                        <Button variant="grn" size="lg2" className="rounded-full px-8">
                            Browse All Courses
                        </Button>
                    </Link>
                </div>
                <Footer />
            </>
        );
    }

    const pageTitle = `${content?.metatitle ?? content?.title} | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability`;

    return (
        <>
            {/* <Head title="ABC of Birdwatching | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" /> */}
            <Head title={pageTitle}>
                <meta name="description" content={content?.metadescription ?? ''} />
                <meta name="keywords" content={content?.metakeyword || ''} />
            </Head>

            {previewToken && (
                <Head>
                    <meta head-key="robots" name="robots" content="noindex, nofollow" />
                </Head>
            )}
            {/* <HeaderStudent /> */}
            <section
                className="relative overflow-hidden bg-cover bg-center text-white before:absolute before:top-0 before:left-0 before:z-1 before:h-full before:w-full before:bg-[rgba(0,0,0,0.5)] before:content-['']"
                style={{
                    backgroundImage: `url(${banner?.file ? banner.file : '/images/course-default-banner.png'})`,
                }}
            >
                <div className="relative z-2 mx-auto max-w-7xl px-4 lg:px-0">
                    <div className="flex flex-wrap">
                        <div className="mb-6 flex flex-wrap py-4 md:mb-12">
                            <div className="px-2">
                                <Link href="/">Home</Link>
                            </div>
                            <div className="px-2 before:mr-2 before:inline before:content-['•']">
                                <Link href={`/${section}`}>{section}</Link>
                            </div>
                        </div>
                    </div>
                    <div className="pb-10 lg:pb-18">
                        <div className="flex flex-wrap">
                            <div className="w-full lg:px-3">
                                <p className="inline-flex items-center rounded-sm text-sm font-semibold tracking-[3px] text-white capitalize">
                                    {section} <CircleArrowUp strokeWidth={2} className="ms-1 size-4.5 rotate-45" />
                                </p>
                                <div className="flex w-full flex-col items-start md:max-w-8/12 md:flex-row md:justify-between md:gap-8">
                                    <h2 className="mb-4 font-wwf text-4xl font-medium md:text-5xl lg:text-6xl">
                                        {banner?.name ? banner.name : content.title}
                                    </h2>
                                    {isMissionPrakritiGroup && languageVersions.length > 1 && (
                                        <div className="mt-3 mb-4 flex shrink-0 gap-3 md:mr-5 md:mb-0">
                                            {languageVersions
                                                .filter((item: any) => item.alias !== alias)
                                                .map((item: any) => (
                                                    <button
                                                        key={item.id}
                                                        onClick={() => goToLanguageAlias(item.alias)}
                                                        className="custom-border-slate-200 cursor-pointer rounded-full bg-white/20 px-5 py-2 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-green-700"
                                                    >
                                                        {item.sub_title || item.title}
                                                    </button>
                                                ))}
                                        </div>
                                    )}
                                </div>
                                <p className="mb-4 line-clamp-4 max-w-[70ch] text-lg font-medium text-white md:text-[1.3rem]">
                                    {banner?.introtext ? banner.introtext : content.introtext}
                                </p>
                                <div className="flex items-center gap-12 text-sm md:text-lg">
                                    <div className="flex items-center gap-6">
                                        <div className="flex items-start gap-2 sm:items-center">
                                            <i className="bi bi-globe-americas"></i>
                                            <a href="#" className="font-bold">
                                                A Self-paced Course By: WWF-India
                                            </a>
                                        </div>
                                        <ShareButton title={content?.title} text={content?.introtext} url={`${VITE_APP_URL}/${section}/${alias}`} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <div className="pb-16 lg:pb-28">
                <div className="w-full">
                    <div className="mx-auto flex max-w-7xl flex-wrap">
                        <div className="order-2 w-full px-4 lg:order-1 lg:w-8/12 lg:px-3">
                            {/* Sticky Navigation */}
                            <div
                                className={`sticky top-[16px] z-[90] mt-8 flex w-auto rounded-[30px] bg-white p-1.5 shadow-xl md:top-[120px] md:w-max md:rounded-full ${
                                    hideNav ? 'pointer-events-none translate-y-[-20px] opacity-0' : 'pointer-events-auto translate-y-0 opacity-100'
                                }`}
                            >
                                <ul className="flex flex-wrap justify-center gap-2">
                                    {sections.map((s) => (
                                        <li key={s.id} className="flex justify-center sm:flex-auto sm:grow">
                                            <button
                                                className={`w-full rounded-full border border-[var(--wwf-secondry)] px-4 py-3 text-sm font-medium text-black transition-all duration-300 hover:bg-[var(--wwf-secondry)] hover:text-white sm:px-6 sm:text-base ${
                                                    active === s.id ? 'bg-[var(--wwf-secondry)] text-white' : ''
                                                }`}
                                                onClick={() => handleScroll(s.id)}
                                                data-section={s.id}
                                            >
                                                <i className={`bi ${s.icon} ${active === s.id && 'scale-105'} me-1`}></i>
                                                {s.label}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="course-desc">
                                <div className="mt-8 flex flex-col items-start gap-4 md:mt-16 md:gap-8" id="overview">
                                    <h4 className="relative font-wwf text-2xl font-medium md:text-[2rem]">Description</h4>
                                    <HtmlContent html={content.article_description} className="flex flex-col space-y-4" />
                                </div>
                                <div
                                    className="mt-8 flex flex-col items-start gap-4 md:mt-16 md:gap-8"
                                    id="details"
                                    style={{
                                        backgroundColor: '#f4f4f4',
                                        padding: '20px',
                                        paddingBottom: '30px',
                                        borderRadius: '8px',
                                    }}
                                >
                                    <h4 className="relative font-wwf text-2xl font-medium md:text-[2rem]">What you will learn</h4>
                                    <HtmlContent html={content.top_content} className="course-benefits space-y-4" />
                                </div>
                                <div className="mt-8 flex flex-col items-start gap-4 md:mt-16 md:gap-8" id="plan">
                                    <div className="block w-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm md:hidden">
                                        <div className="flex flex-col">
                                            {/* Top Bar: Icon + Title + Status */}
                                            <div className="flex items-center justify-between bg-[var(--wwf-secondry)] px-4 py-2">
                                                <div className="flex items-center gap-2">
                                                    <i className="bi bi-people text-lg text-white"></i>
                                                    <span className="text-sm font-bold text-white">Student</span>
                                                </div>
                                                <div
                                                    className={cn(
                                                        'rounded bg-white/20 px-2 py-1 text-[10px] font-bold tracking-wider uppercase',
                                                        isEnrolled ? 'text-green-300' : 'text-red-200',
                                                    )}
                                                >
                                                    {isAuthenticated && isEnrolled ? 'Enrolled' : 'Not Enrolled'}
                                                </div>
                                            </div>

                                            {/* Middle Bar: Stats and CTA */}
                                            <div className="flex items-center justify-between gap-4 p-3">
                                                {/* Duration info */}
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] font-semibold text-slate-500 uppercase">Duration</span>
                                                    <span className="text-sm font-medium">{content.duration}</span>
                                                </div>

                                                {/* Action Button Area */}
                                                <div className="flex flex-1 justify-end">
                                                    {!isAuthenticated && (
                                                        <Dialog>
                                                            <DialogTrigger asChild>
                                                                <Button variant="grnOutline" size="sm" className="h-9 pb-1">
                                                                    Join Now
                                                                </Button>
                                                            </DialogTrigger>
                                                            <LoginModal />
                                                        </Dialog>
                                                    )}

                                                    {isAuthenticated && !isEnrolled && (
                                                        <Button
                                                            variant="grnOutline"
                                                            size="sm"
                                                            className="h-9 px-6 pb-1"
                                                            onClick={() => enrollMutation.mutate()}
                                                            disabled={enrollMutation.isPending}
                                                        >
                                                            {enrollMutation.isPending ? '...' : 'Enroll Now'}
                                                        </Button>
                                                    )}

                                                    {isAuthenticated && isEnrolled && (
                                                        <div className="flex items-center">
                                                            {isCourseCompleted ? (
                                                                hasLowQuizScore ? (
                                                                    <Tooltip>
                                                                        <TooltipTrigger asChild>
                                                                            {/* <button className="cursor-not-allowed opacity-50 text-xs flex gap-2 items-center font-medium text-black">
                                                                                <ArrowDownToLine size={18} className="text-[var(--wwf-secondry)]" /> Download Ceritficate
                                                                            </button> */}
                                                                            <div tabIndex={0} onClick={(e) => e.preventDefault()}>
                                                                                <Button
                                                                                    variant="grnOutline"
                                                                                    size="sm"
                                                                                    className="h-9 pb-1 opacity-80"
                                                                                >
                                                                                    <ArrowDownToLine className="mr-1" size={16} /> Certificate
                                                                                </Button>
                                                                            </div>
                                                                        </TooltipTrigger>
                                                                        <TooltipContent>
                                                                            <p className="text-xs">Score 50% on all quizzes to download</p>
                                                                        </TooltipContent>
                                                                    </Tooltip>
                                                                ) : (
                                                                    <Button variant="grnOutline" size="sm" className="h-9 pb-1" onClick={() => router.visit(`/certificate/${alias}`)}>
                                                                        <ArrowDownToLine className="mr-1" size={16} /> Certificate
                                                                    </Button>
                                                                )
                                                            ) : (
                                                                <span className="text-right text-[10px] leading-tight text-slate-400 italic">
                                                                    Complete modules <br /> to earn rewards
                                                                </span>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="custom-border-slate-200 mx-auto hidden w-full max-w-5xl overflow-hidden rounded-lg bg-white shadow-md md:block">
                                        <div className="grid grid-cols-12 items-center">
                                            {/* 1st Column – Student */}
                                            <div className="relative col-span-2 flex h-full flex-col items-center justify-center bg-[var(--wwf-secondry)] px-4 py-4">
                                                <div className="text-2xl text-white">
                                                    <i className="bi bi-people"></i>
                                                </div>
                                                <p className="text-lg font-bold text-white">Student</p>
                                            </div>

                                            {/* 2nd Column – Duration */}
                                            <div className="relative col-span-3 px-4 py-4 text-center">
                                                <p className="font-semibold">Duration</p>
                                                <p className="mt-2 text-sm">{content.duration}</p>
                                                <span className="absolute top-1/2 right-0 h-14 w-px -translate-y-1/2 bg-gray-200" />
                                            </div>

                                            {/* 3rd Column – Course Status */}
                                            <div className="relative col-span-3 px-4 py-4 text-center">
                                                <p className="font-semibold">Course Status</p>
                                                <p
                                                    className={cn('mt-2 text-sm font-semibold', {
                                                        'text-green-600': isEnrolled,
                                                        'text-red-600': !isEnrolled,
                                                    })}
                                                >
                                                    {isAuthenticated && isEnrolled ? 'Enrolled' : 'Not Enrolled'}
                                                </p>
                                                <span className="absolute top-1/2 right-0 w-px -translate-y-1/2 bg-gray-200 md:h-14" />
                                            </div>

                                            {/* 4th Column – CTA (Largest) */}
                                            <div className="col-span-4 flex justify-end px-6 py-4">
                                                <div
                                                    className={cn(
                                                        'flex w-full items-center justify-between',
                                                        isAuthenticated && isEnrolled ? 'flex-col' : 'flex-row',
                                                    )}
                                                >
                                                    <p className="font-semibold">Get Started</p>
                                                    {!isAuthenticated && (
                                                        <Dialog>
                                                            <DialogTrigger asChild>
                                                                <Button variant="grnOutline" size="lg2">
                                                                    Join Now
                                                                </Button>
                                                            </DialogTrigger>
                                                            <LoginModal />
                                                        </Dialog>
                                                    )}
                                                    {isAuthenticated && !isEnrolled && (
                                                        <Button
                                                            variant="grnOutline"
                                                            size="lg2"
                                                            onClick={() => enrollMutation.mutate()}
                                                            disabled={enrollMutation.isPending}
                                                        >
                                                            {enrollMutation.isPending ? 'Enrolling...' : 'Enroll Now'}
                                                        </Button>
                                                    )}
                                                    {isAuthenticated &&
                                                        isEnrolled &&
                                                        (isCourseCompleted ? (
                                                            hasLowQuizScore ? (
                                                                <Tooltip>
                                                                    <TooltipTrigger asChild>
                                                                        <div>
                                                                            <Button
                                                                                variant="grnOutline"
                                                                                size="lg2"
                                                                                className="mt-2 w-auto cursor-pointer"
                                                                                disabled
                                                                            >
                                                                                <ArrowDownToLine className="mt-1" />
                                                                                Download Certificate
                                                                            </Button>
                                                                        </div>
                                                                    </TooltipTrigger>

                                                                    <TooltipContent className="bg-gray-800 text-center text-sm text-white shadow-xl [&_svg]:bg-gray-800 [&_svg]:fill-gray-800">
                                                                        <p>
                                                                            Complete all quizzes with at least <br />
                                                                            <strong>50%</strong> score to download certificate
                                                                        </p>
                                                                    </TooltipContent>
                                                                </Tooltip>
                                                            ) : (
                                                                <Button
                                                                    variant="grnOutline"
                                                                    size="lg2"
                                                                    onClick={() => router.visit(`/certificate/${alias}`)}
                                                                    className="mt-2 w-auto cursor-pointer"
                                                                >
                                                                    <ArrowDownToLine className="mt-1" />
                                                                    Download Certificate
                                                                </Button>
                                                            )
                                                        ) : (
                                                            <p className="mt-2 text-center text-sm">
                                                                Complete the course to Earn Certificate and Badge
                                                            </p>
                                                        ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    {isAuthenticated && isEnrolled && (
                                        <div className="custom-border-slate-200 w-full rounded-xl bg-white p-6 shadow-lg">
                                            <div className="mb-2 flex items-center justify-between">
                                                <h3 className="text-lg font-semibold">Course Progress</h3>
                                                <span className="text-lg font-semibold text-[var(--wwf-primary)]">{progressValue}%</span>
                                            </div>

                                            {/* Progress Bar Container */}
                                            <div className="relative h-3 w-full overflow-hidden rounded-full bg-slate-100">
                                                {/* Animated Fill */}
                                                <div
                                                    className="h-full rounded-full bg-[var(--wwf-primary)] transition-all duration-500 ease-out"
                                                    style={{ width: `${progressWidth}%` }}
                                                    role="progressbar"
                                                    aria-valuenow={progressValue}
                                                    aria-valuemin="0"
                                                    aria-valuemax="100"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="mt-8 flex flex-col items-start gap-4 md:mt-16 md:gap-8" id="course-content">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <h4 className="relative font-wwf text-2xl font-medium md:text-[2rem]">Course Content</h4>
                                    </div>
                                    <CourseAccordion courseId={content?.mid} isEnrolled={isEnrolled} />
                                </div>
                            </div>
                        </div>
                        <div className="order-1 w-full px-4 lg:order-2 lg:w-4/12 lg:px-3">
                            <div className="z-[9] mt-4 rounded-lg bg-white shadow-md lg:sticky lg:top-32 lg:-mt-[300px] lg:p-2.5 lg:pt-2.5">
                                <div className="overflow-hidden rounded-lg bg-white">
                                    <div
                                        ref={fancyboxRef}
                                        className="relative mb-4 aspect-video overflow-hidden md:mb-0 lg:aspect-auto lg:h-60 lg:p-0"
                                    >
                                        <img
                                            referrerPolicy="no-referrer"
                                            src={content.img ? content.img : `${getYoutubeThumbnail(content.video)}`}
                                            alt="Thumbnail"
                                            className="h-full w-full rounded-sm object-cover"
                                        />
                                        {content.video && (
                                            <div className="thumbnail-video-section icon-box">
                                                <a data-fancybox="yt-video" href={content.video} className="popup-youtube">
                                                    <i className="bi bi-play-fill"></i>
                                                </a>
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex flex-col gap-4 px-2.5 md:px-0 lg:mt-4">
                                        {!isAuthenticated && (
                                            <Dialog>
                                                <DialogTrigger asChild>
                                                    <button className="mb-2.5 w-full cursor-pointer rounded-lg border-2 border-transparent bg-[var(--wwf-primary)] py-3 text-center font-wwf text-[1.3rem] font-medium text-white transition-all duration-300 hover:border-[var(--wwf-primary)] hover:bg-white hover:text-black">
                                                        Login to Enroll
                                                        <ArrowRight className="ms-2 mb-1 inline" />
                                                    </button>
                                                </DialogTrigger>

                                                <LoginModal />
                                            </Dialog>
                                        )}

                                        {isAuthenticated && !isEnrolled && (
                                            <button
                                                onClick={() => enrollMutation.mutate()}
                                                disabled={enrollMutation.isPending}
                                                className="mb-2.5 w-full cursor-pointer rounded-lg border-2 border-transparent bg-[var(--wwf-primary)] py-3 text-center font-wwf text-[1.3rem] font-medium text-white transition-all duration-300 hover:border-[var(--wwf-primary)] hover:bg-white hover:text-black"
                                            >
                                                {enrollMutation.isPending ? 'Enrolling...' : 'Enroll Now'}
                                                <ArrowRight className="ms-2 mb-1 inline" />
                                            </button>
                                        )}

                                        {isAuthenticated &&
                                            isEnrolled &&
                                            (isCourseCompleted ? (
                                                <button className="mb-2.5 w-full cursor-pointer rounded-lg border-2 border-transparent bg-[var(--wwf-primary)] py-3 text-center font-wwf text-[1.3rem] font-medium text-white transition-all duration-300 hover:border-[var(--wwf-primary)] hover:bg-white hover:text-black">
                                                    Completed
                                                    <ArrowRight className="ms-2 mb-1 inline" />
                                                </button>
                                            ) : (
                                                <button className="mb-2.5 w-full cursor-pointer rounded-lg border-2 border-transparent bg-[var(--wwf-primary)] py-3 text-center font-wwf text-[1.3rem] font-medium text-white transition-all duration-300 hover:border-[var(--wwf-primary)] hover:bg-white hover:text-black">
                                                    Continue
                                                    <ArrowRight className="ms-2 mb-1 inline" />
                                                </button>
                                            ))}

                                        <p className="font-wwf text-2xl">This Course Includes:</p>
                                        <HtmlContent html={content.right_content} className="course-includes px-4" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {!isPolicyPage && (
                        <div className="pt-10 lg:pt-20">
                            <div className="relative flex items-center justify-center bg-[#F7F8FA] p-4 lg:p-8">
                                <div className="relative mx-auto w-full max-w-7xl lg:px-10">
                                    {/* Navigation Arrows */}
                                    <div className="absolute top-1/2 right-0 z-10 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
                                        <button
                                            onClick={() => api?.scrollPrev()}
                                            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-gray-300 bg-white transition-colors hover:bg-gray-50"
                                            aria-label="Previous testimonial"
                                        >
                                            <ChevronLeft className="h-5 w-5 text-gray-600" />
                                        </button>
                                        <button
                                            onClick={() => api?.scrollNext()}
                                            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-gray-300 bg-white transition-colors hover:bg-gray-50"
                                            aria-label="Next testimonial"
                                        >
                                            <ChevronRight className="h-5 w-5 text-gray-600" />
                                        </button>
                                    </div>

                                    <div className="flex flex-col items-center gap-12 lg:flex-row">
                                        {/* Image Section with Pink Ring */}
                                        <div className="relative w-full flex-shrink-0 overflow-hidden rounded-lg bg-white lg:w-[40%]">
                                            <div className="relative">
                                                {/* Image */}
                                                <img
                                                    src="/images/Reviews-from-Our-Community.webp"
                                                    alt=""
                                                    className="relative w-full rounded-lg object-cover md:h-96"
                                                />
                                            </div>
                                        </div>

                                        {/* Content Section */}
                                        <div className="w-full max-w-2xl lg:w-[60%]">
                                            {/* Large Quotation Mark */}
                                            <div className="mb-4 font-serif leading-none text-[var(--wwf-primary)]">
                                                <Quote className="size-12" />
                                            </div>
                                            <h4 className="mb-3 font-wwf text-2xl md:text-[2rem]">Reviews from Our Community</h4>
                                            {/* <Slider ref={sliderRef} {...settings}>
                                                {courseTestimonial?.map((testimonial: any) => (
                                                    <div key={testimonial.id}>
                                                        <p className="mb-8 text-lg leading-relaxed text-slate-900 sm:text-xl">
                                                            {testimonial.test_longdesc}
                                                        </p>

                                                        <div className="flex flex-col items-end pr-4">
                                                            <h3 className="mb-1 text-lg font-bold text-[#1a2b3c] sm:text-xl">
                                                                {testimonial.test_title}
                                                            </h3>
                                                            <p className="text-sm font-normal text-[#6b7c8f]">{testimonial.designation}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                                {commonTestimonial?.map((testimonial: any) => (
                                                    <div key={testimonial.id}>
                                                        <p className="mb-8 text-lg leading-relaxed text-slate-900 sm:text-xl">
                                                            {testimonial.test_longdesc}
                                                        </p>

                                                        <div className="flex flex-col items-end pr-4">
                                                            <h3 className="mb-1 text-lg font-bold text-[#1a2b3c] sm:text-xl">
                                                                {testimonial.test_title}
                                                            </h3>
                                                            <p className="text-sm font-normal text-[#6b7c8f]">{testimonial.designation}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </Slider> */}
                                            <Carousel setApi={setApi} plugins={[autoplay.current]} opts={{ loop: true }} className="w-full">
                                                <CarouselContent>
                                                    {allTestimonials.map((testimonial: any) => (
                                                        <CarouselItem key={testimonial.id}>
                                                            <div>
                                                                <p className="mb-8 text-lg leading-relaxed text-slate-900 sm:text-xl">
                                                                    {testimonial.test_longdesc}
                                                                </p>
                                                                <div className="flex flex-col items-end pr-4">
                                                                    <h3 className="mb-1 text-lg font-bold text-[#1a2b3c] sm:text-xl">
                                                                        {testimonial.test_title}
                                                                    </h3>
                                                                    <p className="text-sm font-normal text-[#6b7c8f]">{testimonial.designation}</p>
                                                                </div>
                                                            </div>
                                                        </CarouselItem>
                                                    ))}
                                                </CarouselContent>
                                            </Carousel>

                                            {/* Shadcn implementation of your custom dots (appendDots) */}
                                            <div className="mt-8 flex justify-end gap-2">
                                                {allTestimonials.map((_, index) => (
                                                    <button
                                                        key={index}
                                                        onClick={() => api?.scrollTo(index)}
                                                        className={`h-2 w-2 rounded-full transition-colors ${
                                                            index === current ? 'bg-gray-600' : 'bg-gray-300 hover:bg-gray-400'
                                                        }`}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {!isPolicyPage && (
                        <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-4 pt-16 lg:px-0">
                            <div className="flex flex-col md:flex-row md:items-center">
                                <h4 className="relative font-wwf text-[2rem] font-medium md:text-[2.4rem]">Related Courses</h4>
                                <img src="/images/arrow.png" alt="" loading="lazy" className="hidden h-18 rotate-[-9deg] lg:block" />
                                <p className="mt-2 max-w-prose md:mt-0 md:ml-8">
                                    Discover courses on sustainability, climate change, and environmental management to build skills for a greener
                                    future.
                                </p>
                            </div>
                            <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {relatedCourse?.map((course: any) => (
                                    <div key={course.id}>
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
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            {isPolicyPage ? (
                <div className="flex w-full items-center justify-center bg-black py-6 text-white">
                    <p>© 2026 - WWF Academy. All Rights Reserved</p>
                </div>
            ) : (
                <Footer />
            )}
        </>
    );
}

CourseDetail.layout = (page: React.ReactNode) => <AppLayout children={page} />;
