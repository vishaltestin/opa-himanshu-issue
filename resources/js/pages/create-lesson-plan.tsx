import type React from 'react';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { ArrowLeft, CheckCircle, File, FileCheck, Info, Rocket, SquarePen, Trash2 } from 'lucide-react';

import Footer from '@/components/Footer';
import { LessonFormDialog } from '@/components/LessonPlanForm';
import { Dropdown } from '@/components/ui/dropdown/Dropdown';
import { DropdownItem } from '@/components/ui/dropdown/DropdownItem';
import { useEnrolledCourses } from '@/hooks/useTotalEnrolledCourse';
import AppLayout from '@/layout/AppLayout';
import axios from '@/lib/api';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import { Link } from '@inertiajs/react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useMemo, useState } from 'react';

interface Lesson {
    id: number;
    title: string;
    class: string; // Updated from grade to match DB
    subject: string;
    created_at: string; // Updated from createDate to match Laravel timestamps
    status: number; // Updated to number (0 = Pending) based on backend logic
}

// interface Lesson {
//     id: number;
//     title: string;
//     grade: string;
//     subject: string;
//     createDate: string;
//     status: 'Approved' | 'Pending';
// }

// const initialLessons: Lesson[] = [
//     {
//         id: 1,
//         title: 'Introduction to Algebra',
//         grade: 'Grade 8',
//         subject: 'Mathematics',
//         createDate: '2024-01-15',
//         status: 'Approved',
//     },
//     {
//         id: 2,
//         title: 'The Solar System',
//         grade: 'Grade 5',
//         subject: 'Science',
//         createDate: '2024-01-12',
//         status: 'Approved',
//     },
//     {
//         id: 3,
//         title: 'World War II History',
//         grade: 'Grade 10',
//         subject: 'History',
//         createDate: '2024-01-10',
//         status: 'Pending',
//     },
//     {
//         id: 4,
//         title: 'Shakespeare Literature Review',
//         grade: 'Grade 11',
//         subject: 'English',
//         createDate: '2024-01-08',
//         status: 'Pending',
//     },
//     {
//         id: 5,
//         title: 'Photosynthesis Process',
//         grade: 'Grade 9',
//         subject: 'Biology',
//         createDate: '2024-01-05',
//         status: 'Approved',
//     },
//     {
//         id: 6,
//         title: 'Fractions and Decimals',
//         grade: 'Grade 6',
//         subject: 'Mathematics',
//         createDate: '2024-01-03',
//         status: 'Pending',
//     },
// ];

