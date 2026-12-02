import CourseAccordion from '@/components/CourseAccordion';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import axios from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import { Head, Link, router } from '@inertiajs/react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AlertTriangle, CheckCircle, Menu } from 'lucide-react';
import { useMemo, useRef } from 'react';

export function CourseVideoPage({ topic }: { topic: any }) {
    const queryClient = useQueryClient();
    const user = useAuthStore((s) => s.user);
    const startTimeRef = useRef<number>(Date.now());

    // --- Data Fetching ---
    // const { data: parentData } = useQuery({
    //     queryKey: ['content', topic.catid],
    //     queryFn: () => contentByIdApi({ id: topic.catid }),
    //     enabled: !!topic.catid,
    // });

    const { data: backToLesson } = useQuery({
        queryKey: ['back-to-lesson', topic.alias],
        queryFn: async () => {
            const res = await axios.post('/back-to-course-topic', { alias: topic.alias });
            return res.data;
        },
        enabled: !!topic.alias,
    });

    const { data: markStatus } = useQuery({
        queryKey: ['mark-status', user?.id, topic.id],
        queryFn: async () => {
            const res = await axios.post('/check-marked-as-read', {
                user_id: user?.id,
                topic_id: topic.id,
            });
            return res.data;
        },
        enabled: !!user?.id && !!topic?.id,
    });

    const { data: enrollStatus } = useQuery({
        queryKey: ['enroll-check', user?.id, topic?.catid],
        queryFn: async () => {
            const res = await axios.post('/check-enroll-to-course', {
                user_id: user!.id,
                course_id: topic!.catid,
            });
            return res.data.status;
        },
        enabled: !!user?.id && !!topic?.catid,
    });

    // --- Mutations ---
    const markAsReadMutation = useMutation({
        mutationFn: async () => {
            const totalSeconds = Math.floor((Date.now() - startTimeRef.current) / 1000);

            return axios.post('/mark-as-read', {
                user_id: user?.id,
                topic_id: topic.id,
                read: 1,
                lesson_id: topic.lesson_id,
                total_time: totalSeconds,
            });
        },
        onSuccess: () => {
            queryClient.setQueryData(['enroll-course-details', user?.id, topic?.catid], (old: any) => {
                if (!old?.course?.[0]?.lessons) return old;
                const newData = JSON.parse(JSON.stringify(old));
                newData.course[0].lessons.forEach((lesson: any) => {
                    lesson.topics?.forEach((t: any) => {
                        if (Number(t.id) === Number(topic.id)) t.read_status = true;
                    });
                });
                return newData;
            });

            // 🔹 2. ADD THIS MISSING LINE: Invalidate the master payload
            queryClient.invalidateQueries({ queryKey: ['enroll-course-details', user?.id, topic?.catid] });
            queryClient.invalidateQueries({ queryKey: ['mark-status', user?.id, topic.id] });
            queryClient.invalidateQueries({ queryKey: ['lesson-complete-map', user?.id] });
            queryClient.invalidateQueries({ queryKey: ['lesson-complete', user?.id, topic.lesson_id] });
            queryClient.refetchQueries({ queryKey: ['total-enroll-to-course', user?.id] });
            queryClient.refetchQueries({ queryKey: ['hours-learned', user?.id] });
        },
    });

    // --- Helpers & Memos ---
    const isEnrolled = useMemo(() => String(enrollStatus) === '1', [enrollStatus]);

    const isPolicyPage = topic.alias?.includes('child-safeguarding-policy');

    const backToLessonUrl = useMemo(() => {
        if (!backToLesson) return null;
        return `/${backToLesson?.Menu?.alias}/${backToLesson?.Course?.alias}`;
    }, [backToLesson]);

    const getYouTubeEmbedUrl = (url: string) => {
        if (!url) return '';
        const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([A-Za-z0-9_-]{11})/);
        return match ? `https://www.youtube.com/embed/${match[1]}` : '';
    };

    // Navigation logic for the "Next" button
    const { data: lessonsList } = useQuery({
        queryKey: ['lessons', topic?.catid],
        queryFn: async () => {
            const res = await axios.post('/get-lesson', { category: topic.catid });
            return res.data.Data || [];
        },
        enabled: !!topic?.catid,
    });

    // const { data: topicsMap } = useQuery({
    //     queryKey: ['all-topics', topic?.catid, lessonsList?.length],
    //     enabled: !!lessonsList?.length,
    //     queryFn: async () => {
    //         const map: Record<number, any[]> = {};
    //         await Promise.all(
    //             lessonsList.map(async (lesson: any) => {
    //                 const res = await axios.post('/get-topic', { lesson_id: lesson.id, category: topic.catid });
    //                 map[lesson.id] = res.data.Data || [];
    //             }),
    //         );
    //         return map;
    //     },
    // });

    const { data: topicsMap } = useQuery({
        // We no longer need to depend on lessonsList.length!
        queryKey: ['all-topics', topic?.catid],
        enabled: !!topic?.catid,
        queryFn: async () => {
            const res = await axios.post('/get-all-topics-for-course', {
                category: topic.catid,
            });

            // Return the grouped data (fallback to an empty object if undefined)
            return res.data.Data || {};
        },
    });

    const nextItem = useMemo(() => {
        if (!lessonsList || !topicsMap) return null;
        const fullCurriculum: any[] = [];
        lessonsList.forEach((lesson: any) => {
            const topics = topicsMap[lesson.id] || [];
            topics.forEach((t: any) => fullCurriculum.push({ type: 'topic', alias: t.alias, id: t.id }));
            if (!!lesson.has_quiz && lesson.has_quiz !== '0') {
                fullCurriculum.push({ type: 'quiz', alias: lesson.alias, id: lesson.id });
            }
        });
        const currentIndex = fullCurriculum.findIndex((item) => item.type === 'topic' && item.id === topic.id);
        return currentIndex !== -1 && currentIndex < fullCurriculum.length - 1 ? fullCurriculum[currentIndex + 1] : null;
    }, [lessonsList, topicsMap, topic.id]);

    const handleNextNavigation = () => {
        if (nextItem) {
            const url = nextItem.type === 'topic' ? `/topic/${nextItem.alias}` : `/quiz/${nextItem.alias}`;
            router.visit(url);
        }
    };

    // 1. Add this query to fetch the master progress
    const { data: courseDetails } = useQuery({
        queryKey: ['enroll-course-details', user?.id, topic?.catid],
        queryFn: async () => {
            const res = await axios.post('/enroll-to-course-details', {
                user_id: user!.id,
                course_id: topic!.catid,
            });
            return res.data;
        },
        enabled: !!user?.id && !!topic?.catid,
    });

    // 1. Strictly ensure ALL data is fully loaded to prevent flashing
    const isDataReady = !!courseDetails?.course?.[0]?.lessons && !!lessonsList && !!topicsMap && Object.keys(topicsMap).length === lessonsList.length;

    const isSequentiallyLocked = useMemo(() => {
        // Default to locked while loading
        if (!isDataReady) return true;

        // Step A: Gather completed IDs from the courseDetails payload
        const completedTopics = new Set<number>();
        const completedQuizzes = new Set<number>();

        courseDetails.course[0].lessons.forEach((lesson: any) => {
            lesson.topics?.forEach((t: any) => {
                if (t.read_status === true || t.read_status === 1) completedTopics.add(Number(t.id));
            });
            if (lesson.quiz?.answered_question?.length > 0) {
                completedQuizzes.add(Number(lesson.lesson_id)); // Payload uses lesson_id here
            }
        });

        // Step B: Build the TRUE ordered curriculum (using lessonsList & topicsMap)
        const flatCurriculum: { type: string; id: number; isCompleted: boolean }[] = [];

        lessonsList.forEach((lesson: any) => {
            const topics = topicsMap[lesson.id] || [];
            topics.forEach((t: any) => {
                flatCurriculum.push({
                    type: 'topic',
                    id: Number(t.id),
                    isCompleted: completedTopics.has(Number(t.id)),
                });
            });

            if (!!lesson.has_quiz && String(lesson.has_quiz) !== '0') {
                flatCurriculum.push({
                    type: 'quiz',
                    id: Number(lesson.id), // Quiz uses lesson.id
                    isCompleted: completedQuizzes.has(Number(lesson.id)),
                });
            }
        });

        // Step C: Find where the user currently is
        const currentIndex = flatCurriculum.findIndex((item) => item.type === 'topic' && item.id === Number(topic.id));

        if (currentIndex === -1) return true; // Safety fallback

        // Step D: Check every single item BEFORE the current one
        for (let i = 0; i < currentIndex; i++) {
            if (!flatCurriculum[i].isCompleted) {
                return true; // 🚨 A previous item is incomplete! Lock the page.
            }
        }

        return false; // ✅ All previous items are completed. Unlock!
    }, [isDataReady, lessonsList, topicsMap, courseDetails, topic.id]);

    return (
        <>
            <Head>
                <title>{topic.metatitle}</title>
                <meta name="description" content={topic.metadescription} />
            </Head>
            {/* <HeaderStudent /> */}
            <div className="bg-background">
                {/* ===== Header ===== */}
                <div className="bg-gradient-to-r from-[#eaf1f1] to-[#EFF2F9]">
                    <div className="mx-auto max-w-7xl px-4">
                        <div className="flex h-full flex-col justify-center space-y-6 py-6 md:h-[140px] md:py-0">
                            {/* <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
                                <span className="hover:text-foreground cursor-pointer transition-colors">Courses</span>
                                <ChevronRight className="h-4 w-4" />
                                <span className="text-foreground font-medium">Learn For Nature</span>
                            </nav> */}

                            <div className="flex items-center justify-between gap-5">
                                <div className="space-y-0">
                                    <p className="mb-6 font-medium tracking-tight text-[var(--wwf-primary)] md:text-lg">{topic.course_title}</p>
                                    <p className="text-lg font-semibold text-slate-800 md:text-[22px]">{topic.lesson_title}</p>
                                    <div className="flex items-center space-x-3">
                                        <h2 className="font-wwf text-2xl md:text-4xl">{topic.title}</h2>
                                    </div>
                                </div>
                                <DropdownMenu modal={false}>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className="h-10 cursor-pointer justify-between rounded-full border-[var(--wwf-primary)] bg-transparent py-2 focus-visible:ring-0 focus-visible:outline-none md:h-12 md:min-w-max md:px-6"
                                        >
                                            <Menu className="h-4 w-4" />
                                            <span className="hidden md:inline">Course Content</span>
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent
                                        align="end"
                                        className="no-scrollbar h-[400px] w-[calc(100vw-2rem)] px-3 pt-6 sm:w-[450px] md:w-2xl"
                                    >
                                        <h3 className="mb-5 text-lg font-medium md:text-xl">
                                            <i className="bi bi-book-half mr-2"></i>Course Curriculum
                                        </h3>
                                        {/* todo: for later use */}
                                        {/* <CourseAccordion className="-mt-15" /> */}
                                        <CourseAccordion courseId={topic?.catid} isEnrolled={isEnrolled} className="md:-mt-15" />
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ===== Main ===== */}
                <main className="mx-auto max-w-6xl space-y-6 px-4 pt-8 pb-16 md:pb-28">
                    {isDataReady && isSequentiallyLocked && !markStatus?.marked && (
                        <div className="flex animate-in items-center gap-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-6 text-base text-amber-800 fade-in slide-in-from-bottom-2">
                            <AlertTriangle className="size-5 shrink-0 text-amber-600" />
                            <p>
                                <strong>Action Locked:</strong> Please complete previous lessons or quiz before marking this as read.
                            </p>
                        </div>
                    )}
                    {/* <Button
                        variant="grn"
                        size="lg2"
                        onClick={handleNextNavigation}
                    >
                        Next Lesson
                    </Button> */}

                    {/* <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted/50">
                        <iframe
                            id="youtube-player"
                            src={`${getYouTubeEmbedUrl(topic.video)}?enablejsapi=1&modestbranding=1&rel=0`}
                            title={`YouTube player - ${currentLesson?.title}`}
                            className="h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div> */}
                    <div className="relative aspect-video w-full overflow-hidden rounded-md bg-muted/50 md:rounded-lg">
                        <iframe
                            src={getYouTubeEmbedUrl(topic.video)}
                            title={topic.title}
                            className="h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            referrerPolicy="strict-origin-when-cross-origin"
                        />
                    </div>

                    <div className="mt-8 space-y-6">
                        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                            {backToLessonUrl ? (
                                <Button variant="link" className="order-2 cursor-pointer text-sm md:order-1" asChild>
                                    <Link href={backToLessonUrl} className="flex items-center gap-1">
                                        <i className="bi bi-arrow-left"></i>
                                        Back to Lesson
                                    </Link>
                                </Button>
                            ) : (
                                <Button variant="link" className="order-2 cursor-pointer text-sm md:order-1">
                                    <i className="bi bi-arrow-left"></i>
                                    Back to Lesson
                                </Button>
                            )}
                            <div className="order-1 md:order-2">
                                {markStatus?.marked ? (
                                    <div className="flex flex-col gap-4 md:flex-row md:items-center">
                                        <span className="custom-border-secondry-2 order-2 flex h-12 items-center justify-center gap-2 rounded-lg px-4 font-semibold md:order-1">
                                            <CheckCircle className="size-5 text-[var(--wwf-primary)]" />
                                            Lesson Completed
                                        </span>
                                        <Button variant="grn" size="lg2" onClick={handleNextNavigation} disabled={!nextItem} className="order-1 md:order-2">
                                            {nextItem ? "Next Lesson" : "Course Completed"}
                                        </Button>
                                    </div>
                                ) : (
                                    <Button
                                        variant="grn"
                                        size="lg2"
                                        disabled={!isDataReady || markAsReadMutation.isPending || isSequentiallyLocked}
                                        onClick={() => markAsReadMutation.mutate()}
                                        className="mark-read-animation relative w-full md:w-auto"
                                    >
                                        <CheckCircle className="mt-1 mr-2 h-4 w-4" />
                                        {!isDataReady ? 'Validating...' : markAsReadMutation.isPending ? 'Updating...' : 'Mark as Complete'}
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                </main>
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
