import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import axios from '@/lib/api';
import { VITE_APP_URL } from '@/lib/app-url';
import { useAuthStore } from '@/store/authStore';
import { Head, Link, router } from '@inertiajs/react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Download, FileText, Loader2, Menu } from 'lucide-react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { toast } from 'sonner';
import CourseAccordion from './CourseAccordion';
type Uploaded = {
    file: File;
    url: string;
};

export function CourseHandoutPage({ topic }: { topic: any }) {
    const [uploaded, setUploaded] = useState<Uploaded | null>(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [dragActive, setDragActive] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [completed, setCompleted] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const startTimeRef = useRef<number>(Date.now());
    const queryClient = useQueryClient();

    const { executeRecaptcha } = useGoogleReCaptcha();

    const user = useAuthStore((s) => s.user);

    // const {
    //   data: parentData,
    //   isLoading
    // } = useQuery({
    //   queryKey: ['content', topic.catid],
    //   queryFn: () => contentByIdApi({ id: topic.catid }),
    //   enabled: !!topic.catid,
    // });

    // console.log("parentdata", parentData)

    console.log('topic', topic);

    // const courseName = parentData?.ContentData?.title;

    const { data: backToLesson } = useQuery({
        queryKey: ['back-to-lesson', topic.alias],
        queryFn: async () => {
            const res = await axios.post('/back-to-course-topic', {
                alias: topic.alias,
            });
            return res.data;
        },
        enabled: !!topic.alias,
    });

    // console.log("back-to-lesson", backToLesson)
    const backToLessonUrl = useMemo(() => {
        if (!backToLesson) return null;
        return `/${backToLesson?.Menu?.alias}/${backToLesson?.Course?.alias}`;
    }, [backToLesson]);

    const { data: markStatus, isLoading: checking } = useQuery({
        queryKey: ['mark-status', user?.id, topic.id],
        queryFn: () =>
            axios
                .post('/check-marked-as-read', {
                    user_id: user?.id,
                    topic_id: topic.id,
                })
                .then((res) => res.data),
        enabled: !!user?.id && !!topic?.id,
    });

    const markAsReadMutation = useMutation({
        mutationFn: () => {
            const totalSeconds = Math.floor((Date.now() - startTimeRef.current) / 1000);

            return axios.post('/mark-as-read', {
                user_id: user?.id,
                topic_id: topic.id,
                lesson_id: topic.lesson_id,
                read: 1,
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

            queryClient.invalidateQueries({
                queryKey: ['mark-status', user?.id, topic.id],
            });

            // 🔥 THIS is what updates CourseAccordion
            queryClient.invalidateQueries({
                queryKey: ['lesson-complete-map', user?.id],
            });

            // 🔥 And this (for LessonCompletionWrapper, if mounted)
            queryClient.invalidateQueries({
                queryKey: ['lesson-complete', user?.id, topic.lesson_id],
            });

            queryClient.refetchQueries({
                queryKey: ['total-enroll-to-course', user?.id],
            });

            queryClient.refetchQueries({ queryKey: ['hours-learned', user?.id] });
        },
    });

    const submitAssignmentMutation = useMutation({
        mutationFn: async ({ file, token }: { file: File; token: string }) => {
            const formData = new FormData();
            formData.append('user_id', user.id);
            formData.append('topic_id', topic.id);
            formData.append('assignment_file', file);

            formData.append('g-recaptcha-response', token);

            const statusValue = topic.auto_approved === '1' ? '1' : '0';
            formData.append('status', statusValue);

            return axios.post('/submit-assignment', formData, {
                onUploadProgress: (progressEvent) => {
                    const percentCompleted = Math.round((progressEvent.loaded * 100) / (progressEvent.total || 100));
                    setUploadProgress(percentCompleted);
                },
            });
        },
        onSuccess: () => {
            toast.success('Assignment uploaded successfully!');
            markAsReadMutation.mutate();
            setUploaded(null);
            // setTimeout(() => markAsReadMutation.mutate(), 600);
        },
        onError: (err: any) => {
            const errorMsg = err?.response?.data?.message || err?.message || 'Upload failed. Please try again.';
            const lowerMsg = errorMsg.toLowerCase();

            // Catch backend Captcha string errors
            if (lowerMsg.includes('recaptcha') || lowerMsg.includes('captcha') || lowerMsg.includes('bot')) {
                toast.error('Security Validation Failed. Please try again.');
            } else {
                toast.error(errorMsg);
            }
        },
    });

    const handleAssignmentSubmit = async () => {
        if (!uploaded) return;

        if (!executeRecaptcha) {
            toast.error('Security check is still loading. Please wait a moment and try again.');
            return;
        }

        try {
            // Fetch token for submitting an assignment
            const token = await executeRecaptcha('submit_assignment');
            if (!token) throw new Error('reCAPTCHA token missing');

            submitAssignmentMutation.mutate({ file: uploaded.file, token });
        } catch (error) {
            console.error('reCAPTCHA Error:', error);
            toast.error('Unable to verify security check. Please disable strict ad-blockers and try again.');
        }
    };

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

    // OPTIMIZATION: Robust type checking (handles "1" or 1)
    const isEnrolled = useMemo(() => String(enrollStatus) === '1', [enrollStatus]);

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
    //                 const res = await axios.post('/get-topic', {
    //                     lesson_id: lesson.id,
    //                     category: topic.catid,
    //                 });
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

    // const nextItem = useMemo(() => {
    //   if (!lessonsList || !topicsMap) return null;

    //   const fullCurriculum: { type: 'topic' | 'quiz'; alias: string; id?: number; lesson_id: number }[] = [];

    //   lessonsList.forEach((lesson: any) => {
    //     const topics = topicsMap[lesson.id] || [];
    //     topics.forEach((t: any) => {
    //       fullCurriculum.push({
    //         type: 'topic',
    //         alias: t.alias,
    //         id: t.id,
    //         lesson_id: lesson.id
    //       });
    //     });

    //     fullCurriculum.push({
    //       type: 'quiz',
    //       alias: lesson.alias,
    //       id: lesson.id,
    //       lesson_id: lesson.id
    //     });
    //   });

    //   const currentIndex = fullCurriculum.findIndex(item =>
    //     item.type === 'topic' && item.id === topic.id
    //   );

    //   if (currentIndex !== -1 && currentIndex < fullCurriculum.length - 1) {
    //     return fullCurriculum[currentIndex + 1];
    //   }
    //   return null;
    // }, [lessonsList, topicsMap, topic.id]);

    const isPolicyPage = topic.alias?.includes('child-safeguarding-policy');

    const nextItem = useMemo(() => {
        if (!lessonsList || !topicsMap) return null;

        const fullCurriculum: { type: 'topic' | 'quiz'; alias: string; id?: number }[] = [];

        lessonsList.forEach((lesson: any) => {
            // 1. Add all topics for this lesson
            const topics = topicsMap[lesson.id] || [];
            topics.forEach((t: any) => {
                fullCurriculum.push({
                    type: 'topic',
                    alias: t.alias,
                    id: t.id,
                });
            });

            // 2. Add the quiz ONLY if the lesson has one
            // Using truthy check !! to handle 1, "1", or true
            if (!!lesson.has_quiz && lesson.has_quiz !== '0') {
                fullCurriculum.push({
                    type: 'quiz',
                    alias: lesson.alias,
                    id: lesson.id, // We use lesson ID to identify the quiz entry
                });
            }
        });

        // Find where we are currently (on a topic page)
        const currentIndex = fullCurriculum.findIndex((item) => item.type === 'topic' && item.id === topic.id);

        // If found and there is a next item, return it
        if (currentIndex !== -1 && currentIndex < fullCurriculum.length - 1) {
            return fullCurriculum[currentIndex + 1];
        }
        return null;
    }, [lessonsList, topicsMap, topic.id]);

    const handleNextNavigation = () => {
        if (nextItem) {
            const url = nextItem.type === 'topic' ? `/topic/${nextItem.alias}` : `/quiz/${nextItem.alias}`;
            router.visit(url);
        }
    };

    // Restore completion status per session if desired
    useEffect(() => {
        const saved = typeof window !== 'undefined' ? window.localStorage.getItem('assignment-completed') : null;
        if (saved === 'true') setCompleted(true);
    }, []);

    // Revoke object URL on unmount / change
    useEffect(() => {
        return () => {
            if (uploaded?.url) URL.revokeObjectURL(uploaded.url);
        };
    }, [uploaded?.url]);

    const onFiles = useCallback(
        (files: FileList | null) => {
            setError(null);
            if (!files || files.length === 0) return;
            const file = files[0];
            if (file.type !== 'application/pdf') {
                setError('Please upload a valid PDF file.');
                return;
            }
            if (uploaded?.url) URL.revokeObjectURL(uploaded.url);
            const url = URL.createObjectURL(file);
            setUploaded({ file, url });
            setCompleted(false);
        },
        [uploaded?.url],
    );

    // const handleDrop = useCallback(
    //     (e: React.DragEvent<HTMLDivElement>) => {
    //         e.preventDefault();
    //         e.stopPropagation();
    //         setDragActive(false);
    //         onFiles(e.dataTransfer.files);
    //     },
    //     [onFiles],
    // );

    // const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    //     e.preventDefault();
    //     e.stopPropagation();
    //     setDragActive(true);
    // }, []);

    // const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    //     e.preventDefault();
    //     e.stopPropagation();
    //     setDragActive(false);
    // }, []);

    const onBrowseClick = useCallback(() => {
        inputRef.current?.click();
    }, []);

    const onInputChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            onFiles(e.target.files);
            // reset value so the same file can be selected again if needed
            if (inputRef.current) inputRef.current.value = '';
        },
        [onFiles],
    );

    // const onDownload = useCallback(() => {
    //     if (!uploaded) return;
    //     const a = document.createElement('a');
    //     a.href = uploaded.url;
    //     a.download = uploaded.file.name || 'assignment.pdf';
    //     document.body.appendChild(a);
    //     a.click();
    //     a.remove();
    // }, [uploaded]);

    // const onMarkComplete = useCallback(() => {
    //     setCompleted(true);
    //     if (typeof window !== 'undefined') {
    //         window.localStorage.setItem('assignment-completed', 'true');
    //     }
    // }, []);

    const onReset = useCallback(() => {
        if (uploaded?.url) URL.revokeObjectURL(uploaded.url);
        setUploaded(null);
        setError(null);
        setCompleted(false);
        if (typeof window !== 'undefined') {
            window.localStorage.removeItem('assignment-completed');
        }
    }, [uploaded?.url]);

    const dropClasses = useMemo(
        () =>
            cn(
                'rounded-lg border-2 border-dashed border-[var(--wwf-primary)] p-6 transition-colors',
                'bg-card text-foreground',
                dragActive ? 'border-[var(--wwf-secondary)] ring-2 ring-primary/30' : 'border-[var(--wwf-primary)]',
            ),
        [dragActive],
    );

    return (
        <>
            <Head>
                <title>{topic.metatitle}</title>
                <meta name="description" content={topic.metadescription} />
            </Head>
            {/* <HeaderStudent /> */}
            <div className="bg-gradient-to-r from-[#eaf1f1] to-[#EFF2F9]">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="flex h-full flex-col justify-center space-y-6 py-6 md:min-h-[140px] md:py-3">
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
                                    <h3 className="text-lg: mb-5 font-medium md:text-xl">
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

            <main className="mx-auto max-w-5xl space-y-6 px-4 pt-8 pb-16 md:pb-28">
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
                <div className="relative">
                    {/* <object
                        className="h-[400px] border md:h-[800px] mb-12"
                        data={topic.file.startsWith('http') ? topic.file : `${VITE_APP_URL}/${topic.file}`}
                        type="application/pdf"
                        width="100%"
                    >
                        <p>
                            Pdf Not Loading.{' '}
                            <a href={topic.file.startsWith('http') ? topic.file : `${VITE_APP_URL}/${topic.file}`}>Download the PDF</a>.
                        </p>
                    </object> */}
                    <iframe
                        className="mb-12 h-[400px] w-full border md:h-[800px]"
                        src={`https://academy.wwfindia.org/pdf-viewer?url=${encodeURIComponent(
                            topic.file.startsWith('http') ? topic.file : `${VITE_APP_URL}/${topic.file}`,
                        )}`}
                        title="PDF Viewer"
                    />
                    <span className="absolute right-4 bottom-4 flex size-10 items-center justify-center rounded-full bg-[var(--wwf-secondry)] text-white sm:hidden">
                        <a
                            href={topic.file.startsWith('http') ? topic.file : `${VITE_APP_URL}/${topic.file}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {' '}
                            <Download className="size-5" />
                        </a>
                    </span>
                </div>
                {topic?.assignments && topic?.assignments == '1' && (
                    <section className="pt-6">
                        <h3 className="mb-4 flex items-center gap-2 font-wwf text-2xl md:text-4xl">
                            <FileText className="mt-1.5 inline size-5 md:size-8" /> Assignment
                        </h3>
                        <div className="w-full">
                            <Card className={cn('transition-all', markStatus?.marked && 'py-6')}>
                                <CardHeader>
                                    <CardTitle className="text-lg md:text-xl">
                                        {markStatus?.marked ? 'Assignment Status' : 'Upload Assignment'}
                                    </CardTitle>
                                </CardHeader>
                                {/* <CardContent>
                                    <Suspense fallback={<div className="text-sm text-muted-foreground">Loading uploader…</div>}>
                                        <div className="space-y-6">
                                            {!markStatus?.marked && (
                                                <Input
                                                    ref={inputRef}
                                                    id="pdf-input"
                                                    type="file"
                                                    accept="application/pdf"
                                                    className="sr-only"
                                                    onChange={onInputChange}
                                                />
                                            )}

                                            <div className={cn(dropClasses, markStatus?.marked && 'cursor-not-allowed border-gray-300 bg-gray-50')}>
                                                <div className="flex flex-col items-center justify-center gap-3 text-center">
                                                    <div className="text-sm text-muted-foreground">
                                                        {markStatus?.marked
                                                            ? 'This assignment has been finalized'
                                                            : 'Drag and drop your PDF here, or'}
                                                    </div>

                                                    {markStatus?.marked ? (
                                                        <div className="flex flex-col items-center gap-2 py-2">
                                                            <div className="rounded-full bg-[var(--wwf-primary)]/10 p-3">
                                                                <CheckCircle className="size-6 text-[var(--wwf-primary)]" />
                                                            </div>
                                                            <span className="text-sm font-bold tracking-wider text-[var(--wwf-primary)] uppercase">
                                                                Already Submitted
                                                            </span>
                                                        </div>
                                                    ) : (
                                                        <Button variant="orgOutline" size="lg2" onClick={onBrowseClick}>
                                                            Browse PDF
                                                        </Button>
                                                    )}

                                                    <div className="text-xs text-muted-foreground">
                                                        {!markStatus?.marked && 'Only PDF files are supported'}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between gap-3">
                                                <span className="max-w-[200px] truncate px-1 text-sm text-gray-800 md:max-w-none md:px-4">
                                                    {!markStatus?.marked && (uploaded ? `Pdf Name: ${uploaded.file.name}` : 'No PDF uploaded yet')}
                                                </span>

                                                {!markStatus?.marked && (uploaded || completed) && (
                                                    <Button variant="secondary" size="sm" onClick={onReset}>
                                                        Reset
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </Suspense>
                                </CardContent> */}
                                <CardContent>
                                    <Suspense fallback={<div className="text-sm text-muted-foreground">Loading uploader…</div>}>
                                        <div className="space-y-6">
                                            <AnimatePresence mode="wait">
                                                {/* --- UPLOADING STATE: Inline Progress & Toast --- */}
                                                {submitAssignmentMutation.isPending || markAsReadMutation.isPending ? (
                                                    <motion.div
                                                        key="loading-ui"
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, scale: 0.95 }}
                                                        className="flex flex-col items-center justify-center space-y-4 py-10"
                                                    >
                                                        {/* The "Toast" Message */}
                                                        <div className="flex items-center gap-2 rounded-full border border-[var(--wwf-primary)]/20 bg-[var(--wwf-primary)]/10 px-4 py-2 text-[var(--wwf-primary)] shadow-sm">
                                                            <Loader2 className="size-4 animate-spin" />
                                                            <span className="text-xs font-semibold tracking-wider uppercase">
                                                                {uploadProgress < 100 ? 'Uploading Assignment...' : 'Processing Record...'}
                                                            </span>
                                                        </div>

                                                        {/* Premium Slim Progress Bar */}
                                                        <div className="w-full max-w-xs space-y-2">
                                                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100 shadow-inner">
                                                                <motion.div
                                                                    className="h-full bg-[var(--wwf-primary)]"
                                                                    initial={{ width: 0 }}
                                                                    animate={{ width: `${uploadProgress}%` }}
                                                                    transition={{ ease: 'easeOut' }}
                                                                />
                                                            </div>
                                                            <div className="flex justify-between text-[10px] font-bold tracking-tighter text-gray-400 uppercase">
                                                                <span>Status</span>
                                                                <span>{uploadProgress}%</span>
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                ) : (
                                                    /* --- IDLE/COMPLETED STATE: Original Dropzone --- */
                                                    <motion.div key="idle-ui" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                                        {/* {!markStatus?.marked && ( */}
                                                        <Input
                                                            ref={inputRef}
                                                            id="pdf-input"
                                                            type="file"
                                                            accept="application/pdf"
                                                            className="sr-only"
                                                            onChange={onInputChange}
                                                        />
                                                        {/* )} */}

                                                        {/* <div
                                                            className={cn(
                                                                dropClasses,
                                                                markStatus?.marked && 'cursor-not-allowed border-gray-300 bg-gray-50',
                                                            )}
                                                        > */}
                                                        <div
                                                            className={cn(
                                                                dropClasses,
                                                                markStatus?.marked && !uploaded && 'cursor-not-allowed border-gray-300 bg-gray-50',
                                                            )}
                                                        >
                                                            {/* <div className="flex flex-col items-center justify-center gap-3 text-center">
                                                                {markStatus?.marked ? (
                                                                    <div className="flex animate-in flex-col items-center gap-2 py-2 duration-300 zoom-in">
                                                                        <div className="rounded-full bg-[var(--wwf-primary)]/10 p-3">
                                                                            <CheckCircle className="size-6 text-[var(--wwf-primary)]" />
                                                                        </div>
                                                                        <span className="text-sm font-bold tracking-wider text-[var(--wwf-primary)] uppercase">
                                                                            Already Submitted
                                                                        </span>
                                                                        <p className='mb-4'>Check you Uploaded Assignment on Your Dashboard</p>
                                                                    </div>
                                                                ) : (
                                                                    <>
                                                                        <div className="text-sm text-muted-foreground">
                                                                            Drag and drop your PDF here, or
                                                                        </div>
                                                                        <Button
                                                                            variant="orgOutline"
                                                                            size="lg2"
                                                                            onClick={onBrowseClick}
                                                                            className="transition-transform hover:scale-105"
                                                                        >
                                                                            Browse PDF
                                                                        </Button>
                                                                        <div className="text-xs text-muted-foreground">
                                                                            Only PDF files are supported
                                                                        </div>
                                                                    </>
                                                                )}
                                                            </div> */}
                                                            <div className="flex flex-col items-center justify-center gap-3 text-center">
                                                                {markStatus?.marked && !uploaded ? (
                                                                    <div className="flex animate-in flex-col items-center gap-2 py-2 duration-300 zoom-in">
                                                                        <div className="rounded-full bg-[var(--wwf-primary)]/10 p-3">
                                                                            <CheckCircle className="size-6 text-[var(--wwf-primary)]" />
                                                                        </div>
                                                                        <span className="text-sm font-bold tracking-wider text-[var(--wwf-primary)] uppercase">
                                                                            Already Submitted
                                                                        </span>
                                                                        <p className="mb-6">Check your Uploaded Assignment on Your Dashboard</p>

                                                                        {/* 3. Add a Re-upload trigger button */}
                                                                        <Button
                                                                            variant="orgOutline"
                                                                            size="lg"
                                                                            onClick={onBrowseClick}
                                                                            className="pb-[4px]"
                                                                        >
                                                                            Re-upload Assignment
                                                                        </Button>
                                                                    </div>
                                                                ) : (
                                                                    <>
                                                                        <div className="text-sm text-muted-foreground">
                                                                            Drag and drop your PDF here, or
                                                                        </div>
                                                                        <Button
                                                                            variant="orgOutline"
                                                                            size="lg2"
                                                                            onClick={onBrowseClick}
                                                                            className="transition-transform hover:scale-105"
                                                                        >
                                                                            Browse PDF
                                                                        </Button>
                                                                        <div className="text-xs text-muted-foreground">
                                                                            Only PDF files are supported
                                                                        </div>
                                                                    </>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>

                                            {/* File Info Footer */}
                                            {/* {!submitAssignmentMutation.isPending && !markAsReadMutation.isPending && (
                                                <div className="flex items-center justify-between gap-3 border-t pt-4">
                                                    <span className="max-w-[200px] truncate px-1 text-xs font-medium text-gray-500 md:max-w-none">
                                                        {!markStatus?.marked && (uploaded ? `Selected: ${uploaded.file.name}` : 'Ready for upload')}
                                                    </span>
                                                    {!markStatus?.marked && (uploaded || completed) && (
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={onReset}
                                                            className="text-xs transition-colors hover:bg-red-50 hover:text-red-600"
                                                        >
                                                            Remove File
                                                        </Button>
                                                    )}
                                                </div>
                                            )} */}
                                            {!submitAssignmentMutation.isPending && !markAsReadMutation.isPending && (
                                                <div className="flex items-center justify-between gap-3 border-t pt-4">
                                                    <span className="max-w-[200px] truncate px-1 text-xs font-medium text-gray-500 md:max-w-none">
                                                        {uploaded
                                                            ? `Selected: ${uploaded.file.name}`
                                                            : markStatus?.marked
                                                              ? 'Previously uploaded'
                                                              : 'Ready for upload'}
                                                    </span>
                                                    {uploaded && (
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={onReset}
                                                            className="text-xs transition-colors hover:bg-red-50 hover:text-red-600"
                                                        >
                                                            Remove File
                                                        </Button>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </Suspense>
                                </CardContent>
                            </Card>
                        </div>
                    </section>
                )}
                <div className="mt-4 space-y-6 md:mt-8">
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
                            <AnimatePresence mode="wait">
                                {!(submitAssignmentMutation.isPending || markAsReadMutation.isPending) &&
                                    (markStatus?.marked && !uploaded ? (
                                        /* If completed AND no new file is queued, show Next button */
                                        <motion.div
                                            key="next"
                                            initial={{ opacity: 0, x: 10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="flex flex-col gap-4 md:flex-row md:items-center"
                                        >
                                            <span className="custom-border-secondry-2 order-2 flex h-12 items-center justify-center gap-2 rounded-lg px-4 font-semibold md:order-1">
                                                <CheckCircle className="size-5 text-[var(--wwf-primary)]" />
                                                Lesson Completed
                                            </span>
                                            <Button variant="orgOutline" size="lg2" asChild className="hidden sm:inline-flex">
                                                <a
                                                    href={topic.file.startsWith('http') ? topic.file : `${VITE_APP_URL}/${topic.file}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    {' '}
                                                    <Download className="mt-1 size-5" />
                                                    Download Pdf
                                                </a>
                                            </Button>
                                            <Button
                                                variant="grn"
                                                size="lg2"
                                                onClick={handleNextNavigation}
                                                disabled={!nextItem}
                                                className="order-1 md:order-2"
                                            >
                                                {nextItem ? 'Next Lesson' : 'Course Completed'}
                                            </Button>
                                        </motion.div>
                                    ) : (
                                        /* If not completed OR user is re-uploading, show the action button */
                                        <motion.div
                                            key="action"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="flex flex-col gap-4 md:flex-row md:items-center"
                                        >
                                            <Button variant="orgOutline" size="lg2" asChild className="hidden sm:inline-flex">
                                                <a
                                                    href={topic.file.startsWith('http') ? topic.file : `${VITE_APP_URL}/${topic.file}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    {' '}
                                                    <Download className="mt-1 size-5" />
                                                    Download Pdf
                                                </a>
                                            </Button>
                                            <Button
                                                variant="grn"
                                                size="lg2"
                                                disabled={
                                                    !isDataReady ||
                                                    (topic.assignments === '1' && !uploaded) ||
                                                    isSequentiallyLocked ||
                                                    !executeRecaptcha
                                                }
                                                onClick={() => {
                                                    if (topic.assignments === '1') {
                                                        handleAssignmentSubmit();
                                                    } else {
                                                        markAsReadMutation.mutate();
                                                    }
                                                }}
                                                className="mark-read-animation relative w-full md:w-auto"
                                            >
                                                {/* Spinner for any active process */}
                                                {(submitAssignmentMutation.isPending || markAsReadMutation.isPending) && (
                                                    <Loader2 className="mr-2 size-4 animate-spin" />
                                                )}

                                                {/* Text States */}
                                                <span>
                                                    {!isDataReady
                                                        ? 'Validating...'
                                                        : markAsReadMutation.isPending
                                                          ? 'Updating...'
                                                          : submitAssignmentMutation.isPending
                                                            ? 'Uploading...'
                                                            : topic.assignments === '1'
                                                              ? markStatus?.marked
                                                                  ? 'Submit New Assignment'
                                                                  : 'Upload Assignment'
                                                              : 'Mark as Complete'}
                                                </span>
                                            </Button>
                                        </motion.div>
                                    ))}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </main>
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