export default function CreateLessonPlan() {
    const [isOpen, setIsOpen] = useState(false);
    const { role, user, _hasHydrated } = useAuthStore();
    const authUserId = user?.id;

    const queryClient = useQueryClient();

    // const [lessons, setLessons] = useState<Lesson[]>(initialLessons);
    const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; lessonId: number | null; lessonTitle: string }>({
        isOpen: false,
        lessonId: null,
        lessonTitle: '',
    });

    const { data: lessonPlansData, isLoading: isLessonsLoading } = useQuery({
        queryKey: ['lessonPlans', authUserId],
        queryFn: async () => {
            const res = await axios.post('/get-lessonplan-by-userid', {
                user_id: authUserId,
            });
            return res.data;
        },
        enabled: !!authUserId, // Only runs if the user ID is available
    });

    const lessons: Lesson[] = lessonPlansData?.Data || [];

    const deleteMutation = useMutation({
        mutationFn: async (lessonplan_id: number) => {
            const res = await axios.post('/delete-lessonplan', {
                lessonplan_id,
                user_id: authUserId, // Passing the user_id as required by your Laravel API
            });
            return res.data;
        },
        onSuccess: (data) => {
            if (data.success) {
                // Instantly refresh the table by telling TanStack Query to refetch the listing
                queryClient.invalidateQueries({ queryKey: ['lessonPlans', authUserId] });

                // Close the delete dialog
                setDeleteConfirm({ isOpen: false, lessonId: null, lessonTitle: '' });
            }
        },
    });

    const openDeleteConfirm = (id: number, title: string) => {
        setDeleteConfirm({ isOpen: true, lessonId: id, lessonTitle: title });
    };

    const confirmDelete = () => {
        if (deleteConfirm.lessonId !== null) {
            deleteMutation.mutate(deleteConfirm.lessonId);
        }
    };

    const cancelDelete = () => {
        setDeleteConfirm({ isOpen: false, lessonId: null, lessonTitle: '' });
    };

    // const authUserId = user?.id;

    const { data: profilePercentage } = useQuery({
        queryKey: ['profile-percentage'],
        queryFn: async () => {
            const res = await axios.get('/completion_percentage');
            return res.data;
        },
    });

    const { courses, totalEnroll, isLoading } = useEnrolledCourses(authUserId, _hasHydrated);

    const completedCourses = useMemo(() => {
        return courses.filter((course: any) => course.lessons?.length > 0 && course.lessons.every((l: any) => l.progress_percentage === 100)).length;
    }, [courses]);

    const { data: badges } = useQuery({
        queryKey: ['badge', authUserId],
        queryFn: async () => {
            const res = await axios.post('/badge', {
                user_id: authUserId,
            });
            return res.data;
        },
        enabled: !!authUserId,
    });

    const { data: certificate } = useQuery({
        queryKey: ['certificates', authUserId],
        queryFn: async () => {
            const res = await axios.post('/certificates', {
                user_id: authUserId,
            });
            return res.data;
        },
        enabled: !!authUserId,
    });

    // const completedCourses = useMemo(() => {
    //     if (!data?.course) return 0;

    //     return data.course.filter(
    //         (course: any) =>
    //             course.lessons?.length > 0 &&
    //             course.lessons.every(
    //                 (lesson: any) => lesson.progress_percentage === 100
    //             )
    //     ).length;
    // }, [data]);

    const { data: myScore } = useQuery({
        queryKey: ['total-score', authUserId],
        queryFn: async () => {
            const res = await axios.post('/total-score', {
                user_id: authUserId,
            });
            return res.data;
        },
        enabled: !!authUserId,
    });

    const completion = profilePercentage?.completion_percentage ?? 0;
    const isProfileComplete = completion === 100;

    function toggleDropdown() {
        setIsOpen(!isOpen);
    }

    function closeDropdown() {
        setIsOpen(false);
    }

    const formatMonthYear = (dateStr: string) => {
        const d = new Date(dateStr);
        const month = d.toLocaleString('en-US', { month: 'short' });
        const year = d.getFullYear();
        return `${month} ${year}`;
    };
    const getStatusColor = (status: Lesson['status']) => {
        switch (status) {
            case 1:
                return 'bg-green-100 text-green-800';
            case 0:
                return 'bg-yellow-100 text-yellow-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };
    // const getRowColor = (status: Lesson["status"]) => {
    //     if (status === "Pending") {
    //         return "bg-orange-50 hover:bg-orange-100"
    //     }
    //     return "bg-white hover:bg-gray-50"
    // }

    const userRole = role;

    // useEffect(() => {
    //     if (!user) {
    //         router.visit('/login');
    //     }
    // }, [user]);

    return (
        <>
            {/* <HeaderStudent /> */}
            <div className="pb-28">
                <section>
                    <div className="border-t-2 border-b-2">
                        <div className="mx-auto max-w-7xl">
                            <div className="flex w-full flex-col items-center justify-between gap-4 px-4 py-5 md:flex-row md:gap-0">
                                <h1 className="flex items-center gap-3 font-wwf text-2xl font-normal md:text-4xl">
                                    <Rocket strokeWidth={1} className="hidden flex-shrink-0 md:block md:size-8" />
                                    <span className="mb-2">Start your learning today and level up your skills</span>
                                </h1>
                                <div className="flex items-center gap-10">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10">
                                            <svg
                                                width="512"
                                                height="512"
                                                x="0"
                                                y="0"
                                                viewBox="0 0 512.159 512.159"
                                                xmlSpace="preserve"
                                                className="h-full w-full object-contain"
                                            >
                                                <g>
                                                    <path
                                                        fill="#ff9e01"
                                                        d="m125.55 206.131 9.81 57.22-.41.3-51.39-27.02-51.39 27.02-.41-.3 9.81-57.22L0 165.601l.16-.49 57.45-8.34 25.69-52.06h.52l25.69 52.06 57.45 8.34.16.5z"
                                                        opacity="1"
                                                        data-original="#ff9e01"
                                                    ></path>
                                                    <path
                                                        fill="#f57e01"
                                                        d="m125.55 206.131 9.81 57.22-.41.3-51.39-27.02v-131.92h.26l25.69 52.06 57.45 8.34.16.5z"
                                                        opacity="1"
                                                        data-original="#f57e01"
                                                    ></path>
                                                    <path
                                                        fill="#ff9e01"
                                                        d="m470.427 206.131 9.81 57.22-.41.3-51.39-27.02-51.39 27.02-.41-.3 9.81-57.22-41.57-40.53.16-.49 57.45-8.34 25.69-52.06h.52l25.69 52.06 57.45 8.34.16.5z"
                                                        opacity="1"
                                                        data-original="#ff9e01"
                                                    ></path>
                                                    <path
                                                        fill="#f57e01"
                                                        d="m470.427 206.131 9.81 57.22-.41.3-51.39-27.02v-131.92h.26l25.69 52.06 57.45 8.34.16.5z"
                                                        opacity="1"
                                                        data-original="#f57e01"
                                                    ></path>
                                                    <path
                                                        fill="#01ab5d"
                                                        d="m493.72 403.324 18.439-69.831h-118.55v139.662h118.55z"
                                                        opacity="1"
                                                        data-original="#01ab5d"
                                                    ></path>
                                                    <path
                                                        fill="#8cbb41"
                                                        d="m.126 333.493 18.438 69.831L.125 473.155h118.551V333.493z"
                                                        opacity="1"
                                                        data-original="#8cbb41"
                                                        className=""
                                                    ></path>
                                                    <path
                                                        fill="#ff9e01"
                                                        d="m297.987 140.425 9.81 57.22-.41.3-51.39-27.02-51.39 27.02-.41-.3 9.81-57.22-41.57-40.53.16-.49 57.45-8.34 25.69-52.06h.52l25.69 52.06 57.45 8.34.16.5z"
                                                        opacity="1"
                                                        data-original="#ff9e01"
                                                    ></path>
                                                    <path
                                                        fill="#bbe23a"
                                                        d="M88.676 299.893h334.933v139.661H88.676z"
                                                        opacity="1"
                                                        data-original="#bbe23a"
                                                    ></path>
                                                    <path
                                                        fill="#8cbb41"
                                                        d="M256.143 299.893h167.466v139.661H256.143z"
                                                        opacity="1"
                                                        data-original="#8cbb41"
                                                        className=""
                                                    ></path>
                                                    <path
                                                        fill="#f57e01"
                                                        d="m297.987 140.425 9.81 57.22-.41.3-51.39-27.02V39.005h.26l25.69 52.06 57.45 8.34.16.5z"
                                                        opacity="1"
                                                        data-original="#f57e01"
                                                    ></path>
                                                </g>
                                            </svg>
                                        </div>
                                        <div className="flex flex-col items-start">
                                            <p className="text-2xl leading-6 font-bold text-green-600">{badges?.Data.length || 0}</p>
                                            <p className="text-foreground">{(badges?.Data.length ?? 0) < 2 ? 'Badge' : 'Badges'}</p>
                                        </div>
                                    </div>
                                    <div className="h-6 w-[1px] bg-gray-300" />
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center gap-1">
                                            <p className="font-semibold">My Score</p>
                                            <Tooltip>
                                                <TooltipTrigger>
                                                    <Info className="size-4" />
                                                </TooltipTrigger>

                                                <TooltipContent side="bottom" className="max-w-sm border bg-white p-5">
                                                    <p className="mb-3 text-lg font-semibold text-black">How to Improve Your Score</p>

                                                    <div className="relative space-y-4">
                                                        {[
                                                            {
                                                                title: 'Complete Your Profile',
                                                                desc: 'Finish your profile details to earn quick bonus points.',
                                                            },
                                                            {
                                                                title: 'Enroll and Complete Courses',
                                                                desc: 'Completing courses and earning certificates gives you the highest points.',
                                                            },
                                                            {
                                                                title: 'Stay Consistent',
                                                                desc: 'Log in regularly and maintain learning streaks to earn extra points.',
                                                            },
                                                            {
                                                                title: 'Complete Lessons and Course on Time',
                                                                desc: 'Finish modules and assessments without skipping content.',
                                                            },
                                                            {
                                                                title: 'Earn Certificates and Badges',
                                                                desc: 'Successfully completing courses and certifications increases your score.',
                                                            },
                                                            {
                                                                title: 'Give Feedback and Reviews',
                                                                desc: 'Share course feedback to earn small bonus points.',
                                                            },
                                                        ].map((item, i) => (
                                                            <div key={i} className="relative pl-5">
                                                                {/* Bullet Dot */}
                                                                <div className="absolute top-1.5 left-0 h-1.5 w-1.5 rounded-full bg-blue-500 ring-4 ring-white" />
                                                                <p className="mb-1 text-sm leading-none font-semibold text-gray-800">{item.title}</p>
                                                                <p className="text-xs leading-snug text-gray-500">{item.desc}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </TooltipContent>
                                            </Tooltip>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Progress value={40} className="h-3 w-24 md:w-40" />
                                            <span className="text-sm">
                                                <span className="font-bold">{myScore?.total_score}</span>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-[#f7f8fa]">
                            <div className="mx-auto max-w-7xl">
                                <div className="flex flex-col items-center justify-between gap-12 px-3 py-8 md:flex-row md:py-4">
                                    <div className="flex flex-col items-center gap-4 md:flex-row">
                                        <div className="relative h-32 w-32 rounded-lg bg-gray-200 p-2">
                                            <img
                                                className="h-full w-full rounded-sm object-cover"
                                                src={user?.avatar ? user?.avatar : '/images/user-img-2.png'}
                                                alt=""
                                            />
                                            <span
                                                className={cn(
                                                    'absolute -top-2 -right-2 flex items-center justify-center rounded-full border p-1',
                                                    isProfileComplete ? 'bg-green-100' : 'bg-red-200',
                                                )}
                                            >
                                                <Tooltip>
                                                    <TooltipTrigger asChild>
                                                        {isProfileComplete ? (
                                                            <CheckCircle className="size-4 text-green-600" />
                                                        ) : (
                                                            <Link href={route('edit-profile')}>
                                                                <Info className="size-4 text-red-600" />
                                                            </Link>
                                                        )}
                                                    </TooltipTrigger>

                                                    <TooltipContent side="top" className="border bg-white p-3 shadow-lg">
                                                        {!isProfileComplete ? (
                                                            <div className="text-center text-sm">
                                                                <p className="font-semibold text-black">Complete your profile</p>
                                                                <p className="text-muted-foreground">
                                                                    Your profile is <span className="bold">{completion}%</span> complete
                                                                </p>
                                                            </div>
                                                        ) : (
                                                            <div className="text-center text-sm">
                                                                <p className="font-semibold text-green-500">Profile completed</p>
                                                                <p className="text-muted-foreground">You’ve unlocked all profile benefits</p>
                                                            </div>
                                                        )}
                                                    </TooltipContent>
                                                </Tooltip>
                                            </span>
                                        </div>
                                        <div className="flex flex-col items-center gap-1 text-center md:items-start md:text-start">
                                            <div className="flex items-center gap-6">
                                                <div className="flex items-center flex-wrap justify-center sm:justify-start gap-1">
                                                    <span className="text-2xl font-semibold">Hi!</span>
                                                    <h2 className="mx-2 text-2xl font-semibold">{user?.first_name || user?.email?.split('@')[0]}</h2>
                                                    <img src="/images/hy.gif" alt="" className="hidden h-8 w-8 object-contain md:block" />
                                                </div>
                                                <div className="relative hidden md:block">
                                                    <div
                                                        onClick={toggleDropdown}
                                                        className="dropdown-toggle group flex cursor-pointer items-center text-gray-700 dark:text-gray-400"
                                                    >
                                                        <span className="tansition-all mr-1 flex h-8 w-8 items-center justify-center rounded-md border bg-white duration-300 hover:bg-gray-100 hover:text-black">
                                                            <SquarePen className="size-4" />
                                                        </span>
                                                    </div>

                                                    <Dropdown
                                                        isOpen={isOpen}
                                                        onClose={closeDropdown}
                                                        className="shadow-theme-lg dark:bg-gray-dark absolute top-1/2 right-auto left-0 ml-10.5 flex w-[200px] -translate-y-1/2 flex-col rounded-md border border-gray-200 bg-white p-1 dark:border-gray-800"
                                                    >
                                                        <ul className="flex flex-col gap-1">
                                                            <li>
                                                                <DropdownItem
                                                                    onItemClick={closeDropdown}
                                                                    tag="a"
                                                                    to="/edit-profile"
                                                                    className="group text-theme-sm flex items-center gap-3 rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
                                                                >
                                                                    <svg
                                                                        className="fill-gray-500 group-hover:fill-gray-700 dark:fill-gray-400 dark:group-hover:fill-gray-300"
                                                                        width="24"
                                                                        height="24"
                                                                        viewBox="0 0 24 24"
                                                                        fill="none"
                                                                        xmlns="http://www.w3.org/2000/svg"
                                                                    >
                                                                        <path
                                                                            fillRule="evenodd"
                                                                            clipRule="evenodd"
                                                                            d="M10.4858 3.5L13.5182 3.5C13.9233 3.5 14.2518 3.82851 14.2518 4.23377C14.2518 5.9529 16.1129 7.02795 17.602 6.1682C17.9528 5.96567 18.4014 6.08586 18.6039 6.43667L20.1203 9.0631C20.3229 9.41407 20.2027 9.86286 19.8517 10.0655C18.3625 10.9253 18.3625 13.0747 19.8517 13.9345C20.2026 14.1372 20.3229 14.5859 20.1203 14.9369L18.6039 17.5634C18.4013 17.9142 17.9528 18.0344 17.602 17.8318C16.1129 16.9721 14.2518 18.0471 14.2518 19.7663C14.2518 20.1715 13.9233 20.5 13.5182 20.5H10.4858C10.0804 20.5 9.75182 20.1714 9.75182 19.766C9.75182 18.0461 7.88983 16.9717 6.40067 17.8314C6.04945 18.0342 5.60037 17.9139 5.39767 17.5628L3.88167 14.937C3.67903 14.586 3.79928 14.1372 4.15026 13.9346C5.63949 13.0748 5.63946 10.9253 4.15025 10.0655C3.79926 9.86282 3.67901 9.41401 3.88165 9.06303L5.39764 6.43725C5.60034 6.08617 6.04943 5.96581 6.40065 6.16858C7.88982 7.02836 9.75182 5.9539 9.75182 4.23399C9.75182 3.82862 10.0804 3.5 10.4858 3.5ZM13.5182 2L10.4858 2C9.25201 2 8.25182 3.00019 8.25182 4.23399C8.25182 4.79884 7.64013 5.15215 7.15065 4.86955C6.08213 4.25263 4.71559 4.61859 4.0986 5.68725L2.58261 8.31303C1.96575 9.38146 2.33183 10.7477 3.40025 11.3645C3.88948 11.647 3.88947 12.3531 3.40026 12.6355C2.33184 13.2524 1.96578 14.6186 2.58263 15.687L4.09863 18.3128C4.71562 19.3814 6.08215 19.7474 7.15067 19.1305C7.64015 18.8479 8.25182 19.2012 8.25182 19.766C8.25182 20.9998 9.25201 22 10.4858 22H13.5182C14.7519 22 15.7518 20.9998 15.7518 19.7663C15.7518 19.2015 16.3632 18.8487 16.852 19.1309C17.9202 19.7476 19.2862 19.3816 19.9029 18.3134L21.4193 15.6869C22.0361 14.6185 21.6701 13.2523 20.6017 12.6355C20.1125 12.3531 20.1125 11.647 20.6017 11.3645C21.6701 10.7477 22.0362 9.38152 21.4193 8.3131L19.903 5.68667C19.2862 4.61842 17.9202 4.25241 16.852 4.86917C16.3632 5.15138 15.7518 4.79856 15.7518 4.23377C15.7518 3.00024 14.7519 2 13.5182 2ZM9.6659 11.9999C9.6659 10.7103 10.7113 9.66493 12.0009 9.66493C13.2905 9.66493 14.3359 10.7103 14.3359 11.9999C14.3359 13.2895 13.2905 14.3349 12.0009 14.3349C10.7113 14.3349 9.6659 13.2895 9.6659 11.9999ZM12.0009 8.16493C9.88289 8.16493 8.1659 9.88191 8.1659 11.9999C8.1659 14.1179 9.88289 15.8349 12.0009 15.8349C14.1189 15.8349 15.8359 14.1179 15.8359 11.9999C15.8359 9.88191 14.1189 8.16493 12.0009 8.16493Z"
                                                                            fill=""
                                                                        />
                                                                    </svg>
                                                                    Edit My Profile
                                                                </DropdownItem>
                                                            </li>
                                                        </ul>
                                                    </Dropdown>
                                                </div>
                                            </div>
                                            <p className="text-sm">
                                                <span className="font-semibold">My Id:</span> WWF-INOPA#{user?.wwf_id}{' '}
                                                <span className="font-semibold capitalize">{userRole}</span>
                                            </p>
                                            <div className="flex items-center flex-col md:flex-row gap-2">
                                                <p className="text-sm">{user?.email}</p>
                                                <div className="hidden md:block h-3 w-px bg-gray-400" />
                                                <p className="text-sm">Phone: {user?.mobile}</p>
                                            </div>
                                            <p className="text-xs text-muted-foreground">
                                                Joined One Planet Academy in{' '}
                                                <span className="font-semibold">{formatMonthYear(user?.created_at)}</span>
                                            </p>
                                            {/* <span>Grade 11</span> */}
                                        </div>
                                    </div>
                                    <div className="flex w-full flex-col items-center gap-4 md:w-auto md:flex-row">
                                        <div className="flex h-full w-full flex-col gap-1 rounded-lg bg-white p-4 shadow-md md:w-40 md:gap-3">
                                            <div className="flex items-center justify-between">
                                                <p className="lg:4xl text-2xl font-bold text-accent-foreground md:text-3xl">{totalEnroll}</p>
                                                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[var(--wwf-primary)]/10 p-1 md:h-12 md:w-12">
                                                    <File className="size-size-6 md:8 text-[var(--wwf-primary)]" />
                                                </div>
                                            </div>
                                            <p className="text-sm font-medium">Course Enrolled</p>
                                        </div>
                                        <div className="flex h-full w-full flex-col gap-1 rounded-lg bg-white p-4 shadow-md md:w-40 md:gap-3">
                                            <div className="flex items-center justify-between">
                                                <p className="lg:4xl text-2xl font-bold text-accent-foreground md:text-3xl">{completedCourses}</p>
                                                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[var(--wwf-secondry)]/10 p-1 md:h-12 md:w-12">
                                                    <FileCheck className="size-6 text-[var(--wwf-secondry)] md:size-8" />
                                                </div>
                                            </div>
                                            <p className="text-sm font-medium text-accent-foreground">Course Completed</p>
                                        </div>
                                        <div className="flex h-full w-full flex-col gap-1 rounded-lg bg-white p-4 shadow-md md:w-40 md:gap-3">
                                            <div className="flex items-center justify-between">
                                                <p className="lg:4xl text-2xl font-bold text-accent-foreground md:text-3xl">
                                                    {certificate?.Data.length || 0}
                                                </p>
                                                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-black/10 p-1 md:h-12 md:w-12">
                                                    {/* <FileText classNamsize-6 md:e="text-black size-8" /> */}
                                                    <svg
                                                        width="512"
                                                        height="512"
                                                        x="0"
                                                        y="0"
                                                        viewBox="0 0 512.022 512.022"
                                                        xmlSpace="preserve"
                                                        className="size-6 text-black md:size-8"
                                                    >
                                                        <g>
                                                            <path
                                                                d="M396.011 213.044V34.745C396.011 15.586 380.424 0 361.265 0H78.756C59.597 0 44.011 15.586 44.011 34.745v370.51c0 19.159 15.586 34.745 34.745 34.745h213.255v56c0 12.236 13.25 19.998 23.938 13.892l48.062-27.464c53.084 30.334 50.309 29.572 56 29.572 8.836 0 16-7.174 16-16V386.974c56.948-54.71 34.391-149.816-40-173.93zM78.756 408a2.748 2.748 0 0 1-2.745-2.745V34.745A2.748 2.748 0 0 1 78.756 32h282.51a2.748 2.748 0 0 1 2.745 2.745V208c-57.346 0-104 46.654-104 104 0 29.428 12.288 56.037 32 74.974V408zm325.255 60.429-32.062-18.321a16 16 0 0 0-15.877 0l-32.062 18.321v-60.434c25.513 10.671 54.453 10.685 80 0v60.434zm-40-84.429c-39.701 0-72-32.299-72-72s32.299-72 72-72 72 32.299 72 72-32.299 72-72 72z"
                                                                fill="#000000"
                                                                opacity="1"
                                                                data-original="#000000"
                                                                className=""
                                                            ></path>
                                                            <path
                                                                d="M355.996 353.002c-6.25 0-7.046-1.479-32.86-18.689-7.353-4.902-9.34-14.836-4.438-22.188 4.902-7.353 14.836-9.339 22.188-4.438l10.688 7.125 23.125-34.687c4.901-7.353 14.837-9.339 22.188-4.438 7.353 4.902 9.34 14.836 4.438 22.188l-32 48c-3.085 4.625-8.159 7.127-13.329 7.127zM276.011 112h-136c-8.836 0-16-7.164-16-16s7.164-16 16-16h136c8.837 0 16 7.164 16 16s-7.164 16-16 16zM276.011 176h-136c-8.836 0-16-7.164-16-16s7.164-16 16-16h136c8.837 0 16 7.164 16 16s-7.164 16-16 16zM220.011 240h-80c-8.836 0-16-7.164-16-16s7.164-16 16-16h80c8.836 0 16 7.164 16 16s-7.164 16-16 16z"
                                                                fill="#000000"
                                                                opacity="1"
                                                                data-original="#000000"
                                                                className=""
                                                            ></path>
                                                        </g>
                                                    </svg>
                                                </div>
                                            </div>
                                            <p className="text-sm font-medium text-accent-foreground">Certificates Earned</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <div className="mx-auto w-full max-w-5xl pt-10 md:pt-16 pb-16 md:pb-28 px-4">
                    <LessonFormDialog />
                </div>
                <section className="w-full px-4">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-8 flex w-full items-center justify-between">
                            <div className="flex flex-col md:flex-row md:items-center md:gap-6">
                                <h3 className="mb-3 font-wwf text-3xl md:text-4xl">My Lessons</h3>
                                <div className="hidden h-7 w-[1px] bg-gray-400 md:block" />
                                <p className="md:text-lg">View and manage all lessons</p>
                            </div>
                            <Button variant="grn" size="lg2" asChild className='hidden md:inline-flex'>
                                <Link href={`${role}-dashboard`}>
                                    <ArrowLeft className="mt-1 inline" />
                                    Back to My Account
                                </Link>
                            </Button>
                        </div>

                        {/* Leaderboard List */}
                        <div className="custom-border-slate-200 overflow-x-auto rounded-lg">
                            <table className="w-full">
                                {/* Header */}
                                <thead>
                                    <tr className="bg-[var(--wwf-text-light)] text-white">
                                        <th className="px-6 py-6 text-left text-lg font-semibold">Sr. No.</th>
                                        <th className="px-6 py-6 text-left text-lg font-semibold">Lesson Title</th>
                                        <th className="px-6 py-6 text-left text-lg font-semibold">Lesson Grade</th>
                                        <th className="px-6 py-6 text-left text-lg font-semibold">Lesson Subject</th>
                                        <th className="px-6 py-6 text-left text-lg font-semibold">Create Date</th>
                                        <th className="px-6 py-6 text-left text-lg font-semibold">Status</th>
                                        <th className="px-6 py-6 text-center text-lg font-semibold">Delete</th>
                                    </tr>
                                </thead>

                                {/* Body */}
                                <tbody className="divide-y divide-gray-200">
                                    {/* Handle Loading State */}
                                    {isLessonsLoading ? (
                                        <tr>
                                            <td colSpan={7} className="py-8 text-center text-gray-500">
                                                Loading lessons...
                                            </td>
                                        </tr>
                                    ) : (
                                        lessons.map((lesson, index) => (
                                            <tr key={lesson.id} className="bg-white transition-colors hover:bg-gray-50">
                                                <td className="px-6 py-4 text-sm font-medium text-black">{index + 1}</td>
                                                <td className="px-6 py-4 font-medium text-black">{lesson.title}</td>
                                                {/* Switched lesson.grade to lesson.class to match DB */}
                                                <td className="px-6 py-4 text-sm text-slate-900">{lesson.class}</td>
                                                <td className="px-6 py-4 text-sm text-slate-900">{lesson.subject}</td>
                                                {/* Switched lesson.createDate to lesson.created_at to match DB */}
                                                <td className="px-6 py-4 text-sm text-slate-900">
                                                    {new Date(lesson.created_at).toLocaleDateString('en-US', {
                                                        year: 'numeric',
                                                        month: 'short',
                                                        day: 'numeric',
                                                    })}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(
                                                            lesson.status,
                                                        )}`}
                                                    >
                                                        {lesson.status === 1 ? 'Approved' : 'Pending'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <button
                                                        onClick={() => openDeleteConfirm(lesson.id, lesson.title)}
                                                        className="inline-flex cursor-pointer items-center justify-center rounded-lg p-2 text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                                                        aria-label="Delete lesson"
                                                        disabled={deleteMutation.isPending} // Disable if a delete is in progress
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Empty State - Only show if not loading and empty */}
                        {!isLessonsLoading && lessons.length === 0 && (
                            <div className="bg-white py-12 text-center">
                                <p className="text-sm text-gray-500">No lessons found</p>
                            </div>
                        )}
                    </div>
                </section>
            </div>
            <Footer />
            <Dialog open={deleteConfirm.isOpen} onOpenChange={cancelDelete}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Delete Lesson</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to delete <span className="font-semibold text-black">"{deleteConfirm.lessonTitle}"</span>? This
                            action cannot be undone.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        {/* Disabled buttons while deleting */}
                        <Button variant="outline" onClick={cancelDelete} disabled={deleteMutation.isPending}>
                            Cancel
                        </Button>
                        <Button variant="destructive" onClick={confirmDelete} disabled={deleteMutation.isPending}>
                            {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}

CreateLessonPlan.layout = (page: React.ReactNode) => <AppLayout children={page} />;
