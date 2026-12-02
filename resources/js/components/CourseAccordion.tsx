import { useLesson } from '@/hooks/useContent';
import axios from '@/lib/api';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import { Link, usePage } from '@inertiajs/react';
import { useQuery } from '@tanstack/react-query';
import { Check, ChevronDown, FileText, HelpCircle, Lock, Paperclip, Play, Puzzle } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';

import DOMPurify from 'dompurify';
import parse from 'html-react-parser';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';

const decodeHTMLEntities = (html: any) => {
    // Safety check for Server-Side Rendering (e.g., Next.js)
    if (typeof window === 'undefined') return html;

    const textarea = document.createElement('textarea');
    textarea.innerHTML = html;
    return textarea.value;
};

const ProgressCircle = ({ progress }: { progress: number }) => {
    const radius = 11;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (Math.min(progress, 100) / 100) * circumference;

    const isComplete = progress >= 100;

    return (
        <div className="relative mr-3 h-7 w-7">
            <svg className="h-7 w-7 -rotate-90 transform" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r={radius} stroke="#e5e7eb" strokeWidth="2" fill="none" />
                <circle
                    cx="12"
                    cy="12"
                    r={radius}
                    stroke="#22c55e"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className="transition-all duration-300 ease-in-out"
                />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
                {isComplete ? (
                    <div className="flex h-5 w-5 items-center justify-center">
                        <Check className="h-4 w-4 text-[#22c55e]" strokeWidth={3} />
                    </div>
                ) : (
                    <div className="h-5 w-5 rounded-full bg-white" />
                )}
            </div>
        </div>
    );
};

const LessonIcon = ({ completed }: { completed: boolean }) => {
    if (completed) {
        return (
            <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-green-500">
                <Check className="h-3 w-3 text-white" />
            </div>
        );
    }
    return <div className="custom-border-slate-300 h-5 w-5 flex-shrink-0 rounded-full border-2 border-gray-300 bg-white" />;
};

interface CourseAccordionProps {
    className?: string;
    courseId: string;
    isEnrolled?: boolean;
}

