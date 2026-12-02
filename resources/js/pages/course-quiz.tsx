import CourseAccordion from '@/components/CourseAccordion';
import Footer from '@/components/Footer';
import { HtmlContent } from '@/components/HtmlContent';
import { JumpingBarsLoader } from '@/components/loaders/JumpingBarsLoader';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import AppLayout from '@/layout/AppLayout';
import axios from '@/lib/api';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AlertTriangle, CheckCircle, ChevronDown, Eye, Menu, XCircle } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';

type QuizQuestion = {
    id: number;
    title: string;
    options: string[];
    correct: number;
};

export default function CourseQuizPage() {
    const quizStartTime = useRef<number>(Date.now());
    const [elapsedTime, setElapsedTime] = useState(0);
    const [showReview, setShowReview] = useState(false);
    const queryClient = useQueryClient();
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const user = useAuthStore((s) => s.user);
    const { lessonAlias } = usePage().props;

    // 1. Fetch Lesson/Topic Details
    const { data: topicData } = useQuery({
        queryKey: ['topic-details', lessonAlias],
        queryFn: async () => {
            const res = await axios.post('/get-lesson-details', { alias: lessonAlias });
            return res.data;
        },
        enabled: !!lessonAlias,
        refetchOnMount: 'always',
    });

    const {
        id: lessonId,
        catid: categoryId,
        title: title,
        course_title: course_title,
        metatitle: metatitle,
        metadescription: metadescription,
    } = topicData?.Data || {};

    // console.log('topicData', topicData);

    // 2. Check if Quiz is already done
    const { data: quizCheckData, isLoading: isCheckingQuiz } = useQuery({
        queryKey: ['check-quiz', user?.id, lessonId],
        enabled: !!user?.id && !!lessonId,
        queryFn: async () => {
            const res = await axios.post('/check-quize', {
                user_id: user!.id,
                lesson_id: lessonId!,
            });
            return res.data;
        },
    });

    const isQuizAlreadyCompleted = quizCheckData?.answered_question?.length > 0;

    const { data: backToLesson } = useQuery({
        queryKey: ['back-to-course-quize', lessonId],
        queryFn: async () => {
            const res = await axios.post('/back-to-course-quize', {
                lesson_id: lessonId,
            });
            return res.data;
        },
        enabled: !!lessonId,
    });

    // console.log('back-to-lesson', backToLesson);
    const backToLessonUrl = useMemo(() => {
        if (!backToLesson) return null;
        return `/${backToLesson?.Menu?.alias}/${backToLesson?.Course?.alias}`;
    }, [backToLesson]);

    // 3. Fetch Curriculum for "Next Lesson" navigation
    const { data: lessonsList } = useQuery({
        queryKey: ['lessons', categoryId],
        queryFn: async () => {
            const res = await axios.post('/get-lesson', { category: categoryId });
            return res.data.Data || [];
        },
        enabled: !!categoryId,
    });

    // const { data: topicsMap } = useQuery({
    //     queryKey: ['all-topics', categoryId, lessonsList?.length],
    //     enabled: !!lessonsList?.length,
    //     queryFn: async () => {
    //         const map: Record<number, any[]> = {};
    //         await Promise.all(
    //             lessonsList.map(async (lesson: any) => {
    //                 const res = await axios.post('/get-topic', {
    //                     lesson_id: lesson.id,
    //                     category: categoryId,
    //                 });
    //                 map[lesson.id] = res.data.Data || [];
    //             }),
    //         );
    //         return map;
    //     },
    // });
    const { data: topicsMap } = useQuery({
        queryKey: ['all-topics', categoryId],
        enabled: !!categoryId,
        queryFn: async () => {
            const res = await axios.post('/get-all-topics-for-course', {
                category: categoryId,
            });

            // Returns the pre-grouped data from your new Laravel endpoint
            return res.data.Data || {};
        },
    });

    // Calculate Next Item
    const nextItem = useMemo(() => {
        if (!lessonsList || !topicsMap || !lessonId) return null;

        const fullCurriculum: { type: 'topic' | 'quiz'; alias: string; id?: number }[] = [];

        lessonsList.forEach((lesson: any) => {
            // 1. Add topics
            const topics = topicsMap[lesson.id] || [];
            topics.forEach((t: any) => {
                fullCurriculum.push({ type: 'topic', alias: t.alias });
            });

            // 2. Add quiz if it exists
            if (!!lesson.has_quiz && lesson.has_quiz !== '0') {
                fullCurriculum.push({
                    type: 'quiz',
                    alias: lesson.alias,
                    id: lesson.id,
                });
            }
        });

        // Find where we are currently (on the quiz page)
        const currentIndex = fullCurriculum.findIndex((item) => item.type === 'quiz' && item.id === lessonId);

        if (currentIndex !== -1 && currentIndex < fullCurriculum.length - 1) {
            return fullCurriculum[currentIndex + 1];
        }
        return null;
    }, [lessonsList, topicsMap, lessonId]);

    // 4. Fetch Quiz Questions
    const { data, isLoading } = useQuery({
        queryKey: ['quiz', lessonId, categoryId],
        queryFn: async () => {
            const res = await axios.post('/get-quiz', { lesson_id: lessonId, category: categoryId });
            return res.data;
        },
        enabled: !!lessonId && !!categoryId,
    });

    const questions: QuizQuestion[] = useMemo(
        () =>
            data?.Data?.map((q: any) => ({
                id: q.id,
                title: q.question,
                options: [q.option_A, q.option_B, q.option_C, q.option_D],
                correct: q.answer.charCodeAt(0) - 65,
            })) ?? [],
        [data],
    );

    const [currentIndex, setCurrentIndex] = useState(0);
    const [selected, setSelected] = useState<number | null>(null);
    const [answers, setAnswers] = useState<(number | null)[]>([]);

    // const {
    //   data: parentData
    // } = useQuery({
    //   queryKey: ['content', categoryId],
    //   queryFn: () => contentByIdApi({ id: categoryId }),
    //   enabled: !!categoryId,
    // });

    const { data: enrollStatus } = useQuery({
        queryKey: ['enroll-check', user?.id, categoryId],
        queryFn: async () => {
            const res = await axios.post('/check-enroll-to-course', { user_id: user!.id, course_id: categoryId! });
            return res.data.status;
        },
        enabled: !!user?.id && !!categoryId,
    });

    const isEnrolled = useMemo(() => String(enrollStatus) === '1', [enrollStatus]);

    const { data: courseDetails } = useQuery({
        queryKey: ['enroll-course-details', user?.id, categoryId],
        queryFn: async () => {
            const res = await axios.post('/enroll-to-course-details', {
                user_id: user!.id,
                course_id: categoryId!,
            });
            return res.data;
        },
        enabled: !!user?.id && !!categoryId,
        refetchOnMount: 'always',
    });

    const lessons = courseDetails?.course?.[0]?.lessons ?? [];

    const isCourseCompleted = lessons.length > 0 && lessons.every((lesson: any) => lesson.progress_percentage === 100);

    const hasLowQuizScore = lessons.some((lesson: any) => lesson.quiz && lesson.quiz.total_question > 0 && lesson.quiz.percentage < 50);

    const isCourseFullyEligible = isCourseCompleted && !hasLowQuizScore;

    const isLastQuiz = isQuizAlreadyCompleted && !nextItem;

    const isPolicyPage = lessonAlias?.includes('child-safeguarding-policy');

    // const shouldRedirectToThankYou =
    //   isLastQuiz && isCourseFullyEligible;

    // 1. Strictly ensure ALL data is fully loaded to prevent flashing
    const isDataReady = !!courseDetails?.course?.[0]?.lessons && !!lessonsList && !!topicsMap && Object.keys(topicsMap).length === lessonsList.length;

    const isSequentiallyLocked = useMemo(() => {
        if (!isDataReady) return true;

        const completedTopics = new Set<number>();
        const completedQuizzes = new Set<number>();

        courseDetails.course[0].lessons.forEach((lesson: any) => {
            lesson.topics?.forEach((t: any) => {
                if (t.read_status === true || t.read_status === 1) completedTopics.add(Number(t.id));
            });
            if (lesson.quiz?.answered_question?.length > 0) {
                completedQuizzes.add(Number(lesson.lesson_id));
            }
        });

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
                    id: Number(lesson.id),
                    isCompleted: completedQuizzes.has(Number(lesson.id)),
                });
            }
        });

        // Step C: Find where the user currently is (QUIZ)
        const currentIndex = flatCurriculum.findIndex((item) => item.type === 'quiz' && item.id === Number(lessonId));

        if (currentIndex === -1) return true;

        // Step D: Check every single item BEFORE the current one
        for (let i = 0; i < currentIndex; i++) {
            if (!flatCurriculum[i].isCompleted) {
                return true;
            }
        }

        return false;
    }, [isDataReady, lessonsList, topicsMap, courseDetails, lessonId]);

    useEffect(() => {
        if (questions.length && answers.length === 0) {
            setAnswers(Array(questions.length).fill(null));
        }
    }, [questions.length, answers.length]);

    const current = questions[currentIndex];

    useEffect(() => {
        const interval = setInterval(() => {
            const seconds = Math.floor((Date.now() - quizStartTime.current) / 1000);
            setElapsedTime(seconds);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };

    const submitQuizMutation = useMutation({
        mutationFn: async () => {
            const totalTime = elapsedTime;
            const requests = questions.map((q, index) => {
                const selectedIndex = answers[index];
                return axios.post('/submit-quiz', {
                    user_id: user!.id,
                    course_id: categoryId!,
                    lesson_id: lessonId!,
                    question_id: q.id,
                    ans: String.fromCharCode(65 + selectedIndex!),
                    point: 0,
                    totaltime: totalTime,
                });
            });
            return Promise.all(requests);
        },
        onSuccess: () => {
            queryClient.setQueryData(['enroll-course-details', user?.id, lessonId], (old: any) => {
                if (!old?.course?.[0]?.lessons) return old;
                const newData = JSON.parse(JSON.stringify(old));
                newData.course[0].lessons.forEach((lesson: any) => {
                    lesson.topics?.forEach((t: any) => {
                        if (Number(t.id) === Number(lessonId)) t.read_status = true;
                    });
                });
                return newData;
            });
            // 🔥 CRITICAL: Refresh the status so the UI switches to "Completed"
            queryClient.invalidateQueries({ queryKey: ['check-quiz', user?.id, lessonId] });
            queryClient.invalidateQueries({ queryKey: ['lesson-complete-map', user?.id] });
            queryClient.invalidateQueries({ queryKey: ['enroll-course-details', user?.id, categoryId] });
            queryClient.invalidateQueries({ queryKey: ['lesson-complete', user?.id, categoryId] });
            queryClient.refetchQueries({ queryKey: ['total-enroll-to-course', user?.id] });
            queryClient.refetchQueries({ queryKey: ['hours-learned', user?.id] });
            queryClient.invalidateQueries({ queryKey: ['certificates', user?.id] });
        },
    });

    const isCourseFinished = isQuizAlreadyCompleted && !nextItem && isCourseFullyEligible;

    const handleRetakeQuiz = () => {
        // 1. Reset local quiz navigation and answers
        setCurrentIndex(0);
        setSelected(null);
        setAnswers(Array(questions.length).fill(null));

        // 2. Reset the timer
        quizStartTime.current = Date.now();
        setElapsedTime(0);

        // 3. Hide the review section if it was open
        setShowReview(false);

        // 4. IMPORTANT: We tell the UI to treat the quiz as "not completed"
        // by manually updating the cache or local state.
        // Since 'isQuizAlreadyCompleted' depends on 'quizCheckData',
        // we can temporarily override it or simply let the user re-take
        // and the final 'submit' will overwrite the old data in the DB.
        queryClient.setQueryData(['check-quiz', user?.id, lessonId], (old: any) => ({
            ...old,
            answered_question: [], // This forces the UI back to the Quiz Taking View
        }));
    };

    const reattemptMutation = useMutation({
        mutationFn: async () => {
            const res = await axios.post('/reattampt-quize', {
                user_id: user!.id,
                lesson_id: lessonId!,
            });
            return res.data;
        },
        onSuccess: (data) => {
            if (data.status === true || data.status === 'true' || data.success === true) {
                setIsDialogOpen(false);
                // 1. Reset local quiz navigation and answers
                setCurrentIndex(0);
                setSelected(null);
                setAnswers(Array(questions.length).fill(null));

                // 2. Reset the timer
                quizStartTime.current = Date.now();
                setElapsedTime(0);

                // 3. Hide the review section
                setShowReview(false);

                // 4. Reset the cache to force the UI back to the Quiz Taking View
                queryClient.setQueryData(['check-quiz', user?.id, lessonId], (old: any) => ({
                    ...old,
                    answered_question: [],
                }));
            }
        },
        onError: (error) => {
            console.error('Failed to re-attempt quiz:', error);
            // Optional: Add a toast notification here
        },
    });

    const handleSelect = (index: number) => setSelected(index);

    const handleSubmit = () => {
        if (selected === null) return;
        setAnswers((prev) => {
            const updated = [...prev];
            updated[currentIndex] = selected;
            return updated;
        });
        setSelected(null);
        if (currentIndex === questions.length - 1) {
            submitQuizMutation.mutate();
        } else {
            setCurrentIndex((prev) => prev + 1);
        }
    };

    const isLastQuestion = currentIndex === questions.length - 1;

    // if (isCheckingQuiz) return <div className="p-10 text-center"><BookLoader /></div>;
    if (isLoading && isCheckingQuiz)
        return (
            <div className="p-10 text-center">
                <JumpingBarsLoader />
            </div>
        );
    if (!isLoading && (!questions || questions.length === 0)) {
        return (
            <div className="flex min-h-[400px] flex-col items-center justify-center p-10 text-center">
                <div className="rounded-3xl border border-dashed border-gray-200 bg-gray-50 p-8">
                    <h3 className="text-xl font-medium text-gray-500">No quiz available for this lesson.</h3>
                    {backToLessonUrl && (
                        <Link href={backToLessonUrl}>
                            <Button variant="link" className="mt-2">
                                Return to Lesson
                            </Button>
                        </Link>
                    )}
                </div>
            </div>
        );
    }

    return (
        <>
            <Head>
                <title>{metatitle}</title>
                <meta name="description" content={metadescription} />
            </Head>
            <div className="bg-gradient-to-r from-[#eaf1f1] to-[#EFF2F9]">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="flex flex-col justify-center space-y-6 py-6 md:h-[140px] md:py-0">
                        {/* <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span className="hover:text-foreground cursor-pointer transition-colors">Home</span>
              <ChevronRight className="h-4 w-4" />
              <span className="text-foreground font-medium">Learn For Nature</span>
            </nav> */}

                        <div className="flex items-center justify-between">
                            <div className="space-y-0">
                                <p className="font-medium tracking-tight text-[var(--wwf-primary)] md:text-lg">{course_title}</p>
                                <div className="flex items-center space-x-3">
                                    <h2 className="font-wwf text-2xl md:text-4xl">Quiz: {title && title}</h2>
                                </div>
                            </div>
                            <DropdownMenu modal={false}>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="outline"
                                        className="h-10 min-w-max cursor-pointer justify-between rounded-full border-[var(--wwf-primary)] bg-transparent py-2 focus-visible:ring-0 md:h-12 md:px-6"
                                    >
                                        <Menu className="h-4 w-4" />
                                        <span className="hidden md:inline">Course Content</span>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent
                                    align="end"
                                    className="no-scrollbar h-[400px] w-[calc(100vw-2rem)] overflow-y-auto px-3 pt-6 sm:w-[450px] md:w-2xl"
                                >
                                    <h3 className="mb-5 text-lg font-medium md:text-xl">
                                        <i className="bi bi-book-half mr-2"></i>Course Curriculum
                                    </h3>
                                    <CourseAccordion courseId={categoryId} isEnrolled={isEnrolled} className="md:-mt-15" />
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                </div>
            </div>

            <section className="mx-auto max-w-5xl p-4 pt-8 pb-16 md:p-6 md:pt-16 md:pb-28">
                {isDataReady && isSequentiallyLocked && (
                    <div className="mb-4 flex animate-in items-center gap-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-base text-amber-800 fade-in slide-in-from-bottom-2">
                        <AlertTriangle className="size-5 shrink-0 text-amber-600" />
                        <p>
                            <strong>Quiz Locked:</strong> Please complete all previous lessons before taking this quiz.
                        </p>
                    </div>
                )}
                {/* <Button
          variant="grn"
          size="lg2"
          className="w-full md:w-auto rounded-full"
          onClick={() => nextItem && router.visit(nextItem.type === 'topic' ? `/topic/${nextItem.alias}` : `/quiz/${nextItem.alias}`)}
          disabled={!nextItem}
        >
          {nextItem ? "Next Lesson" : "Course Completed"}
        </Button> */}
                {isQuizAlreadyCompleted ? (
                    <div className="animate-in space-y-8 duration-500 fade-in">
                        {/* {isCourseFinished && (
              <div className="bg-white rounded-3xl shadow-2xl border-2 border-[var(--wwf-primary)] p-10 text-center mb-10 overflow-hidden relative">
                
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Trophy className="h-32 w-32 text-[var(--wwf-primary)]" />
                </div>

                <div className="relative z-10">
                  <div className="text-6xl mb-4">🎉</div>
                  <h2 className="text-3xl md:text-5xl font-wwf text-gray-900 mb-4">
                    Congratulations on completing the course!
                  </h2>
                  <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
                    You have successfully completed the course and assessment.
                    Your certificate is now available to download.
                  </p>

                  <Button
                    variant="grn"
                    size="lg2"
                    className="rounded-full px-10 h-16 text-xl font-wwf shadow-lg hover:scale-105 transition-transform"
                    onClick={() => {
                      console.log("Downloading certificate...");
                    }}
                  >
                    <FileDown className="mr-2 size-6" />
                    Download Certificate
                  </Button>
                </div>
              </div>
            )} */}

                        {/* REDESIGNED RESULT HEADER */}

                        {!nextItem && (
                            <div className="mb-8">
                                <h2 className="text-center font-medium ">
                                    <span className='text-[var(--wwf-secondry)]'>"</span>Thank you for joining us on this learning journey! We hope this course has inspired you to explore, observe, and
                                    contribute to citizen science. We look forward to seeing the projects and observations you undertake in the
                                    future.<span className='text-[var(--wwf-secondry)]'>"</span>
                                </h2>
                            </div>
                        )}

                        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl">
                            <div className="bg-[var(--wwf-primary)] p-8 text-center text-white">
                                <h2 className="mb-2 font-wwf text-4xl">Quiz Results</h2>
                                <div className="mt-4 text-6xl font-bold">{quizCheckData.percentage}%</div>
                                <p className="mt-2 opacity-90">Score achieved</p>
                            </div>

                            <div className="grid grid-cols-3 divide-x border-b">
                                <div className="p-6 text-center">
                                    <div className="text-sm font-semibold tracking-wider text-gray-500 uppercase">Total</div>
                                    <div className="text-2xl font-bold">{quizCheckData.total_question}</div>
                                </div>
                                <div className="p-6 text-center">
                                    <div className="text-sm font-semibold tracking-wider text-green-600 uppercase">Correct</div>
                                    <div className="text-2xl font-bold text-green-600">{quizCheckData.total_correct_answers}</div>
                                </div>
                                <div className="p-6 text-center">
                                    <div className="text-sm font-semibold tracking-wider text-red-600 uppercase">Wrong</div>
                                    <div className="text-2xl font-bold text-red-600">{quizCheckData.total_wrong_answers}</div>
                                </div>
                            </div>

                            <div className="flex flex-col items-center justify-center gap-4 p-8 md:flex-row">
                                {backToLessonUrl && (
                                    <Button variant="link" className="cursor-pointer text-sm" asChild>
                                        <Link href={backToLessonUrl} className="flex items-center gap-1">
                                            <i className="bi bi-arrow-left"></i>
                                            Back to Lesson
                                        </Link>
                                    </Button>
                                )}
                                <Button
                                    variant="outline"
                                    size="lg2"
                                    className="w-full rounded-full border-[var(--wwf-primary)] font-wwf text-xl text-[var(--wwf-primary)] md:w-auto"
                                    onClick={() => setShowReview(!showReview)}
                                >
                                    <Eye className="mt-0.5 mr-1 h-5 w-5" />
                                    {showReview ? 'Hide Review' : 'Review Answers'}
                                </Button>

                                {/* <Button
                  variant="outline"
                  size="lg2"
                  className="w-full md:w-auto rounded-full text-xl font-wwf border-orange-500 text-orange-600 hover:bg-orange-50"
                  onClick={() => reattemptMutation.mutate()}
                  disabled={reattemptMutation.isPending}
                >
                  {reattemptMutation.isPending ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-orange-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    <>
                      <i className="bi bi-arrow-counterclockwise mr-2"></i>
                      Retake Quiz
                    </>
                  )}
                </Button> */}
                                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                                    <DialogTrigger asChild>
                                        <Button
                                            variant="outline"
                                            size="lg2"
                                            className="w-full rounded-full border-orange-500 font-wwf text-xl text-orange-600 hover:bg-orange-50 md:w-auto"
                                        >
                                            <i className="bi bi-arrow-counterclockwise mr-2"></i>
                                            Retake Quiz
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent className="rounded-3xl sm:max-w-[425px]">
                                        <DialogHeader>
                                            <DialogTitle className="font-wwf text-2xl font-normal text-gray-800">Retake Quiz?</DialogTitle>
                                            <DialogDescription className="text-gray-600">
                                                This will clear your current progress and score for this lesson. You will need to complete all
                                                questions again to submit.
                                            </DialogDescription>
                                        </DialogHeader>
                                        <DialogFooter className="mt-4 flex flex-row gap-3">
                                            <Button
                                                variant="outline"
                                                onClick={() => setIsDialogOpen(false)}
                                                className="flex-1 rounded-full border-gray-300"
                                            >
                                                Cancel
                                            </Button>
                                            <Button
                                                variant="grn"
                                                className="flex-1 rounded-full bg-orange-600 hover:bg-orange-700"
                                                disabled={reattemptMutation.isPending}
                                                onClick={() => reattemptMutation.mutate()}
                                            >
                                                {reattemptMutation.isPending ? 'Resetting...' : 'Yes, Retake'}
                                            </Button>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>

                                <Button
                                    variant="grn"
                                    size="lg2"
                                    className="w-full rounded-full md:w-auto"
                                    onClick={() =>
                                        nextItem && router.visit(nextItem.type === 'topic' ? `/topic/${nextItem.alias}` : `/quiz/${nextItem.alias}`)
                                    }
                                    disabled={!nextItem}
                                >
                                    {nextItem ? 'Next Lesson' : 'Course Completed'}
                                </Button>
                            </div>
                        </div>

                        {/* Q&A REVIEW SECTION */}
                        {showReview && (
                            <div className="animate-in space-y-6 duration-300 slide-in-from-top-4">
                                <h3 className="flex items-center gap-2 font-wwf text-2xl">
                                    Detailed Review <ChevronDown className="h-6 w-6" />
                                </h3>
                                <div className="grid gap-6">
                                    {quizCheckData.answered_question.map((q: any, idx: number) => {
                                        const isCorrect = q.ans === q.answer;
                                        const getOptionText = (key: string) => q[`option_${key}`];

                                        return (
                                            <div key={idx} className="rounded-2xl border bg-white p-6 shadow-sm">
                                                <div className="mb-4 flex items-start justify-between gap-4">
                                                    {/* <h4 className="text-lg font-medium leading-tight">
                            <span className="text-gray-400 mr-2">{idx + 1}.</span> {q.question}
                          </h4> */}
                                                    <div className="flex items-start gap-2 text-xl leading-tight font-semibold text-gray-800">
                                                        <span>{idx + 1}.</span>
                                                        <HtmlContent
                                                            html={q.question}
                                                            className="[&_img]:mx-auto [&_img]:my-4 [&_img]:w-1/2 [&_img]:rounded-lg [&_img]:shadow-lg"
                                                        />
                                                    </div>
                                                    {isCorrect ? (
                                                        <div className="flex shrink-0 items-center rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-600">
                                                            <CheckCircle className="mr-1 h-3 w-3" /> CORRECT
                                                        </div>
                                                    ) : (
                                                        <div className="flex shrink-0 items-center rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600">
                                                            <XCircle className="mr-1 h-3 w-3" /> WRONG
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="mt-3 grid gap-3">
                                                    {['A', 'B', 'C', 'D'].map((optKey) => {
                                                        const optionText = getOptionText(optKey);

                                                        if (!optionText || optionText.trim() === '' || optionText === '<p></p>') {
                                                            return null;
                                                        }
                                                        const isUserSelection = q.ans === optKey;
                                                        const isRightAnswer = q.answer === optKey;

                                                        return (
                                                            <div
                                                                key={optKey}
                                                                className={cn(
                                                                    'flex items-center justify-between rounded-xl border p-4 text-sm',
                                                                    isUserSelection && !isRightAnswer && 'border-red-200 bg-red-50 text-red-900',
                                                                    isRightAnswer && 'border-green-200 bg-green-50 text-green-900',
                                                                    !isUserSelection && !isRightAnswer && 'border-gray-100 bg-gray-50 opacity-60',
                                                                )}
                                                            >
                                                                <span className="flex items-center gap-3">
                                                                    <span
                                                                        className={cn(
                                                                            'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border text-[10px] leading-0 font-bold',
                                                                            isRightAnswer
                                                                                ? 'border-[var(--wwf-primary)] bg-[var(--wwf-primary)] text-white'
                                                                                : 'bg-white text-slate-800',
                                                                        )}
                                                                    >
                                                                        {optKey}
                                                                    </span>
                                                                    <HtmlContent
                                                                        html={optionText}
                                                                        className="flex w-full items-center justify-between gap-4 [&_img]:size-20 md:[&_img]:size-30"
                                                                    />
                                                                </span>

                                                                {isUserSelection && (
                                                                    <span className="text-[10px] font-bold tracking-tighter uppercase opacity-70">
                                                                        Your Choice
                                                                    </span>
                                                                )}
                                                            </div>
                                                        );
                                                    })}
                                                </div>

                                                {/* {q.did_you_know && (
                          <div className="mt-4 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-xl text-sm italic text-blue-800">
                            <strong>Did you know?</strong> {q.did_you_know}
                          </div>
                        )} */}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    /* QUIZ TAKING VIEW */
                    <div className="flex flex-col gap-8">
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                {backToLessonUrl ? (
                                    <Link
                                        href={backToLessonUrl}
                                        className="flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-[var(--wwf-primary)]"
                                    >
                                        <i className="bi bi-arrow-left"></i>
                                        Back to Lesson
                                    </Link>
                                ) : (
                                    <div />
                                )}
                                <div className="flex items-center gap-4">
                                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold tracking-wider text-[var(--wwf-primary)] uppercase">
                                        Quiz Progress
                                    </span>
                                    <p className="font-mono text-sm font-semibold text-[var(--wwf-primary)]">{formatTime(elapsedTime)}</p>
                                </div>
                            </div>

                            {/* Modern Progress Bar */}
                            <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                                <div
                                    className="h-full bg-[var(--wwf-primary)] transition-all duration-500 ease-out"
                                    style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                                />
                            </div>

                            <div className="flex items-center justify-between text-xs font-medium tracking-widest text-gray-400 uppercase">
                                <span>Question {currentIndex + 1}</span>
                                <span>{questions.length - (currentIndex + 1)} Remaining</span>
                            </div>
                        </div>

                        <div className="font-wwf text-2xl leading-tight text-gray-800 md:text-3xl">
                            <HtmlContent
                                html={current?.title}
                                className="[&_img]:mx-auto [&_img]:my-6 [&_img]:w-full [&_img]:rounded-2xl [&_img]:shadow-lg md:[&_img]:w-1/2"
                            />
                        </div>

                        <fieldset className="grid w-full gap-4">
                            {current?.options.map((opt, idx) => {
                                if (!opt || opt.trim() === '' || opt === '<p></p>') return null;
                                const isSelected = selected === idx || (selected === null && answers[currentIndex] === idx);
                                return (
                                    <label
                                        key={idx}
                                        className={cn(
                                            'group relative flex cursor-pointer items-center justify-between rounded-xl border-2 p-2 transition-all duration-200 md:rounded-2xl md:p-5',
                                            isSelected
                                                ? 'scale-[1.01] transform border-[var(--wwf-primary)] bg-green-50/50 shadow-md'
                                                : 'border-gray-100 bg-white hover:border-gray-300 hover:bg-gray-50',
                                        )}
                                    >
                                        <div className="flex w-full items-center gap-5">
                                            <span
                                                className={cn(
                                                    'flex size-6 flex-shrink-0 items-center justify-center rounded-md border-2 font-medium transition-all md:size-10 md:rounded-xl md:font-bold',
                                                    isSelected
                                                        ? 'border-[var(--wwf-primary)] bg-[var(--wwf-primary)] text-white'
                                                        : 'border-gray-200 bg-gray-50 text-gray-400 group-hover:border-gray-300',
                                                )}
                                            >
                                                {String.fromCharCode(65 + idx)}
                                            </span>
                                            <div className="flex-1 font-medium text-gray-700 md:text-lg">
                                                <HtmlContent
                                                    html={opt}
                                                    className="flex w-full items-center justify-between gap-4 [&_img]:size-20 md:[&_img]:size-40"
                                                />
                                            </div>
                                        </div>

                                        {/* Visual Checkmark for selection */}
                                        {isSelected && (
                                            <div className="absolute right-6">
                                                <CheckCircle className="h-6 w-6 text-[var(--wwf-primary)]" />
                                            </div>
                                        )}

                                        <input
                                            type="radio"
                                            name={`q-${current?.id}`}
                                            className="sr-only"
                                            checked={isSelected}
                                            onChange={() => handleSelect(idx)}
                                        />
                                    </label>
                                );
                            })}
                        </fieldset>

                        <div className="mt-6 flex justify-end">
                            <Button
                                variant="grn"
                                size="lg2"
                                disabled={!isDataReady || selected === null || submitQuizMutation.isPending || isSequentiallyLocked}
                                onClick={handleSubmit}
                            >
                                {/* {submitQuizMutation.isPending ? "Submitting..." : isLastQuestion ? "Submit Quiz" : "Next"} */}
                                {!isDataReady
                                    ? 'Validating...'
                                    : submitQuizMutation.isPending
                                      ? 'Submitting...'
                                      : isLastQuestion
                                        ? 'Submit Quiz'
                                        : 'Next'}
                            </Button>
                        </div>
                    </div>
                )}
            </section>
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

CourseQuizPage.layout = (page: React.ReactNode) => <AppLayout children={page} />;
