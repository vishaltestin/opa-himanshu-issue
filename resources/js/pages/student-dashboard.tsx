import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Award, CheckCircle, File, FileCheck, Info, Rocket, SquarePen, TrendingUp } from 'lucide-react';

import { Carousel, CarouselApi, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

import { Button } from '@/components/ui/button';

import { Dropdown } from '@/components/ui/dropdown/Dropdown';
import { DropdownItem } from '@/components/ui/dropdown/DropdownItem';
import { Fragment, useEffect, useMemo, useState } from 'react';

import QuickToolWidget from '@/components/dashboard/QuickToolWidget';
import SavedResourcesWidget from '@/components/dashboard/SavedResourcesWidget';
import Footer from '@/components/Footer';
import { JumpingBarsLoader } from '@/components/loaders/JumpingBarsLoader';
import EnrolledCoursesList from '@/components/profile-dashboard/EnrolledCoursesList';
import { Card, CardContent } from '@/components/ui/card';
import { WelcomeDialog } from '@/components/Welcome';
import { useEnrolledCourses } from '@/hooks/useTotalEnrolledCourse';
import AppLayout from '@/layout/AppLayout';
import axios from '@/lib/api';
import { VITE_APP_URL } from '@/lib/app-url';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import { Link, router } from '@inertiajs/react';
import { useQuery } from '@tanstack/react-query';

export default function StudentDashboard() {
    const { role, user, _hasHydrated } = useAuthStore();
    const authUserId = user?.id;

    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);

    const [isOpen, setIsOpen] = useState(false);
    const [showWelcomeDialog, setShowWelcomeDialog] = useState(false);
    const [loadingCourseId, setLoadingCourseId] = useState<string | null>(null);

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

    const userRole = role;

    // const recommended = useResponsiveSlickSettings(
    //     { dots: false, arrows: true, centerMode: false, centerPadding: '10px' }, // base
    //     {
    //         desktop: { slidesToShow: 3 },
    //         tablet: { slidesToShow: 3 },
    //         mobile: { slidesToShow: 1, arrows: false, dots: true },
    //     },
    // );

    const { data: profilePercentage } = useQuery({
        queryKey: ['profile-percentage', authUserId],
        queryFn: async () => {
            const res = await axios.get('/completion_percentage');
            return res.data;
        },
        enabled: !!authUserId,
    });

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

    const { data: hoursLearned } = useQuery({
        queryKey: ['hours-learned', authUserId],
        queryFn: async () => {
            const res = await axios.post('/hours-learned', {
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

    const completion = profilePercentage?.completion_percentage ?? 0;
    const isProfileComplete = completion === 100;

    const { courses, totalEnroll, isLoading } = useEnrolledCourses(authUserId, _hasHydrated);

    const completedCourses = useMemo(() => {
        return courses.filter((course: any) => course.lessons?.length > 0 && course.lessons.every((l: any) => l.progress_percentage === 100)).length;
    }, [courses]);

    const { data: Recommended } = useQuery({
        queryKey: ['recommended-for-you', authUserId],
        queryFn: async () => {
            const res = await axios.post('/recommended-for-you');
            return res.data;
        },
        enabled: !!authUserId,
    });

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

    const { data, isError } = useQuery({
        queryKey: ['leaderboard'],
        queryFn: async () => {
            const response = await axios.post('/leaderboard');
            return response.data;
        },
    });

    // Extract the array from the API response object
    const leaderboardData = data?.Data;

    console.log('Leaderboard Data:', data);

    const formatHours = (seconds: string) => {
        const hrs = parseInt(seconds) / 3600;
        return hrs.toFixed(1); // e.g., "2.0"
    };

    const currentUserId = user?.id;

    const getRankRowColor = (rank: number, isCurrentUser: boolean) => {
        if (isCurrentUser) return 'bg-blue-50';
        if (rank === 1) return 'bg-linear-to-r from-yellow-100 to-transparent';
        if (rank === 2) return 'bg-linear-to-r from-gray-100 to-transparent';
        if (rank === 3) return 'bg-linear-to-r from-orange-100 to-transparent';
        return 'hover:bg-muted/50';
    };

    useEffect(() => {
        if (profilePercentage?.completion_percentage < 75) {
            setShowWelcomeDialog(true);
        } else {
            setShowWelcomeDialog(false);
        }
    }, [profilePercentage]);

    useEffect(() => {
        if (!api) return;
        const onSelect = () => setCurrent(api.selectedScrollSnap());
        onSelect();
        api.on('select', onSelect);
    }, [api]);

    if (!user) {
        return <JumpingBarsLoader />;
    }

    return (
        <>
            {/* <HeaderStudent /> */}
            {/* <WelcomeDialog open={showWelcomeDialog} onOpenChange={setShowWelcomeDialog} /> */}
            <section>
                <div className="border-t-2 border-b-2">
                    <div className="mx-auto max-w-7xl">
                        <div className="flex w-full flex-col items-center justify-between gap-4 px-4 py-5 lg:flex-row lg:gap-0">
                            <h1 className="flex items-center gap-3 font-wwf text-2xl font-normal lg:text-4xl">
                                <Rocket strokeWidth={1} className="hidden flex-shrink-0 lg:block lg:size-8" />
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
                                        <Progress value={40} className="h-3 w-24 lg:w-40" />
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
                            <div className="flex flex-col items-center justify-between gap-12 px-3 py-8 lg:flex-row lg:py-4">
                                <div className="flex flex-col items-center gap-4 lg:flex-row">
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
                                    <div className="flex flex-col items-center gap-1 text-center lg:items-start lg:text-start">
                                        <div className="flex items-center gap-6">
                                            <div className="flex items-center flex-wrap justify-center sm:justify-start gap-1">
                                                <span className="text-2xl font-semibold">Hi!</span>
                                                <h2 className="mx-2 text-2xl font-semibold">{user?.first_name || user?.email?.split('@')[0]}</h2>
                                                <img src="/images/hy.gif" alt="" className="hidden h-8 w-8 object-contain lg:block" />
                                            </div>
                                            <div className="relative hidden lg:block">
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
                                            Joined One Planet Academy in <span className="font-semibold">{formatMonthYear(user?.created_at)}</span>
                                        </p>
                                        {/* <span>Grade 11</span> */}
                                    </div>
                                </div>
                                <div className="flex w-full flex-col items-center gap-4 lg:w-auto lg:flex-row">
                                    <div className="flex h-full w-full flex-col gap-1 rounded-lg bg-white p-4 shadow-md lg:w-40 lg:gap-3">
                                        <div className="flex items-center justify-between">
                                            <p className="lg:4xl text-2xl font-bold text-accent-foreground lg:text-3xl">{totalEnroll}</p>
                                            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[var(--wwf-primary)]/10 p-1 lg:h-12 lg:w-12">
                                                <File className="size-size-6 lg:8 text-[var(--wwf-primary)]" />
                                            </div>
                                        </div>
                                        <p className="text-sm font-medium">Course Enrolled</p>
                                    </div>
                                    <div className="flex h-full w-full flex-col gap-1 rounded-lg bg-white p-4 shadow-md lg:w-40 lg:gap-3">
                                        <div className="flex items-center justify-between">
                                            <p className="lg:4xl text-2xl font-bold text-accent-foreground lg:text-3xl">{completedCourses}</p>
                                            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[var(--wwf-secondry)]/10 p-1 lg:h-12 lg:w-12">
                                                <FileCheck className="size-6 text-[var(--wwf-secondry)] lg:size-8" />
                                            </div>
                                        </div>
                                        <p className="text-sm font-medium text-accent-foreground">Course Completed</p>
                                    </div>
                                    <div className="flex h-full w-full flex-col gap-1 rounded-lg bg-white p-4 shadow-md lg:w-40 lg:gap-3">
                                        <div className="flex items-center justify-between">
                                            <p className="lg:4xl text-2xl font-bold text-accent-foreground lg:text-3xl">
                                                {certificate?.Data.length || 0}
                                            </p>
                                            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-black/10 p-1 lg:h-12 lg:w-12">
                                                {/* <FileText classNamsize-6 lg:e="text-black size-8" /> */}
                                                <svg
                                                    width="512"
                                                    height="512"
                                                    x="0"
                                                    y="0"
                                                    viewBox="0 0 512.022 512.022"
                                                    xmlSpace="preserve"
                                                    className="size-6 text-black lg:size-8"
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
            <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-4 pt-10 lg:grid-cols-3 lg:pt-16">
                <div className="space-y-16 lg:col-span-2">
                    <section>
                        <div className="mx-auto max-w-7xl">
                            <div className="mb-8 flex items-center">
                                <div className="flex flex-col items-start gap-1">
                                    <h3 className="mb-3 font-wwf text-3xl lg:text-4xl">My Courses</h3>
                                    {/* <div className="h-7 w-[1px] bg-gray-400" /> */}
                                    <p className="lg:text-lg">Access your courses anytime, track progress, and pick up where you left off.</p>
                                </div>
                            </div>
                            <EnrolledCoursesList
                                courses={courses}
                                isLoading={isLoading}
                                certificate={certificate}
                                VITE_APP_URL={VITE_APP_URL}
                                router={router}
                            />
                        </div>
                    </section>
                    <section>
                        <div className="mb-8 flex items-center justify-between">
                            {/* <h3 className="font-wwf mb-3 text-4xl">Your May Also Like</h3> */}
                            <div className="flex flex-col lg:flex-row lg:items-center lg:gap-6">
                                <h3 className="mb-3 font-wwf text-3xl lg:text-4xl">You May Also Like</h3>
                                <div className="hidden h-7 w-[1px] bg-gray-400 lg:block" />
                                <p className="lg:text-lg">
                                    Discover additional learning resources you <br />
                                    may find useful.
                                </p>
                            </div>
                        </div>
                        <Carousel
                            setApi={setApi}
                            opts={{
                                align: 'start',
                                loop: false,
                            }}
                            className="w-full"
                        >
                            <CarouselContent className="-ml-4 h-75">
                                {Recommended?.Data?.map((course: any) => (
                                    <CarouselItem
                                        key={course.id}
                                        // 3 slides for desktop/tablet, 1 for mobile
                                        className="basis-full pl-4 sm:basis-1/3"
                                    >
                                        <Link
                                            href={`/resource/${course.alias}/${course.resources.alias}`}
                                            className="recommended-card-border group flex h-full cursor-pointer flex-col rounded-2xl bg-white p-4 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-100/50"
                                        >
                                            {/* Image Section */}
                                            <div className="relative mb-4 h-32 overflow-hidden rounded-xl">
                                                <img
                                                    src={course.resources.img}
                                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                    alt={course.title}
                                                />
                                            </div>

                                            {/* Content Section */}
                                            <div className="flex flex-1 flex-col">
                                                <div className="mb-2 flex gap-2">
                                                    <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[10px] font-bold tracking-wide text-stone-500 uppercase">
                                                        {course.title}
                                                    </span>
                                                </div>
                                                <h4 className="mb-2 leading-snug font-semibold text-stone-900 transition-colors group-hover:text-[var(--wwf-primary)]">
                                                    {course.resources.title}
                                                </h4>
                                            </div>
                                        </Link>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>

                            {/* Arrows: Desktop & Tablet (Hidden on Mobile) */}
                            <div className="hidden sm:block">
                                <CarouselPrevious className="-top-24 right-12 left-auto size-16 translate-y-0 border border-dashed border-black transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600" />
                                <CarouselNext className="-top-24 right-0 size-16 translate-y-0 border border-dashed border-black transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600" />
                            </div>

                            {/* Dots: Mobile Only */}
                            <div className="mt-6 flex justify-center gap-2 sm:hidden">
                                {Recommended?.Data?.map((_: any, index: number) => (
                                    <button
                                        key={index}
                                        onClick={() => api?.scrollTo(index)}
                                        className={`h-2 rounded-full transition-all ${index === current ? 'w-6 bg-primary' : 'w-2 bg-primary/30'}`}
                                        aria-label={`Go to slide ${index + 1}`}
                                    />
                                ))}
                            </div>
                        </Carousel>
                    </section>
                </div>
                <div className="space-y-8 grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-col gap-0 md:gap-8 lg:gap-0">
                    {/* (b) My Stats Widget */}
                    <div className="rounded-2xl border border-slate-200 bg-[#f7f8fa] p-6 shadow-sm">
                        <div className="mb-6 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <TrendingUp className="text-[var(--wwf-primary)]" size={20} />
                                <h3 className="text-lg font-bold text-stone-900">My Stats</h3>
                                <Tooltip>
                                    <TooltipTrigger>
                                        <Info className="size-4" />
                                    </TooltipTrigger>

                                    <TooltipContent className="border bg-white p-4">
                                        <p className="text-base font-medium text-black">
                                            Total hours you have spent on courses, <br />
                                            website visits, and all learning-related activities.
                                        </p>
                                    </TooltipContent>
                                </Tooltip>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between rounded-2xl bg-stone-50 p-4">
                                <span className="text-sm font-medium text-stone-500">Completed Courses</span>
                                <span className="text-xl font-bold text-stone-800">{completedCourses}</span>
                            </div>
                            <div className="flex items-center justify-between rounded-2xl bg-stone-50 p-4">
                                <span className="text-sm font-medium text-stone-500">Hours Learned</span>
                                <span className="text-xl font-bold text-stone-800">{hoursLearned?.hours_learned || '0min'}</span>
                            </div>

                            <div className="rounded-2xl bg-[var(--wwf-primary)] p-5 text-white shadow-lg">
                                <div className="mb-2 flex items-start justify-between">
                                    <span className="text-xs font-bold tracking-wide text-emerald-100 uppercase">Total Points</span>
                                    <Award size={20} className="text-emerald-100" />
                                </div>
                                <span className="text-3xl font-bold tracking-tight">{myScore?.total_score}</span>
                                {/* <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between">
                                    <span className="font-medium text-emerald-50">Current Rank</span>
                                    <span className="font-semibold bg-white/20 size-6 flex items-center justify-center rounded-sm backdrop-blur-sm">2</span>
                                </div> */}
                            </div>
                        </div>
                    </div>
                    {/* Badges Mini-Grid */}
                    <div className="rounded-2xl border border-slate-200 bg-[#f7f8fa] p-6 shadow-sm">
                        <div className="mb-2 flex items-center justify-between">
                            <div className="flex items-center gap-1">
                                <Award className="text-yellow-500" size={21} />
                                <h3 className="text-lg font-bold text-stone-900">Recent Badges</h3>
                            </div>
                        </div>

                        {badges?.Data?.length > 0 ? (
                            <div className="mt-4 grid grid-cols-4 gap-4">
                                {badges.Data.map((badge) => (
                                    <div key={badge.id} className="group flex cursor-pointer flex-col items-center gap-2">
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <a
                                                    href={`${VITE_APP_URL}/${badge.file}`}
                                                    target="_blank"
                                                    className="custom-border-slate-200 flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl shadow-sm transition-transform group-hover:-translate-y-1"
                                                >
                                                    <img src={badge.image} alt={badge.title} />
                                                </a>
                                            </TooltipTrigger>

                                            <TooltipContent side="top" className="shadow-lg">
                                                <p className="flex items-center gap-2 px-2 py-1.5 text-sm">
                                                    <Info className="text-red-500" size={16} />
                                                    {badge.title}
                                                </p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-start">
                                {/* <Award className="size-10 text-gray-400 mb-3" /> */}
                                <p className="mb-6">No badges have been earned</p>

                                <Button asChild variant="grnOutline" size="lg2">
                                    <Link href="/learn-for-nature">Start Earning Badges</Link>
                                </Button>
                            </div>
                        )}
                    </div>

                    <SavedResourcesWidget />
                    {/* (a) Quick Tools Widget */}
                    <QuickToolWidget />
                </div>
            </div>

            <section className="pt-10 pb-16 lg:pt-16 lg:pb-28">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="mb-8 flex flex-col lg:flex-row lg:items-center lg:gap-6">
                        <h3 className="mb-3 font-wwf text-2xl lg:text-4xl">My Leaderboard</h3>
                        <div className="hidden h-7 w-[1px] bg-gray-400 lg:block" />
                        <p className="lg:text-lg">Celebrating top performers who consistently raise the bar and inspire others to achieve more</p>
                    </div>
                    {/* Leaderboard List */}
                    <div className="w-full">
                        <Card className="px-2 py-2">
                            {/* Step 1: Add overflow-x-auto to allow horizontal scrolling on small screens */}
                            <CardContent className="overflow-x-auto p-0">
                                {/* Step 2: Set a min-width on the grid containers to preserve the layout structure */}
                                <div className="min-w-[800px]">
                                    {/* Header */}
                                    <div className="mb-4 grid grid-cols-12 gap-2 rounded-lg bg-[var(--wwf-text-light)] p-4 py-6 font-semibold text-white">
                                        <div className="col-span-3">User</div>
                                        <div className="col-span-2 text-center">State</div>
                                        <div className="col-span-2 text-center">Course Enrolled</div>
                                        <div className="col-span-2 text-center">Certificates</div>
                                        <div className="col-span-1 text-center">Hours</div>
                                        <div className="col-span-2 text-right">Points</div>
                                    </div>

                                    {/* <div className="space-y-2">
                                        {leaderboardData?.map((user: any, index: any) => {
                                            const rank = index + 1;
                                            const isCurrentUser = user.user_id === currentUserId;
                                            return (
                                                <Fragment key={user.user_id}>
                                                    <div
                                                        className={`grid grid-cols-12 items-center gap-4 rounded-lg p-4 transition-colors ${getRankRowColor(rank, isCurrentUser)}`}
                                                    >
                                                        <div className="col-span-3 flex items-center gap-3">
                                                            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-gray-100">
                                                                <img
                                                                    src={user.avatar ? `${VITE_APP_URL}/${user.avatar}` : '/images/user-img-2.png'}
                                                                    alt={user.user_name}
                                                                    onError={(e) => {
                                                                        (e.target as HTMLImageElement).src = '/images/user-img-2.png';
                                                                    }}
                                                                    className="h-full w-full object-cover"
                                                                />
                                                            </div>
                                                            <span className="truncate font-semibold">{user.user_name}</span>
                                                        </div>

                                                        <div className="col-span-2 text-center font-semibold text-gray-700">{user.state}</div>

                                                        <div className="col-span-2 text-center font-semibold">{user.total_enrolled_courses}</div>

                                                        <div className="col-span-2 text-center font-semibold">{user.certificates_earned}</div>

                                                        <div className="col-span-1 text-center font-semibold text-gray-500">
                                                            {formatHours(user.total_seconds)}h
                                                        </div>

                                                        <div className="col-span-2 text-right font-bold text-blue-600">
                                                            {user.total_score.toLocaleString()} Pts
                                                        </div>
                                                    </div>
                                                    <div className="h-[1px] w-full bg-gray-100" />
                                                </Fragment>
                                            );
                                        })}
                                    </div> */}
                                    <div className="space-y-2">
                                        {leaderboardData && leaderboardData.length > 0 ? (
                                            leaderboardData.map((user: any, index: any) => {
                                                const rank = index + 1;
                                                const isCurrentUser = user.user_id === currentUserId;
                                                return (
                                                    <Fragment key={user.user_id}>
                                                        {/* Apply the same min-width here to align with header */}
                                                        <div
                                                            className={`grid grid-cols-12 items-center gap-4 rounded-lg p-4 transition-colors ${getRankRowColor(rank, isCurrentUser)}`}
                                                        >
                                                            {/* Name & Avatar */}
                                                            <div className="col-span-3 flex items-center gap-3">
                                                                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-gray-100">
                                                                    <img
                                                                        src={
                                                                            user.avatar ? `${VITE_APP_URL}/${user.avatar}` : '/images/user-img-2.png'
                                                                        }
                                                                        alt={user.user_name}
                                                                        onError={(e) => {
                                                                            (e.target as HTMLImageElement).src = '/images/user-img-2.png';
                                                                        }}
                                                                        className="h-full w-full object-cover"
                                                                    />
                                                                </div>
                                                                <span className="truncate font-semibold">{user.user_name}</span>
                                                            </div>

                                                            {/* State */}
                                                            <div className="col-span-2 text-center font-semibold text-gray-700">{user.state}</div>

                                                            {/* Enrolled Courses */}
                                                            <div className="col-span-2 text-center font-semibold">{user.total_enrolled_courses}</div>

                                                            {/* Certificates */}
                                                            <div className="col-span-2 text-center font-semibold">{user.certificates_earned}</div>

                                                            {/* Hours */}
                                                            <div className="col-span-1 text-center font-semibold text-gray-500">
                                                                {formatHours(user.total_seconds)}h
                                                            </div>

                                                            {/* Points */}
                                                            <div className="col-span-2 text-right font-bold text-blue-600">
                                                                {user.total_score.toLocaleString()} Pts
                                                            </div>
                                                        </div>
                                                        <div className="h-[1px] w-full bg-gray-100" />
                                                    </Fragment>
                                                );
                                            })
                                        ) : (
                                            /* Empty State UI */
                                            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 px-4 py-12 text-center">
                                                {/* Generic placeholder SVG (Trophy/List) - you can swap this with your own icon */}
                                                <svg
                                                    className="mx-auto h-12 w-12 text-gray-400"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                    aria-hidden="true"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={1.5}
                                                        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                                                    />
                                                </svg>
                                                <h3 className="mt-4 text-sm font-semibold text-gray-900">No leaderboard data</h3>
                                                <p className="mt-1 text-sm text-gray-500">There are currently no rankings available to display.</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* <section className="pt-10 pb-16 lg:pt-16 lg:pb-28">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="relative flex flex-col gap-6 overflow-hidden rounded-lg bg-[#e6f1d9] lg:h-86 lg:flex-row lg:justify-end lg:gap-0 lg:p-5 lg:py-5">
                        <div className="flex items-center justify-center lg:hidden lg:w-1/2">
                            <img src="/images/join-our-community-mobile.jpg" className="lg:w-[70%]" alt="" />
                        </div>
                        <div className="absolute inset-0 hidden lg:block">
                            <img src="/images/join-our-community.webp" className="h-full w-full object-fill" alt="" />
                        </div>
                        <div className="relative z-1 flex flex-col items-center justify-center gap-3 p-5 text-center lg:w-1/2 lg:items-start lg:p-0 lg:px-3 lg:pl-12 lg:text-start">
                            <h5 className="font-meduim text-xl lg:text-2xl">
                                Join Our Community & Unlock <br />
                                <span className="font-semibold">Free Practice Tests</span>
                            </h5>
                            <p>Get hands-on experience, sharpen your skills, and track your progress with unlimited practice opportunities.</p>
                            <a
                                href="#"
                                className="mt-2 flex items-center gap-2 rounded-sm bg-[var(--wwf-primary)] px-4 py-3 text-lg font-semibold text-white transition-all duration-300 hover:bg-[var(--wwf-primary)]/90"
                            >
                                Join Now
                                <span className="inline size-7">
                                    <svg
                                        width="512"
                                        height="512"
                                        x="0"
                                        y="0"
                                        viewBox="0 0 682 682.667"
                                        xmlSpace="preserve"
                                        className="h-full w-full shrink-0 object-contain"
                                    >
                                        <g>
                                            <path
                                                fillRule="evenodd"
                                                d="M544.387 93.008C484.512 33.063 404.883.035 320.05 0 145.246 0 2.98 142.262 2.91 317.113c-.024 55.895 14.577 110.457 42.331 158.551L.25 640l168.121-44.102c46.324 25.27 98.477 38.586 151.55 38.602h.134c174.785 0 317.066-142.273 317.132-317.133.036-84.742-32.921-164.418-92.8-224.36zM320.05 580.94h-.11c-47.296-.02-93.683-12.73-134.16-36.742l-9.62-5.715-99.766 26.172 26.628-97.27-6.27-9.972c-26.386-41.969-40.32-90.476-40.296-140.281.055-145.332 118.305-263.57 263.7-263.57 70.406.023 136.59 27.476 186.355 77.3s77.156 116.051 77.133 186.485C583.582 462.69 465.34 580.94 320.05 580.94zm144.586-197.418c-7.922-3.968-46.883-23.132-54.149-25.78-7.258-2.645-12.547-3.962-17.824 3.968-5.285 7.93-20.469 25.781-25.094 31.066-4.625 5.29-9.242 5.953-17.168 1.985-7.925-3.965-33.457-12.336-63.726-39.332-23.555-21.012-39.457-46.961-44.082-54.89-4.617-7.938-.04-11.813 3.476-16.173 8.578-10.652 17.168-21.82 19.809-27.105 2.644-5.29 1.32-9.918-.664-13.883-1.977-3.965-17.824-42.969-24.426-58.84-6.437-15.445-12.965-13.36-17.832-13.601-4.617-.231-9.902-.278-15.187-.278-5.282 0-13.868 1.98-21.133 9.918-7.262 7.934-27.73 27.102-27.73 66.106s28.394 76.683 32.355 81.972c3.96 5.29 55.879 85.328 135.367 119.649 18.906 8.172 33.664 13.043 45.176 16.695 18.984 6.031 36.254 5.18 49.91 3.14 15.226-2.277 46.879-19.171 53.488-37.68 6.602-18.51 6.602-34.374 4.617-37.683-1.976-3.304-7.261-5.285-15.183-9.254zm0 0"
                                                fill="#ffffff"
                                                opacity="1"
                                                data-original="#000000"
                                                className=""
                                            ></path>
                                        </g>
                                    </svg>
                                </span>
                            </a>
                        </div>
                    </div>
                </div>
            </section> */}
            <Footer />
        </>
    );
}

StudentDashboard.layout = (page: React.ReactNode) => <AppLayout children={page} />;