export default function CourseAccordion({ className, courseId, isEnrolled }: CourseAccordionProps) {
    const [expandedItems, setExpandedItems] = useState<string[]>([]);
    const [isAllExpanded, setIsAllExpanded] = useState(false);
    const { user } = useAuthStore();
    const isAuthenticated = !!user;
    const page = usePage();

    const [openId, setOpenId] = useState<string | null>(null);

    const topicAlias = page.props.topicAlias as string | undefined;
    const lessonAlias = page.props.lessonAlias as string | undefined;
    const activeAlias = lessonAlias ?? topicAlias;

    // Fetch Curriculum Structure (Always works, even for guests)
    const { data: lessonsList } = useLesson(courseId);
    const lessonsListData = lessonsList?.Data || [];

    const { data: topicsMap = {} } = useQuery({
        queryKey: ['lesson-topics', courseId, lessonsListData?.map((l: any) => l.id)],
        enabled: !!lessonsListData?.length && !!courseId,
        queryFn: async () => {
            const map: Record<number, any[]> = {};
            await Promise.all(
                lessonsListData.map(async (lesson: any) => {
                    const res = await axios.post('/get-topic', {
                        lesson_id: lesson.id,
                        category: courseId,
                    });
                    map[lesson.id] = res.data.Data || [];
                }),
            );
            return map;
        },
    });

    // Fetch Completion Data (Only if user is logged in)
    const { data: lessonCompletionMap = {} } = useQuery({
        queryKey: ['lesson-complete-map', user?.id, lessonsListData?.map((l: any) => l.id)],
        enabled: !!user?.id && !!lessonsListData?.length,
        refetchOnMount: true,
        queryFn: async () => {
            const result: Record<number, any> = {};
            await Promise.all(
                lessonsListData.map(async (lesson: any) => {
                    const res = await axios.post('/lesson-complete', {
                        user_id: user!.id,
                        lesson_id: lesson.id,
                    });
                    result[lesson.id] = res.data;
                }),
            );
            return result;
        },
    });

    const getLessonProgress = (lessonId: number) => lessonCompletionMap?.[lessonId]?.percentage ?? 0;

    const getCompletedTopicSet = (lessonId: number) => new Set<number>(lessonCompletionMap?.[lessonId]?.readtopic?.map((t: any) => t.topic_id) ?? []);

    // 🔹 Strict Sequential Validation Engine
    const unlockMap = useMemo(() => {
        const topicsSet = new Set<number>();
        const quizzesSet = new Set<number>();

        if (!lessonsListData.length) return { topics: topicsSet, quizzes: quizzesSet };

        let isPreviousCompleted = true;

        lessonsListData.forEach((lesson: any) => {
            const topics = topicsMap[lesson.id] || [];
            const completedTopicIds = getCompletedTopicSet(lesson.id);

            topics.forEach((topic: any) => {
                if (isPreviousCompleted) topicsSet.add(topic.id);

                // Next item ONLY unlocks if the current sequence chain is unbroken AND this topic is read
                isPreviousCompleted = isPreviousCompleted && completedTopicIds.has(topic.id);
            });

            if (lesson.has_quiz && lesson.has_quiz !== '0') {
                if (isPreviousCompleted) quizzesSet.add(lesson.id);

                const lessonProgress = lessonCompletionMap?.[lesson.id]?.percentage ?? 0;
                isPreviousCompleted = isPreviousCompleted && lessonProgress >= 100;
            }
        });

        return { topics: topicsSet, quizzes: quizzesSet };
    }, [lessonsListData, topicsMap, lessonCompletionMap]);

    const accessState = useMemo(() => {
        if (!isAuthenticated) return 'guest';
        return isEnrolled ? 'enrolled' : 'not_enrolled';
    }, [isAuthenticated, isEnrolled]);

    const isCourseLocked = accessState !== 'enrolled';

    const courseTooltipText = accessState === 'guest' ? 'Login to access lessons' : 'Enroll to unlock full course';

    useEffect(() => {
        if (!activeAlias || !topicsMap || !lessonsListData) return;

        for (const lesson of lessonsListData) {
            const topics = topicsMap[lesson.id] || [];
            const topicMatch = topics.find((t: any) => t.alias === activeAlias);
            const quizMatch = lesson.alias === activeAlias;

            if (topicMatch || quizMatch) {
                if (!expandedItems.includes(lesson.id)) {
                    setExpandedItems([lesson.id]);
                    setIsAllExpanded(false);
                }
                break;
            }
        }
    }, [activeAlias, topicsMap, lessonsListData]);

    const toggleExpandAll = () => {
        if (isAllExpanded) {
            setExpandedItems([]);
            setIsAllExpanded(false);
        } else {
            setExpandedItems(lessonsListData.map((section: any) => section.id));
            setIsAllExpanded(true);
        }
    };

    const handleValueChange = (value: string[]) => {
        if (!isAllExpanded && value.length > 1) {
            const latestValue = value[value.length - 1];
            setExpandedItems([latestValue]);
        } else {
            setExpandedItems(value);
            setIsAllExpanded(value.length === (lessonsListData?.length || 0));
        }
    };

    return (
        <div className={cn('mx-auto flex w-full max-w-4xl flex-col md:-mt-20', className)}>
            <div className="mb-12 ml-auto hidden md:block">
                <button onClick={toggleExpandAll} className="flex items-center gap-2 rounded-full bg-black px-4 py-2 text-white">
                    <span>{isAllExpanded ? 'Collapse all' : 'Expand all'}</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${isAllExpanded ? 'rotate-180' : ''}`} />
                </button>
            </div>

            <Accordion type="multiple" value={expandedItems} onValueChange={handleValueChange} className="space-y-4">
                {lessonsListData?.map((section: any) => {
                    const description = section.article_description;

                    // 2. Clean Validation Logic
                    const hasContent = description && description !== '#' && description.trim() !== '';

                    // 3. Sanitize and Parse
                    const renderDescription = () => {
                        if (!hasContent) return null;

                        // Decode the entities first
                        const decodedDescription = decodeHTMLEntities(description);

                        // Sanitize the decoded string
                        const cleanHtml = DOMPurify.sanitize(decodedDescription, {
                            FORBID_ATTR: ['class', 'style'],
                        });

                        // Parse to React elements
                        return parse(cleanHtml);
                    };
                    return (
                        <AccordionItem
                            key={section.id}
                            value={section.id}
                            className="overflow-hidden rounded-lg border border-gray-200 bg-white last:border-b-1"
                        >
                            <Tooltip
                                open={openId === section.id}
                                onOpenChange={(val) => {
                                    if (!val) setOpenId(null);
                                }}
                                delayDuration={0}
                            >
                                <TooltipTrigger asChild>
                                    <div
                                        className="w-full"
                                        onClick={() => {
                                            if (isCourseLocked) {
                                                setOpenId((prev) => (prev === section.id ? null : section.id));
                                            }
                                        }}
                                    >
                                        <AccordionTrigger
                                            className={cn(
                                                'cursor-pointer items-center border-none bg-gray-50 px-2 py-3 md:px-5 md:py-6 [&>svg]:size-5 [&>svg]:rounded-full [&>svg]:bg-[#333333] [&>svg]:stroke-white [&>svg]:p-1 md:[&>svg]:size-7 [&[data-state=open]]:bg-gray-50',
                                            )}
                                        >
                                            <div className="flex w-full flex-col items-start justify-between sm:flex-row sm:items-center">
                                                <div className="flex w-full flex-1 items-center">
                                                    {isCourseLocked ? (
                                                        <div className="relative mr-3 flex size-6 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white p-1 md:size-8 md:p-1.5">
                                                            <Lock className="text-[var(--wwf-secondry)]" />
                                                        </div>
                                                    ) : (
                                                        <ProgressCircle progress={getLessonProgress(section.id)} />
                                                    )}
                                                    <div className="flex w-full items-center justify-between">
                                                        <div className="flex w-full flex-col items-start gap-1">
                                                            <h5 className="m-0 flex items-center gap-2 text-gray-900 sm:text-lg">{section.title}</h5>
                                                            <div className="flex items-center gap-6 text-sm md:text-base">
                                                                <span className="font-medium text-black">
                                                                    <span className="font-bold">{topicsMap[section.id]?.length || 0} topics</span>{' '}
                                                                    {section.has_quiz && '• 1 quiz'}
                                                                </span>
                                                            </div>
                                                        </div>
                                                        {hasContent && (
                                                            <Dialog>
                                                                <DialogTrigger asChild>
                                                                    <Button variant="link" size="sm" className="hover:no-underline">
                                                                        View Detail
                                                                    </Button>
                                                                </DialogTrigger>
                                                                <DialogContent className="gap-0 bg-white p-0 sm:max-w-2xl dark:bg-slate-950">
                                                                    <DialogHeader className="border-b border-slate-100 bg-slate-50/50 px-6 py-4 dark:border-slate-800 dark:bg-slate-900/50">
                                                                        <DialogTitle className="text-lg font-bold tracking-tight">
                                                                            {section.title}
                                                                        </DialogTitle>
                                                                    </DialogHeader>

                                                                    <div className="max-h-[65vh] overflow-y-auto p-8">
                                                                        <article className="[&_a]:text-blue-600 [&_a]:underline [&_h1]:mb-4 [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_img]:my-4 [&_img]:rounded-lg [&_li]:mb-1 [&_ol]:mb-4 [&_ol]:ml-6 [&_ol]:list-decimal [&_p]:mb-4 [&_strong]:font-semibold [&_ul]:mb-4 [&_ul]:ml-6 [&_ul]:list-disc">
                                                                            {renderDescription()}
                                                                        </article>
                                                                    </div>

                                                                    <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-4 dark:border-slate-800">
                                                                        <DialogTrigger asChild>
                                                                            <Button variant="outline" className="cursor-pointer">
                                                                                Close
                                                                            </Button>
                                                                        </DialogTrigger>
                                                                    </div>
                                                                </DialogContent>
                                                            </Dialog>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </AccordionTrigger>
                                    </div>
                                </TooltipTrigger>
                                {isCourseLocked && (
                                    <TooltipContent className="bg-gray-800 text-center text-sm text-white shadow-xl [&_svg]:bg-gray-800 [&_svg]:fill-gray-800">
                                        You don't currently have access to this content. <br />
                                        {courseTooltipText}
                                    </TooltipContent>
                                )}
                            </Tooltip>

                            <AccordionContent className="border-t border-gray-200 p-0">
                                <div className="border-b border-gray-200 bg-gray-100 px-5 py-4">
                                    <h5 className="mb-2 text-lg font-medium text-gray-900">Lesson Content</h5>
                                    <div className="flex items-center justify-between gap-4 text-sm text-gray-700">
                                        <div className="flex-1">
                                            <div className="h-2.5 overflow-hidden rounded-full bg-gray-300">
                                                <div
                                                    className="h-full rounded-full bg-green-500 transition-all duration-300"
                                                    style={{
                                                        width: isCourseLocked ? `0%` : `${getLessonProgress(section.id)}%`,
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <span>{isCourseLocked ? 'Locked' : `${getLessonProgress(section.id)}% completed`}</span>
                                    </div>
                                </div>

                                <LessonCompletionWrapper
                                    section={section}
                                    topics={topicsMap[section.id] || []}
                                    courseLocked={isCourseLocked}
                                    courseTooltipText={courseTooltipText}
                                    activeAlias={activeAlias}
                                    lessonAlias={lessonAlias}
                                    completedTopicSet={getCompletedTopicSet(section.id)}
                                    unlockMap={unlockMap}
                                />
                            </AccordionContent>
                        </AccordionItem>
                    );
                })}
            </Accordion>
        </div>
    );
}

function LessonCompletionWrapper({ section, topics, courseLocked, courseTooltipText, activeAlias, lessonAlias, completedTopicSet, unlockMap }: any) {
    const [openId, setOpenId] = useState<string | null>(null);
    return (
        <>
            {/* TOPICS */}
            {topics.map((topic: any) => {
                const isActiveTopic = topic.alias === activeAlias;
                const isTopicSequentiallyLocked = !unlockMap.topics.has(topic.id);
                const isItemLocked = courseLocked || isTopicSequentiallyLocked;

                const ContentWrapper = isItemLocked ? 'div' : Link;

                // Ensure undefined alias doesn't crash the URL routing
                const safeHref = topic.alias ? `/topic/${topic.alias}` : '#';

                const wrapperProps: any = {
                    key: topic.id,
                    className: cn(
                        'group flex items-center gap-4 border-b px-5 py-5 transition-colors',
                        isActiveTopic && !isItemLocked ? 'bg-green-50 font-semibold' : 'hover:bg-gray-50',
                        // You can uncomment the line below if you ever want sequentially locked items to look grayed out
                        // isItemLocked && !courseLocked && "opacity-60 cursor-not-allowed"
                    ),
                    ...(!isItemLocked ? { href: safeHref } : {}),
                };

                let currentTooltipText = courseTooltipText;
                if (!courseLocked && isTopicSequentiallyLocked) {
                    currentTooltipText = 'Complete previous content to unlock';
                }

                return (
                    <Tooltip
                        key={topic.id}
                        open={openId === topic.id}
                        onOpenChange={(val) => {
                            if (!val) setOpenId(null);
                        }}
                        delayDuration={0}
                    >
                        <TooltipTrigger asChild>
                            <ContentWrapper
                                {...wrapperProps}
                                onClick={(e: any) => {
                                    if (isItemLocked) {
                                        e.preventDefault(); // stop navigation
                                        setOpenId((prev) => (prev === topic.id ? null : topic.id));
                                    }
                                }}
                            >
                                <LessonIcon completed={completedTopicSet.has(topic.id)} />

                                <div className="flex flex-1 items-center justify-between text-sm text-black no-underline group-hover:text-blue-600">
                                    <span>{topic.title}</span>
                                    <div className="flex items-center gap-2">
                                        {topic.video ? (
                                            <Play className="h-4 w-4" />
                                        ) : (
                                            topic.file && (
                                                <>
                                                    {(topic.assignments === '0' || topic.assignments === '') && <FileText className="h-4 w-4" />}
                                                    {topic.assignments === '1' && <Paperclip className="h-4 w-4" />}
                                                </>
                                            )
                                        )}
                                    </div>
                                </div>
                            </ContentWrapper>
                        </TooltipTrigger>
                        {isItemLocked && (
                            <TooltipContent
                                side="top"
                                className="bg-gray-800 text-center text-sm text-white shadow-xl [&_svg]:bg-gray-800 [&_svg]:fill-gray-800"
                            >
                                {currentTooltipText}
                            </TooltipContent>
                        )}
                    </Tooltip>
                );
            })}

            {/* QUIZ */}
            {section.has_quiz &&
                (() => {
                    const isQuizSequentiallyLocked = !unlockMap.quizzes.has(section.id);
                    const isQuizLocked = courseLocked || isQuizSequentiallyLocked;

                    let currentQuizTooltipText = courseTooltipText;
                    if (!courseLocked && isQuizSequentiallyLocked) {
                        currentQuizTooltipText = 'Complete all topics in this lesson to unlock';
                    }

                    const safeQuizHref = section.alias ? `/quiz/${section.alias}` : '#';

                    const quizId = `quiz-${section.id}`;

                    return (
                        <Tooltip
                            open={openId === quizId}
                            onOpenChange={(val) => {
                                if (!val) setOpenId(null);
                            }}
                            delayDuration={0}
                        >
                            <TooltipTrigger
                                asChild
                                onClick={(e) => {
                                    if (isQuizLocked) {
                                        e.preventDefault();
                                        setOpenId((prev) => (prev === quizId ? null : quizId));
                                    }
                                }}
                            >
                                <div className="last:border-none">
                                    {isQuizLocked ? (
                                        <div className="flex cursor-default items-center gap-4 border-b px-5 py-5">
                                            <HelpCircle className="h-4 w-4 text-gray-600" />
                                            <div className="flex flex-1 items-center justify-between text-sm text-black">
                                                <span>Quiz</span>
                                                <Puzzle className="h-4 w-4" />
                                            </div>
                                        </div>
                                    ) : (
                                        <Link
                                            href={safeQuizHref}
                                            className={cn(
                                                'group flex items-center gap-4 border-b px-5 py-5 transition-colors',
                                                lessonAlias === activeAlias ? 'bg-green-50 font-semibold' : 'hover:bg-gray-50',
                                            )}
                                        >
                                            <HelpCircle className="h-4 w-4 text-gray-600" />
                                            <div className="flex flex-1 items-center justify-between text-sm text-black no-underline group-hover:text-blue-600">
                                                <span>Quiz</span>
                                                <Puzzle className="h-4 w-4" />
                                            </div>
                                        </Link>
                                    )}
                                </div>
                            </TooltipTrigger>
                            {isQuizLocked && (
                                <TooltipContent
                                    side="top"
                                    className="bg-gray-800 text-center text-sm text-white shadow-xl [&_svg]:bg-gray-800 [&_svg]:fill-gray-800"
                                >
                                    {currentQuizTooltipText}
                                </TooltipContent>
                            )}
                        </Tooltip>
                    );
                })()}
        </>
    );
}
