import { cn } from '@/lib/utils';
import { Link, router } from '@inertiajs/react';
import { ArrowRightToLine, ChevronDown, CircleArrowRight, Search, TrendingUp, X } from 'lucide-react';
import React, { Fragment, useEffect, useRef, useState } from 'react';
import FontControl from './FontControl';
import UserProfileDropdown from './UserProfileDropdown';

import { useChangeMode } from '@/hooks/useChangeMode';
import { useMenu, useOtherMenu } from '@/hooks/useMenu';
import axios from '@/lib/api';
import { VITE_APP_URL } from '@/lib/app-url';
import { useAuthStore } from '@/store/authStore';
import { useQuery } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import z from 'zod';
import BottomNav from './BottomNav';
import DynamicSwitcher from './DynamicSwitcher';
import GoogleTranslate from './GoogleTranslate';
import { Skeleton } from './ui/skeleton';

const trendingCourses = [
    { title: 'ABC of Birdwatching', desc: 'A beginner’s guide to identifying local avian species.' },
    { title: 'All About Plastics', desc: 'Understand the impact of polymers on our ecosystem.' },
];

const trendingResources = [
    { title: 'Marine Matters', desc: 'Deep dive into ocean conservation and aquatic life.' },
    { title: 'Eco Explorers', desc: 'Fun activities to learn about sustainability at home.' },
];

type HeaderTeacherProps = {
    className?: string;
};

const searchSchema = z.object({
    search: z.string().trim().max(100, 'Search query is too long'),
});

const isItemNew = (dateString: any) => {
    if (!dateString) return false;
    const createdDate = new Date(dateString);
    const today = new Date();
    const diffTime = today.getTime() - createdDate.getTime();
    const diffDays = diffTime / (1000 * 60 * 60 * 24);
    return diffDays <= 10;
};

type FormData = z.infer<typeof searchSchema>;

const HeaderTeacher = ({ className }: HeaderTeacherProps) => {
    const [isMainSearchFocused, setIsMainSearchFocused] = useState(false);
    const [isStickySearchFocused, setIsStickySearchFocused] = useState(false);

    const mainSearchRef = useRef<HTMLDivElement>(null);
    const stickySearchRef = useRef<HTMLDivElement>(null);

    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [expanded, setExpanded] = useState<Record<string, boolean>>({});

    const [openMenu, setOpenMenu] = useState<string | null>(null);
    const [openStickyMenu, setOpenStickyMenu] = useState<string | null>(null);

    const closeMenu = () => setOpenMenu(null);
    const closeStickyMenu = () => setOpenStickyMenu(null);

    const { register, handleSubmit, reset, watch, setValue } = useForm<FormData>();
    const searchValue = watch('search');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValue('search', e.target.value);
    };

    // 1. Fetch Master List (Contains everything)
    // const { data: allMenuItems, isLoading: isAllMenuLoading } = useMenu('teacher');
    const { data: menuItems, isLoading: isAllMenuLoading } = useMenu('teacher');
    const { data, isLoading: isOtherMenuLoading } = useOtherMenu();

    const otherMenuItems = data?.menus || [];
    const latestGame = data?.latestGame || null;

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

    // 2. Filter strictly for Student view
    // const teacherMenu = allMenuItems
    //     ? filterMenuByRole(allMenuItems, 'teacher')
    //     : [];
    const teacherMenu = menuItems || [];

    // const [expanded, setExpanded] = useState<Record<string, boolean>>({})
    const toggleSection = (key: string) => {
        setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
    };
    const { role, user, isAuthenticated } = useAuthStore();

    const userRole = role;

    // const isAuthenticated = !!register?.id;

    const { wwf_id, first_name, avatar, email } = user || {};

    const onSubmit = (data: FormData) => {
        if (!data.search?.trim()) return;
        setIsMainSearchFocused(false);
        setIsStickySearchFocused(false);

        router.get(route('search'), { query: data.search }, { preserveState: true });
    };

    function handleSearchItemClick(value: string) {
        setValue('search', value);
        setIsMainSearchFocused(false);
        setIsStickySearchFocused(false);
        router.get(route('search'), { query: value });
    }

    useEffect(() => {
        function onPointerDown(e: PointerEvent) {
            if (mainSearchRef.current && !mainSearchRef.current.contains(e.target as Node)) {
                setIsMainSearchFocused(false);
            }
            if (stickySearchRef.current && !stickySearchRef.current.contains(e.target as Node)) {
                setIsStickySearchFocused(false);
            }
        }
        document.addEventListener('pointerdown', onPointerDown);
        return () => document.removeEventListener('pointerdown', onPointerDown);
    }, []);

    const renderSearchDropdown = (onSelect: (val: string) => void) => (
        <div className="custom-scrollbar absolute top-full right-0 left-0 z-50 mt-1 max-h-[80vh] min-w-[420px] overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-xl">
            <div className="space-y-6 p-5">
                {/* --- Section 1: Trending Courses --- */}
                <div>
                    <h3 className="mb-3 flex items-center text-xs font-bold tracking-wider text-gray-400 uppercase">
                        <TrendingUp className="mr-2 h-4 w-4" />
                        Trending Courses
                    </h3>
                    <div className="grid gap-2">
                        {trendingCourses.map((item) => (
                            <button
                                key={item.title}
                                type="button"
                                onMouseDown={() => onSelect(item.title)}
                                className="group flex w-full cursor-pointer flex-col rounded-md border border-transparent p-3 text-left transition-all hover:border-[var(--wwf-secondry)]/20 hover:bg-[var(--wwf-secondry)]/5"
                            >
                                <span className="text-sm font-semibold text-gray-900 transition-colors group-hover:text-[var(--wwf-secondry)]">
                                    {item.title}
                                </span>
                                <span className="mt-0.5 line-clamp-1 text-xs text-gray-500">{item.desc}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <hr className="border-gray-100" />

                {/* --- Section 2: Trending Resources --- */}
                <div>
                    <h3 className="mb-3 flex items-center text-xs font-bold tracking-wider text-gray-400 uppercase">
                        <Search className="mr-2 h-4 w-4" />
                        Trending Resources
                    </h3>
                    <div className="grid gap-2">
                        {trendingResources.map((item) => (
                            <button
                                key={item.title}
                                type="button"
                                onMouseDown={() => onSelect(item.title)}
                                className="group flex w-full cursor-pointer flex-col rounded-md border border-transparent p-3 text-left transition-all hover:border-[var(--wwf-primary)]/20 hover:bg-[var(--wwf-primary)]/5"
                            >
                                <span className="text-sm font-semibold text-gray-900 transition-colors group-hover:text-[var(--wwf-primary)]">
                                    {item.title}
                                </span>
                                <span className="mt-0.5 line-clamp-1 text-xs text-gray-500">{item.desc}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );

    useEffect(() => {
        const header = document.querySelector('.header-sticky');
        if (!header) return;

        let lastScroll = 0;

        const handleScroll = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const isSmallScreen = window.innerWidth <= 768;

            if (isSmallScreen) {
                // Small screen: show on scroll up, hide on scroll down
                if (scrollTop < lastScroll && scrollTop > 100) {
                    header.classList.add('is-sticky');
                } else if (scrollTop > lastScroll) {
                    header.classList.remove('is-sticky');
                }

                // Optional: remove sticky near top
                if (scrollTop < 100) {
                    header.classList.remove('is-sticky');
                }
            } else {
                // Large screen: traditional sticky after threshold
                if (scrollTop > 350) {
                    header.classList.add('is-sticky');
                } else {
                    header.classList.remove('is-sticky');
                }
            }

            lastScroll = scrollTop;
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const { mutate: switchMode, isPending } = useChangeMode();

    const getLink = (item: any) => {
        if (item.url) return item.url;

        if (item.alias === 'home') return route('home');

        // 3. Dynamic Resource Route
        // Turns alias "stories" -> URL "/resource/stories"
        try {
            // @ts-ignore
            return route('resource.list', { type: item.alias });
        } catch (e) {
            console.error('Route error:', e);
            return '#';
        }
    };

    return (
        <>
            {/* <MobileBottomNav items={items} activeKey={active} onChange={setActive} aria-label="Bottom navigation" /> */}
            <BottomNav />
            <nav className="header black-header">
                <div className="px-3 sm:px-6 md:py-4 lg:px-12 lg:py-0">
                    <div className="navbar-container">
                        <div className="absolute top-0 left-0 -z-1 flex h-1/2 w-full items-center justify-start"></div>
                        {/* Logo Section (Left Side) */}
                        <Link href={route('home')} className="navbar-logo absolute top-0 z-1">
                            <img src="/images/WWF_Logo.webp" alt="One Planet Academy Logo" className="h-18 w-auto md:h-[105px] xl:h-[122px]" />
                        </Link>

                        <div className="flex-1">
                            {/* Right Side with Two Rows */}
                            <div className="navbar-right z-1">
                                <div className="navbar-top-row flex-1">
                                    {/* Search Bar */}
                                    <div className="relative hidden max-w-[400px] flex-1 min-[1150px]:block" ref={mainSearchRef}>
                                        <form onSubmit={handleSubmit(onSubmit)} className="relative">
                                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                                                <Search className="h-4 w-4 text-gray-400" />
                                            </div>
                                            <input
                                                {...register('search')}
                                                id="main-search-input"
                                                onChange={handleInputChange}
                                                onFocus={() => setIsMainSearchFocused(true)}
                                                autoComplete="off"
                                                placeholder="What would you like to explore today?"
                                                className="w-full rounded-md border border-[#333333] bg-black px-10 py-2 text-white focus:border-[var(--wwf-secondry-lt)] focus:outline-none"
                                            />
                                            {searchValue && (
                                                <button
                                                    type="button"
                                                    onClick={() => reset({ search: '' })}
                                                    className="absolute inset-y-0 right-0 pr-4"
                                                >
                                                    <X className="h-4 w-4 text-white" />
                                                </button>
                                            )}
                                        </form>
                                        {isMainSearchFocused && renderSearchDropdown(handleSearchItemClick)}
                                    </div>
                                    <div className="hidden shrink-0 items-center gap-5 min-[1150px]:flex">
                                        <DynamicSwitcher />
                                        {/* <LanguageSelector /> */}
                                        <GoogleTranslate />
                                        <FontControl />
                                        <img src="/images/cap-logo.jpeg" alt="" className="h-10 rounded-sm" />
                                    </div>
                                    {/* WhatsApp and Menu Toggle */}
                                    <div className="bottom-row-right">
                                        {!isAuthenticated ? (
                                            <>
                                                <Link href={route('login')}>
                                                    <button className="custom-border-2-primary rounded-lg px-3 pt-0.5 pb-1 font-wwf text-lg text-white transition-colors active:bg-primary sm:px-4">
                                                        <p>Login / Sign Up</p>
                                                    </button>
                                                </Link>
                                            </>
                                        ) : (
                                            <UserProfileDropdown isMobile={false} role={userRole} user={{ wwf_id, first_name, avatar, email }} />
                                        )}
                                        <button
                                            type="button"
                                            className="rounded-full p-1 text-white transition-colors hover:bg-white/10"
                                            onClick={() => setIsSearchModalOpen(true)}
                                        >
                                            <Search size={20} />
                                        </button>
                                        <button className="menu-toggle mr-2 size-5" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                version="1.1"
                                                xmlnsXlink="http://www.w3.org/1999/xlink"
                                                width="512"
                                                height="512"
                                                x="0"
                                                y="0"
                                                viewBox="0 0 64 64"
                                                xmlSpace="preserve"
                                                className="h-full w-full object-contain"
                                            >
                                                <g transform="matrix(-1,0,0,1,64,0)">
                                                    <path
                                                        fill="#ffffff"
                                                        fillRule="evenodd"
                                                        d="M2 10a2 2 0 0 1 2-2h56a2 2 0 1 1 0 4H4a2 2 0 0 1-2-2zm0 22a2 2 0 0 1 2-2h34a2 2 0 1 1 0 4H4a2 2 0 0 1-2-2zm0 22a2 2 0 0 1 2-2h56a2 2 0 1 1 0 4H4a2 2 0 0 1-2-2z"
                                                        clipRule="evenodd"
                                                        opacity="1"
                                                        data-original="#000000"
                                                        className=""
                                                    ></path>
                                                </g>
                                            </svg>
                                        </button>
                                    </div>
                                </div>

                                {/* Bottom Row: Navigation Items */}
                                <div className="navbar-bottom-row pt-0" style={{ gap: '10px' }}>
                                    <div className="navbar-menu">
                                        {isAllMenuLoading ? (
                                            <>
                                                <Skeleton className="h-8 w-24 rounded-sm bg-white/20" />
                                                <Skeleton className="h-8 w-24 rounded-sm bg-white/20" />
                                                <Skeleton className="h-8 w-24 rounded-sm bg-white/20" />
                                                <Skeleton className="h-8 w-24 rounded-sm bg-white/20" />
                                                <Skeleton className="h-8 w-24 rounded-sm bg-white/20" />
                                            </>
                                        ) : (
                                            teacherMenu.map((menuItem: any) => {
                                                const hasChildren = Array.isArray(menuItem.children) && menuItem.children.length > 0;
                                                const isOpen = openMenu === menuItem.alias;

                                                return (
                                                    <div
                                                        key={menuItem.id}
                                                        className={cn('navbar-item', hasChildren && 'dropdown-container')}
                                                        onMouseEnter={() => hasChildren && setOpenMenu(menuItem.alias)}
                                                        onMouseLeave={closeMenu}
                                                    >
                                                        {/* <Link href={route(menuItem.alias)} className="navbar-link">
                                                            {menuItem.title}

                                                            {hasChildren && (
                                                                <div className={cn("absolute z-[1001] -bottom-7 left-1/2 -translate-x-1/2 opacity-0 invisible small-icon transition-all duration-300", isOpen && "is-open")}>
                                                                    <svg
                                                                        xmlns="http://www.w3.org/2000/svg"
                                                                        viewBox="0 0 404.308 404.309"
                                                                        className="size-8 object-fit-contain"
                                                                    >
                                                                        <path d="M0 101.08h404.308L202.151 303.229 0 101.08z" fill="#be4c46" />
                                                                    </svg>
                                                                </div>
                                                            )}
                                                        </Link> */}
                                                        {menuItem.alias === 'act-for-nature' ? (
                                                            <button type="button" className="navbar-link">
                                                                {menuItem.title}

                                                                {hasChildren && (
                                                                    <div
                                                                        className={cn(
                                                                            'small-icon invisible absolute -bottom-7 left-1/2 z-[1001] -translate-x-1/2 opacity-0 transition-all duration-300',
                                                                            isOpen && 'is-open',
                                                                        )}
                                                                    >
                                                                        <svg
                                                                            xmlns="http://www.w3.org/2000/svg"
                                                                            viewBox="0 0 404.308 404.309"
                                                                            className="object-fit-contain size-8"
                                                                        >
                                                                            <path d="M0 101.08h404.308L202.151 303.229 0 101.08z" fill="#be4c46" />
                                                                        </svg>
                                                                    </div>
                                                                )}
                                                            </button>
                                                        ) : (
                                                            <Link
                                                                href={menuItem.url ? menuItem.url : route(menuItem.alias)}
                                                                className="navbar-link"
                                                                onClick={closeMenu}
                                                            >
                                                                {menuItem.title}

                                                                {hasChildren && (
                                                                    <div
                                                                        className={cn(
                                                                            'small-icon invisible absolute -bottom-7 left-1/2 z-[1001] -translate-x-1/2 opacity-0 transition-all duration-300',
                                                                            isOpen && 'is-open',
                                                                        )}
                                                                    >
                                                                        <svg
                                                                            xmlns="http://www.w3.org/2000/svg"
                                                                            viewBox="0 0 404.308 404.309"
                                                                            className="object-fit-contain size-8"
                                                                        >
                                                                            <path d="M0 101.08h404.308L202.151 303.229 0 101.08z" fill="#be4c46" />
                                                                        </svg>
                                                                    </div>
                                                                )}
                                                            </Link>
                                                        )}
                                                        {menuItem.alias === 'learn-for-nature' && (
                                                            <div className={cn('mega-dropdown !max-w-full', isOpen && 'is-open')}>
                                                                <div className="mx-auto grid w-full max-w-7xl grid-cols-4 gap-6 p-5">
                                                                    {menuItem.children.map((child: any) => {
                                                                        const showNewBadge = isItemNew(child.created_at);
                                                                        return (
                                                                            <Link
                                                                                key={child.id}
                                                                                onClick={closeMenu}
                                                                                href={route('content.child', {
                                                                                    section: 'learn-for-nature',
                                                                                    alias: child.alias,
                                                                                })}
                                                                                className="group relative flex cursor-pointer items-center gap-3 rounded-md p-2 pe-6 transition-all duration-300 hover:bg-gray-100"
                                                                            >
                                                                                <div className="size-18 shrink-0 overflow-hidden rounded-md">
                                                                                    <img
                                                                                        loading="lazy"
                                                                                        src={`${VITE_APP_URL}/${child.imgdata}`}
                                                                                        className="h-full w-full object-cover"
                                                                                        alt={child.alias}
                                                                                    />
                                                                                </div>
                                                                                <p className="text-lg text-[#1d1d1b] transition-all duration-300 hover:text-[var(--wwf-secondry)]">
                                                                                    {child.title}
                                                                                </p>
                                                                                <span className="pointer-events-none invisible absolute right-2 bottom-2 z-1 text-[var(--wwf-secondry)] opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100">
                                                                                    <CircleArrowRight className="size-5 -rotate-45" />
                                                                                </span>
                                                                                {showNewBadge && (
                                                                                    <span className="absolute top-0 left-0 z-10 -rotate-24 animate-pulse rounded bg-red-500 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase shadow-md">
                                                                                        New
                                                                                    </span>
                                                                                )}
                                                                            </Link>
                                                                        );
                                                                    })}
                                                                </div>
                                                            </div>
                                                        )}
                                                        {menuItem.alias === 'teach-for-nature' && (
                                                            <div className={cn('mega-dropdown !max-w-full', isOpen && 'is-open')}>
                                                                <div className="flex w-full items-center justify-center gap-6 p-5">
                                                                    {menuItem.children.map((child, index) => {
                                                                        const showNewBadge = isItemNew(child.created_at);
                                                                        return (
                                                                            <Fragment>
                                                                                <Link
                                                                                    key={index}
                                                                                    onClick={closeMenu}
                                                                                    href={route('content.child', {
                                                                                        section: 'teach-for-nature',
                                                                                        alias: child.alias,
                                                                                    })}
                                                                                    className="group relative flex cursor-pointer items-center gap-3 rounded-md p-2 pe-6 transition-all duration-300 hover:bg-gray-100"
                                                                                >
                                                                                    <div className="size-18 overflow-hidden rounded-md">
                                                                                        <img
                                                                                            loading="lazy"
                                                                                            src={`${VITE_APP_URL}/${child.imgdata}`}
                                                                                            className="h-full w-full object-cover"
                                                                                            alt="Butterfly Logo"
                                                                                        />
                                                                                    </div>
                                                                                    <p className="max-w-[20ch] text-lg text-[#1d1d1b] transition-all duration-300 hover:text-[var(--wwf-secondry)]">
                                                                                        {child.title}
                                                                                    </p>
                                                                                    <span className="pointer-events-none invisible absolute right-2 bottom-2 z-1 text-[var(--wwf-secondry)] opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100">
                                                                                        <CircleArrowRight className="size-5 -rotate-45" />
                                                                                    </span>
                                                                                    {showNewBadge && (
                                                                                        <span className="absolute top-0 left-0 z-10 -rotate-24 animate-pulse rounded bg-red-500 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase shadow-md">
                                                                                            New
                                                                                        </span>
                                                                                    )}
                                                                                </Link>
                                                                                <div className="h-10 w-px bg-gray-100 last:hidden"></div>
                                                                            </Fragment>
                                                                        );
                                                                    })}
                                                                </div>
                                                            </div>
                                                        )}
                                                        {menuItem.alias === 'act-for-nature' && (
                                                            <div className={cn('mega-dropdown !max-w-full', isOpen && 'is-open')}>
                                                                <div className="flex w-full items-center justify-center gap-6 p-5">
                                                                    {menuItem.children.map((child, index) =>
                                                                        child.url ? (
                                                                            <a
                                                                                href={child.url}
                                                                                onClick={closeMenu}
                                                                                key={index}
                                                                                target="_blank"
                                                                                className="group relative flex cursor-pointer items-center gap-3 rounded-md p-2 pe-6 transition-all duration-300 hover:bg-gray-100"
                                                                            >
                                                                                <div className="size-18 overflow-hidden rounded-md">
                                                                                    <img
                                                                                        loading="lazy"
                                                                                        src={`${VITE_APP_URL}/${child.imgdata}`}
                                                                                        className="h-full w-full object-cover"
                                                                                        alt="Butterfly Logo"
                                                                                    />
                                                                                </div>
                                                                                <p className="text-lg text-[#1d1d1b] transition-all duration-300 hover:text-[var(--wwf-secondry)]">
                                                                                    {child.title}
                                                                                </p>
                                                                                <span className="pointer-events-none invisible absolute right-2 bottom-2 z-1 text-[var(--wwf-secondry)] opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100">
                                                                                    <CircleArrowRight className="size-5 -rotate-45" />
                                                                                </span>
                                                                            </a>
                                                                        ) : (
                                                                            <Link
                                                                                href={`/${child.alias}`}
                                                                                onClick={closeMenu}
                                                                                key={index}
                                                                                className="group relative flex cursor-pointer items-center gap-3 rounded-md p-2 pe-6 transition-all duration-300 hover:bg-gray-100"
                                                                            >
                                                                                <div className="size-18 overflow-hidden rounded-md">
                                                                                    <img
                                                                                        loading="lazy"
                                                                                        src={`${VITE_APP_URL}/${child.imgdata}`}
                                                                                        className="h-full w-full object-cover"
                                                                                        alt="Butterfly Logo"
                                                                                    />
                                                                                </div>
                                                                                <p className="text-lg text-[#1d1d1b] transition-all duration-300 hover:text-[var(--wwf-secondry)]">
                                                                                    {child.title}
                                                                                </p>
                                                                                <span className="pointer-events-none invisible absolute right-2 bottom-2 z-1 text-[var(--wwf-secondry)] opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100">
                                                                                    <CircleArrowRight className="size-5 -rotate-45" />
                                                                                </span>
                                                                            </Link>
                                                                        ),
                                                                    )}
                                                                </div>
                                                            </div>
                                                        )}
                                                        {menuItem.alias === 'resources' && (
                                                            <div className={cn('mega-dropdown !max-w-full', isOpen && 'is-open')}>
                                                                <div className="dropdown-content mx-auto max-w-7xl !p-0">
                                                                    <div className="grid grid-cols-3 gap-6">
                                                                        <div className="col-span-2 p-7.5">
                                                                            <div className="mb-5 grid grid-cols-2 gap-5">
                                                                                {menuItem.children.map((child, index) => {
                                                                                    const link = getLink(child);

                                                                                    return child.url ? (
                                                                                        <a
                                                                                            key={index}
                                                                                            onClick={closeMenu}
                                                                                            href={link}
                                                                                            target="_blank"
                                                                                            className="header-events-item group"
                                                                                        >
                                                                                            <div className="header-events-item-image">
                                                                                                <div className="header-events-item-image_size">
                                                                                                    <img
                                                                                                        loading="lazy"
                                                                                                        src={`${VITE_APP_URL}/${child.imgdata}`}
                                                                                                        alt="Stories"
                                                                                                        className="transition-all duration-300 group-hover:invert-100"
                                                                                                    />
                                                                                                </div>
                                                                                            </div>
                                                                                            <div className="header-events-item-content">
                                                                                                <h3>{child.title}</h3>
                                                                                                <p>{child.hint}</p>
                                                                                            </div>
                                                                                        </a>
                                                                                    ) : (
                                                                                        <Link
                                                                                            key={index}
                                                                                            onClick={closeMenu}
                                                                                            href={link}
                                                                                            className="header-events-item group"
                                                                                        >
                                                                                            <div className="header-events-item-image">
                                                                                                <div className="header-events-item-image_size">
                                                                                                    <img
                                                                                                        loading="lazy"
                                                                                                        src={`${VITE_APP_URL}/${child.imgdata}`}
                                                                                                        alt="Stories"
                                                                                                        className="transition-all duration-300 group-hover:invert-100"
                                                                                                    />
                                                                                                </div>
                                                                                            </div>
                                                                                            <div className="header-events-item-content">
                                                                                                <h3>{child.title}</h3>
                                                                                                <p>{child.hint}</p>
                                                                                            </div>
                                                                                        </Link>
                                                                                    );
                                                                                })}
                                                                            </div>
                                                                        </div>
                                                                        <div className="flex flex-col gap-3 bg-gray-100 p-7.5">
                                                                            <h3 className="custom-border-bottom-2 mb-4 font-wwf text-[22px] text-[#333]">
                                                                                Latest Resource
                                                                            </h3>
                                                                            {popupBlogs && (
                                                                                <>
                                                                                    <div className="dropdown-image h-full">
                                                                                        <img
                                                                                            loading="lazy"
                                                                                            src={popupBlogs[0]?.image}
                                                                                            alt="Butterfly Logo"
                                                                                        />
                                                                                    </div>
                                                                                    <h4 className="text-lg font-semibold">{popupBlogs[0]?.title}</h4>
                                                                                    <p className="mb-0 line-clamp-2">{popupBlogs[0]?.short}</p>
                                                                                    <div className="mt-4 flex">
                                                                                        <Link
                                                                                            href={`/resource/nature-nuggets/${popupBlogs[0]?.slug}`}
                                                                                            className="dropdown-explore-link"
                                                                                        >
                                                                                            Explore
                                                                                        </Link>
                                                                                    </div>
                                                                                </>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                );
                                            })
                                        )}

                                        <div
                                            className="navbar-item dropdown-container"
                                            id="otherDropdown"
                                            onMouseEnter={() => setOpenMenu('other')}
                                            onMouseLeave={() => setOpenMenu(null)}
                                        >
                                            <button type="button" className="navbar-link dropdown-trigger">
                                                {/* More */}
                                                {/* <i className="bi bi-filter-right nav-icon mt-1"></i> */}
                                                Explore More
                                                {/* <svg
                                                    width="22"
                                                    height="22"
                                                    x="0"
                                                    y="0"
                                                    viewBox="0 0 24 24"
                                                    className="mt-1 text-white transition-colors duration-300 hover:text-[var(--wwf-primary)]"
                                                >
                                                    <g transform="matrix(-1.2900000000000005,0,0,1.2900000000000005,27.480000000000008,-3.480000000000004)">
                                                        <g>
                                                            <path
                                                                d="M20 7H4c-.6 0-1-.4-1-1s.4-1 1-1h16c.6 0 1 .4 1 1s-.4 1-1 1zM14 13H4c-.6 0-1-.4-1-1s.4-1 1-1h10c.6 0 1 .4 1 1s-.4 1-1 1zM18 19H4c-.6 0-1-.4-1-1s.4-1 1-1h14c.6 0 1 .4 1 1s-.4 1-1 1z"
                                                                fill="currentColor"
                                                                opacity="1"
                                                            ></path>
                                                        </g>
                                                    </g>
                                                </svg> */}
                                            </button>

                                            {/* Mega Dropdown */}
                                            <div className={cn('mega-dropdown', openMenu === 'other' && 'is-open')}>
                                                <div className="dropdown-content mx-auto max-w-7xl">
                                                    <div className="dropdown-columns">
                                                        <div className="grid grid-cols-3 gap-12.5">
                                                            <div className="col-span-2 grid grid-cols-1 gap-x-12.5 gap-y-4 md:grid-cols-2">
                                                                {otherMenuItems?.map((menu, index) => (
                                                                    <div
                                                                        key={menu.id}
                                                                        className={cn(
                                                                            index === 0 ? 'row-span-2' : '',
                                                                            'dropdown-column flex flex-col',
                                                                        )}
                                                                    >
                                                                        <h3>{menu.title}</h3>

                                                                        <ul>
                                                                            {menu.children.map((child) => (
                                                                                <li key={child.id}>
                                                                                    {child.url ? (
                                                                                        <a
                                                                                            href={child.url}
                                                                                            onClick={() => setOpenMenu(null)}
                                                                                            target="_blank"
                                                                                            className="dropdown-link w-auto!"
                                                                                        >
                                                                                            <ArrowRightToLine strokeWidth={1} className="shrink-0" />
                                                                                            {child.title}
                                                                                        </a>
                                                                                    ) : (
                                                                                        <Link
                                                                                            href={`/${child.alias}`}
                                                                                            onClick={() => setOpenMenu(null)}
                                                                                            className="dropdown-link w-auto!"
                                                                                        >
                                                                                            <ArrowRightToLine strokeWidth={1} className="shrink-0" />
                                                                                            {child.title}
                                                                                        </Link>
                                                                                    )}
                                                                                </li>
                                                                            ))}
                                                                        </ul>
                                                                    </div>
                                                                ))}
                                                            </div>

                                                            {/* Static column (Latest Resource) */}
                                                            <div className="dropdown-column flex flex-col gap-2">
                                                                <h3>Latest Game</h3>
                                                                <div className="dropdown-image relative h-full! ring ring-gray-100">
                                                                    <img loading="lazy" src={latestGame?.img} alt="Latest Resource" />
                                                                    <Link
                                                                        href={`/resource/games/${latestGame?.alias}`}
                                                                        className="dropdown-explore-link absolute right-4 bottom-4"
                                                                    >
                                                                        Play Now
                                                                    </Link>
                                                                </div>
                                                                {/* <div className="flex mt-4">
                                                                    <Link
                                                                        href='insect-quiz'
                                                                        target="_blank"
                                                                        className="dropdown-explore-link"
                                                                    >
                                                                        Play Now
                                                                    </Link>
                                                                </div> */}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="vertical-divider mx-2"></div>

                                    {!isAuthenticated ? (
                                        <>
                                            <Link href={route('login')}>
                                                <button className="login-register-ver-2 outline-btn">
                                                    <p>Login</p>
                                                </button>
                                            </Link>

                                            <Link href={route('register')}>
                                                <button className="login-register-ver-2">
                                                    <p>Signup</p>
                                                </button>
                                            </Link>
                                        </>
                                    ) : (
                                        <UserProfileDropdown isMobile={false} role={userRole} user={{ wwf_id, first_name, avatar, email }} />
                                    )}
                                    {/* <LanguageSelector /> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
            <nav className={cn('header header-sticky black-header', className)}>
                <div className="mx-auto px-3 lg:px-6">
                    <div className="navbar-container lg:py-4">
                        {/* Logo Section (Left Side) */}
                        <Link href={route('teacher')} className="navbar-logo sm:w-[100px]">
                            <img
                                loading="lazy"
                                src="/images/WWF_Logo.webp"
                                alt="One Planet Academy Logo"
                                className="absolute top-0 h-18 w-auto lg:h-[105px]"
                            />
                        </Link>

                        {/* Right Side with Two Rows */}
                        <div className="navbar-right flex-1">
                            {/* Top Row: Consumer, Search, Icons, Contact */}
                            <div className="navbar-top-row">
                                {/*Menu Toggle */}
                                {/* <div className="bottom-row-right">
                                    <UserProfileDropdown isMobile={false} user={user} />
                                    <button className="menu-toggle size-5 mr-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                                        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" xmlnsXlink="http://www.w3.org/1999/xlink" width="512" height="512" x="0" y="0" viewBox="0 0 64 64" xmlSpace="preserve" className="w-full h-full object-contain"><g transform="matrix(-1,0,0,1,64,0)"><path fill="#ffffff" fillRule="evenodd" d="M2 10a2 2 0 0 1 2-2h56a2 2 0 1 1 0 4H4a2 2 0 0 1-2-2zm0 22a2 2 0 0 1 2-2h34a2 2 0 1 1 0 4H4a2 2 0 0 1-2-2zm0 22a2 2 0 0 1 2-2h56a2 2 0 1 1 0 4H4a2 2 0 0 1-2-2z" clipRule="evenodd" opacity="1" data-original="#000000" className=""></path></g></svg>
                                    </button>
                                </div> */}
                                <div className="bottom-row-right">
                                    {!isAuthenticated ? (
                                        <>
                                            <Link href={route('login')}>
                                                <button className="custom-border-2-primary rounded-lg px-3 pt-0.5 pb-1 font-wwf text-lg text-white transition-colors active:bg-primary sm:px-4">
                                                    <p>Login / Sign Up</p>
                                                </button>
                                            </Link>
                                        </>
                                    ) : (
                                        <UserProfileDropdown isMobile={false} role={userRole} user={{ wwf_id, first_name, avatar, email }} />
                                    )}
                                    <button
                                        type="button"
                                        className="rounded-full p-1 text-white transition-colors hover:bg-white/10"
                                        onClick={() => setIsSearchModalOpen(true)}
                                    >
                                        <Search size={20} />
                                    </button>
                                    <button className="menu-toggle mr-2 size-5" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            version="1.1"
                                            xmlnsXlink="http://www.w3.org/1999/xlink"
                                            width="512"
                                            height="512"
                                            x="0"
                                            y="0"
                                            viewBox="0 0 64 64"
                                            xmlSpace="preserve"
                                            className="h-full w-full object-contain"
                                        >
                                            <g transform="matrix(-1,0,0,1,64,0)">
                                                <path
                                                    fill="#ffffff"
                                                    fillRule="evenodd"
                                                    d="M2 10a2 2 0 0 1 2-2h56a2 2 0 1 1 0 4H4a2 2 0 0 1-2-2zm0 22a2 2 0 0 1 2-2h34a2 2 0 1 1 0 4H4a2 2 0 0 1-2-2zm0 22a2 2 0 0 1 2-2h56a2 2 0 1 1 0 4H4a2 2 0 0 1-2-2z"
                                                    clipRule="evenodd"
                                                    opacity="1"
                                                    data-original="#000000"
                                                    className=""
                                                ></path>
                                            </g>
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            {/* Bottom Row: Navigation Items */}
                            <div className="navbar-bottom-row">
                                {/* Search Bar */}
                                <div className="relative hidden max-w-96 flex-1 xl:block 2xl:mx-12" ref={stickySearchRef}>
                                    <form onSubmit={handleSubmit(onSubmit)} className="relative">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                                            <Search className="h-4 w-4 text-gray-400" />
                                        </div>
                                        <input
                                            id="sticky-search-input"
                                            {...register('search')}
                                            onChange={handleInputChange}
                                            onFocus={() => setIsStickySearchFocused(true)}
                                            autoComplete="off"
                                            placeholder="Search..."
                                            className="w-full rounded-md border border-[#333333] bg-black px-10 py-2 text-white focus:border-[var(--wwf-secondry-lt)] focus:outline-none"
                                        />
                                    </form>
                                    {isStickySearchFocused && renderSearchDropdown(handleSearchItemClick)}
                                </div>

                                <div className="navbar-menu">
                                    {/* <div className="navbar-item">
                                        <Link href={route('home')} className="navbar-link">
                                            <House />
                                        </Link>
                                    </div> */}

                                    {/* <div className="navbar-item">
                                        <Link href={route('home')} className="navbar-link">Home</Link>
                                    </div> */}
                                    {isAllMenuLoading ? (
                                        <>
                                            <Skeleton className="h-8 w-24 rounded-sm bg-white/20" />
                                            <Skeleton className="h-8 w-24 rounded-sm bg-white/20" />
                                            <Skeleton className="h-8 w-24 rounded-sm bg-white/20" />
                                            <Skeleton className="h-8 w-24 rounded-sm bg-white/20" />
                                            <Skeleton className="h-8 w-24 rounded-sm bg-white/20" />
                                        </>
                                    ) : (
                                        teacherMenu.map((menuItem) => {
                                            const hasChildren = Array.isArray(menuItem.children) && menuItem.children.length > 0;
                                            const isOpen = openStickyMenu === menuItem.alias;

                                            return (
                                                <div
                                                    key={menuItem.id}
                                                    className={cn('navbar-item', hasChildren && 'dropdown-container')}
                                                    onMouseEnter={() => hasChildren && setOpenStickyMenu(menuItem.alias)}
                                                    onMouseLeave={closeStickyMenu}
                                                >
                                                    {menuItem.alias === 'act-for-nature' ? (
                                                        <button type="button" className="navbar-link">
                                                            {menuItem.title}

                                                            {hasChildren && (
                                                                <div
                                                                    className={cn(
                                                                        'small-icon invisible absolute -bottom-7 left-1/2 z-[1001] -translate-x-1/2 opacity-0 transition-all duration-300',
                                                                        isOpen && 'is-open',
                                                                    )}
                                                                >
                                                                    <svg
                                                                        xmlns="http://www.w3.org/2000/svg"
                                                                        viewBox="0 0 404.308 404.309"
                                                                        className="object-fit-contain size-8"
                                                                    >
                                                                        <path d="M0 101.08h404.308L202.151 303.229 0 101.08z" fill="#be4c46" />
                                                                    </svg>
                                                                </div>
                                                            )}
                                                        </button>
                                                    ) : (
                                                        <Link
                                                            href={menuItem.url ? menuItem.url : route(menuItem.alias)}
                                                            className="navbar-link"
                                                            onClick={closeStickyMenu}
                                                        >
                                                            {menuItem.title}

                                                            {hasChildren && (
                                                                <div
                                                                    className={cn(
                                                                        'small-icon invisible absolute -bottom-7 left-1/2 z-[1001] -translate-x-1/2 opacity-0 transition-all duration-300',
                                                                        isOpen && 'is-open',
                                                                    )}
                                                                >
                                                                    <svg
                                                                        xmlns="http://www.w3.org/2000/svg"
                                                                        viewBox="0 0 404.308 404.309"
                                                                        className="object-fit-contain size-8"
                                                                    >
                                                                        <path d="M0 101.08h404.308L202.151 303.229 0 101.08z" fill="#be4c46" />
                                                                    </svg>
                                                                </div>
                                                            )}
                                                        </Link>
                                                    )}
                                                    {menuItem.alias === 'learn-for-nature' && (
                                                        <div className={cn('mega-dropdown !max-w-full', isOpen && 'is-open')}>
                                                            <div className="mx-auto grid w-full max-w-7xl grid-cols-4 gap-6 p-5">
                                                                {menuItem.children.map((child: any) => {
                                                                    const showNewBadge = isItemNew(child.created_at);
                                                                    return (
                                                                        <Link
                                                                            key={child.id}
                                                                            onClick={closeStickyMenu}
                                                                            href={route('content.child', {
                                                                                section: 'learn-for-nature',
                                                                                alias: child.alias,
                                                                            })}
                                                                            className="group relative flex cursor-pointer items-center gap-3 rounded-md p-2 pe-6 transition-all duration-300 hover:bg-gray-100"
                                                                        >
                                                                            <div className="size-18 shrink-0 overflow-hidden rounded-md">
                                                                                <img
                                                                                    loading="lazy"
                                                                                    src={`${VITE_APP_URL}/${child.imgdata}`}
                                                                                    className="h-full w-full object-cover"
                                                                                    alt={child.alias}
                                                                                />
                                                                            </div>
                                                                            <p className="text-lg text-[#1d1d1b] transition-all duration-300 hover:text-[var(--wwf-secondry)]">
                                                                                {child.title}
                                                                            </p>
                                                                            <span className="pointer-events-none invisible absolute right-2 bottom-2 z-1 text-[var(--wwf-secondry)] opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100">
                                                                                <CircleArrowRight className="size-5 -rotate-45" />
                                                                            </span>
                                                                            {showNewBadge && (
                                                                                <span className="absolute top-0 left-0 z-10 -rotate-24 animate-pulse rounded bg-red-500 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase shadow-md">
                                                                                    New
                                                                                </span>
                                                                            )}
                                                                        </Link>
                                                                    );
                                                                })}
                                                            </div>
                                                        </div>
                                                    )}
                                                    {menuItem.alias === 'teach-for-nature' && (
                                                        <div className={cn('mega-dropdown !max-w-full', isOpen && 'is-open')}>
                                                            <div className="flex w-full items-center justify-center gap-6 p-5">
                                                                {menuItem.children.map((child, index) => {
                                                                    const showNewBadge = isItemNew(child.created_at);
                                                                    return (
                                                                        <>
                                                                            <Link
                                                                                key={index}
                                                                                onClick={closeStickyMenu}
                                                                                href={route('content.child', {
                                                                                    section: 'teach-for-nature',
                                                                                    alias: child.alias,
                                                                                })}
                                                                                className="group relative flex cursor-pointer items-center gap-3 rounded-md p-2 pe-6 transition-all duration-300 hover:bg-gray-100"
                                                                            >
                                                                                <div className="size-18 overflow-hidden rounded-md">
                                                                                    <img
                                                                                        loading="lazy"
                                                                                        src={`${VITE_APP_URL}/${child.imgdata}`}
                                                                                        className="h-full w-full object-cover"
                                                                                        alt="Butterfly Logo"
                                                                                    />
                                                                                </div>
                                                                                <p className="max-w-[20ch] text-lg text-[#1d1d1b] transition-all duration-300 hover:text-[var(--wwf-secondry)]">
                                                                                    {child.title}
                                                                                </p>
                                                                                <span className="pointer-events-none invisible absolute right-2 bottom-2 z-1 text-[var(--wwf-secondry)] opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100">
                                                                                    <CircleArrowRight className="size-5 -rotate-45" />
                                                                                </span>
                                                                                {showNewBadge && (
                                                                                    <span className="absolute top-0 left-0 z-10 -rotate-24 animate-pulse rounded bg-red-500 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase shadow-md">
                                                                                        New
                                                                                    </span>
                                                                                )}
                                                                            </Link>
                                                                            <div className="h-10 w-px bg-gray-100 last:hidden"></div>
                                                                        </>
                                                                    );
                                                                })}
                                                            </div>
                                                        </div>
                                                    )}
                                                    {menuItem.alias === 'act-for-nature' && (
                                                        <div className={cn('mega-dropdown !max-w-full', isOpen && 'is-open')}>
                                                            <div className="flex w-full items-center justify-center gap-6 p-5">
                                                                {menuItem.children.map((child, index) =>
                                                                    child.url ? (
                                                                        <a
                                                                            href={child.url}
                                                                            onClick={closeStickyMenu}
                                                                            key={index}
                                                                            target="_blank"
                                                                            className="group relative flex cursor-pointer items-center gap-3 rounded-md p-2 pe-6 transition-all duration-300 hover:bg-gray-100"
                                                                        >
                                                                            <div className="size-18 overflow-hidden rounded-md">
                                                                                <img
                                                                                    loading="lazy"
                                                                                    src={`${VITE_APP_URL}/${child.imgdata}`}
                                                                                    className="h-full w-full object-cover"
                                                                                    alt="Butterfly Logo"
                                                                                />
                                                                            </div>
                                                                            <p className="text-lg text-[#1d1d1b] transition-all duration-300 hover:text-[var(--wwf-secondry)]">
                                                                                {child.title}
                                                                            </p>
                                                                            <span className="pointer-events-none invisible absolute right-2 bottom-2 z-1 text-[var(--wwf-secondry)] opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100">
                                                                                <CircleArrowRight className="size-5 -rotate-45" />
                                                                            </span>
                                                                        </a>
                                                                    ) : (
                                                                        <Link
                                                                            href={`/${child.alias}`}
                                                                            onClick={closeStickyMenu}
                                                                            key={index}
                                                                            className="group relative flex cursor-pointer items-center gap-3 rounded-md p-2 pe-6 transition-all duration-300 hover:bg-gray-100"
                                                                        >
                                                                            <div className="size-18 overflow-hidden rounded-md">
                                                                                <img
                                                                                    loading="lazy"
                                                                                    src={`${VITE_APP_URL}/${child.imgdata}`}
                                                                                    className="h-full w-full object-cover"
                                                                                    alt="Butterfly Logo"
                                                                                />
                                                                            </div>
                                                                            <p className="text-lg text-[#1d1d1b] transition-all duration-300 hover:text-[var(--wwf-secondry)]">
                                                                                {child.title}
                                                                            </p>
                                                                            <span className="pointer-events-none invisible absolute right-2 bottom-2 z-1 text-[var(--wwf-secondry)] opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100">
                                                                                <CircleArrowRight className="size-5 -rotate-45" />
                                                                            </span>
                                                                        </Link>
                                                                    ),
                                                                )}
                                                            </div>
                                                        </div>
                                                    )}
                                                    {menuItem.alias === 'resources' && (
                                                        <div className={cn('mega-dropdown !max-w-full', isOpen && 'is-open')}>
                                                            <div className="dropdown-content mx-auto max-w-7xl !p-0">
                                                                <div className="grid grid-cols-3 gap-6">
                                                                    <div className="col-span-2 p-7.5">
                                                                        <div className="mb-5 grid grid-cols-2 gap-5">
                                                                            {menuItem.children.map((child, index) => {
                                                                                const link = getLink(child);

                                                                                return child.url ? (
                                                                                    <a
                                                                                        key={index}
                                                                                        onClick={closeStickyMenu}
                                                                                        href={link}
                                                                                        target="_blank"
                                                                                        className="header-events-item group"
                                                                                    >
                                                                                        <div className="header-events-item-image">
                                                                                            <div className="header-events-item-image_size">
                                                                                                <img
                                                                                                    loading="lazy"
                                                                                                    src={`${VITE_APP_URL}/${child.imgdata}`}
                                                                                                    alt="Stories"
                                                                                                    className="transition-all duration-300 group-hover:invert-100"
                                                                                                />
                                                                                            </div>
                                                                                        </div>
                                                                                        <div className="header-events-item-content">
                                                                                            <h3>{child.title}</h3>
                                                                                            <p>{child.hint}</p>
                                                                                        </div>
                                                                                    </a>
                                                                                ) : (
                                                                                    <Link
                                                                                        key={index}
                                                                                        onClick={closeStickyMenu}
                                                                                        href={link}
                                                                                        className="header-events-item group"
                                                                                    >
                                                                                        <div className="header-events-item-image">
                                                                                            <div className="header-events-item-image_size">
                                                                                                <img
                                                                                                    loading="lazy"
                                                                                                    src={`${VITE_APP_URL}/${child.imgdata}`}
                                                                                                    alt="Stories"
                                                                                                    className="transition-all duration-300 group-hover:invert-100"
                                                                                                />
                                                                                            </div>
                                                                                        </div>
                                                                                        <div className="header-events-item-content">
                                                                                            <h3>{child.title}</h3>
                                                                                            <p>{child.hint}</p>
                                                                                        </div>
                                                                                    </Link>
                                                                                );
                                                                            })}
                                                                        </div>
                                                                    </div>
                                                                    <div className="flex flex-col gap-3 bg-gray-100 p-7.5">
                                                                        <h3 className="custom-border-bottom-2 mb-4 font-wwf text-[22px] text-[#333]">
                                                                            Latest Resource
                                                                        </h3>
                                                                        {popupBlogs && (
                                                                            <>
                                                                                <div className="dropdown-image h-full">
                                                                                    <img
                                                                                        loading="lazy"
                                                                                        src={popupBlogs[0]?.image}
                                                                                        alt="Butterfly Logo"
                                                                                    />
                                                                                </div>
                                                                                <h4 className="text-lg font-semibold">{popupBlogs[0]?.title}</h4>
                                                                                <p className="mb-0 line-clamp-2">{popupBlogs[0]?.short}</p>
                                                                                <div className="mt-4 flex">
                                                                                    <Link
                                                                                        href={`/resource/nature-nuggets/${popupBlogs[0]?.slug}`}
                                                                                        className="dropdown-explore-link"
                                                                                    >
                                                                                        Explore
                                                                                    </Link>
                                                                                </div>
                                                                            </>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })
                                    )}
                                    {/* <div className="navbar-item">
                                        <a href="#" className="navbar-link">
                                            About Us
                                        </a>
                                    </div> */}
                                    <div
                                        className="navbar-item dropdown-container"
                                        id="otherDropdown"
                                        onMouseEnter={() => setOpenStickyMenu('other')}
                                        onMouseLeave={() => setOpenStickyMenu(null)}
                                    >
                                        <button type="button" className="navbar-link dropdown-trigger">
                                            {/* More */}
                                            {/* <i className="bi bi-filter-right nav-icon mt-1"></i> */}
                                            {/* Explore More */}
                                            <svg
                                                width="22"
                                                height="22"
                                                x="0"
                                                y="0"
                                                viewBox="0 0 24 24"
                                                className="mt-1 text-white transition-colors duration-300 hover:text-[var(--wwf-primary)]"
                                            >
                                                <g transform="matrix(-1.2900000000000005,0,0,1.2900000000000005,27.480000000000008,-3.480000000000004)">
                                                    <g>
                                                        <path
                                                            d="M20 7H4c-.6 0-1-.4-1-1s.4-1 1-1h16c.6 0 1 .4 1 1s-.4 1-1 1zM14 13H4c-.6 0-1-.4-1-1s.4-1 1-1h10c.6 0 1 .4 1 1s-.4 1-1 1zM18 19H4c-.6 0-1-.4-1-1s.4-1 1-1h14c.6 0 1 .4 1 1s-.4 1-1 1z"
                                                            fill="currentColor"
                                                            opacity="1"
                                                        ></path>
                                                    </g>
                                                </g>
                                            </svg>
                                        </button>

                                        {/* Mega Dropdown */}
                                        <div className={cn('mega-dropdown', openStickyMenu === 'other' && 'is-open')}>
                                            <div className="dropdown-content mx-auto max-w-7xl">
                                                <div className="dropdown-columns">
                                                    <div className="grid grid-cols-3 gap-12.5">
                                                        <div className="col-span-2 grid grid-cols-1 gap-x-12.5 gap-y-4 md:grid-cols-2">
                                                            {otherMenuItems?.map((menu, index) => (
                                                                <div
                                                                    key={menu.id}
                                                                    className={cn(index === 0 ? 'row-span-2' : '', 'dropdown-column flex flex-col')}
                                                                >
                                                                    <h3>{menu.title}</h3>

                                                                    <ul>
                                                                        {menu.children.map((child) => (
                                                                            <li key={child.id}>
                                                                                {child.url ? (
                                                                                    <a
                                                                                        href={child.url}
                                                                                        onClick={() => setOpenStickyMenu(null)}
                                                                                        target="_blank"
                                                                                        className="dropdown-link w-auto!"
                                                                                    >
                                                                                        <ArrowRightToLine strokeWidth={1} className="shrink-0" />
                                                                                        {child.title}
                                                                                    </a>
                                                                                ) : (
                                                                                    <Link
                                                                                        href={`/${child.alias}`}
                                                                                        onClick={() => setOpenStickyMenu(null)}
                                                                                        className="dropdown-link w-auto!"
                                                                                    >
                                                                                        <ArrowRightToLine strokeWidth={1} className="shrink-0" />
                                                                                        {child.title}
                                                                                    </Link>
                                                                                )}
                                                                            </li>
                                                                        ))}
                                                                    </ul>
                                                                </div>
                                                            ))}
                                                        </div>

                                                        {/* Static column (Latest Resource) */}
                                                        <div className="dropdown-column flex flex-col gap-2">
                                                            <h3>Latest Game</h3>
                                                            <div className="dropdown-image relative h-full! ring ring-gray-100">
                                                                <img loading="lazy" src={latestGame?.img} alt="Latest Resource" />
                                                                <Link
                                                                    href={`/resource/games/${latestGame?.alias}`}
                                                                    className="dropdown-explore-link absolute right-4 bottom-4"
                                                                >
                                                                    Play Now
                                                                </Link>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* <div className="navbar-item">
                                        <a href="#" className="navbar-link">
                                            About Us
                                        </a>
                                    </div> */}
                                </div>

                                {/* <div className="vertical-divider"></div> */}
                                {!isAuthenticated ? (
                                    <>
                                        <Link href={route('login')}>
                                            <button className="login-register-ver-2 outline-btn">
                                                <p>Login</p>
                                            </button>
                                        </Link>

                                        <Link href={route('register')}>
                                            <button className="login-register-ver-2">
                                                <p>Signup</p>
                                            </button>
                                        </Link>
                                    </>
                                ) : (
                                    <UserProfileDropdown isMobile={false} role={userRole} user={{ wwf_id, first_name, avatar, email }} />
                                )}
                                {/* <LanguageSelector />
                                <div className="cap-logo">
                                    <img loading="lazy" src="images/cap-1.jpg" width="100" alt="" />
                                </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* <div className={`mobile-menu-overlay fixed top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)] z-[9999] transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                }`} onClick={() => setIsMobileMenuOpen(false)}>
                <div className={`mobile-menu-content transition-all duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
                }`}>
                    <div className="menu-close">
                        <i className="bi bi-x"></i>
                    </div>
                    <div className="mobile-search">
                        <input type="text" placeholder="What are you looking for ?" className="mobile-search-input" />
                        <button className="mobile-search-btn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <circle cx="11" cy="11" r="8" />
                                <path d="m21 21-4.35-4.35" />
                            </svg>
                        </button>
                    </div>
                    <div className="mobile-nav-items">
                        <a href="#" className="mobile-nav-link">Inspiration</a>
                        <a href="#" className="mobile-nav-link">Products</a>
                        <a href="#" className="mobile-nav-link">Century Tools</a>
                        <a href="#" className="mobile-nav-link">Services</a>
                        <a href="#" className="mobile-nav-link">Shop Now</a>
                        <a href="#" className="mobile-nav-link">Contact Us</a>
                    </div>
                </div>
            </div> */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <div className="relative h-full w-full">
                            {/* Overlay with Fade In/Out */}
                            <motion.div
                                className="fixed top-0 left-0 z-[9999] h-screen w-full bg-[rgba(0,0,0,0.5)]"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.35 }}
                                onClick={() => setIsMobileMenuOpen(false)}
                            />

                            {/* Sliding Drawer */}
                            <motion.div
                                className="overflow-style-none fixed top-0 right-0 z-[10000] h-full w-4/5 overflow-x-hidden overflow-y-auto bg-white transition-all duration-300 ease-in-out"
                                initial={{ x: '100%' }}
                                animate={{ x: 0 }}
                                exit={{ x: '100%' }}
                                transition={{ duration: 0.35, ease: ['linear'] }}
                            >
                                {/* Close Button */}
                                <button
                                    className="menu-close self-end text-2xl text-white transition hover:text-red-500"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <i className="bi bi-x"></i>
                                </button>

                                <div className="flex items-center gap-2 bg-[#1d1d1b] p-3 pl-4">
                                    {/* <LanguageSelector /> */}
                                    {/* <GoogleTranslate /> */}
                                    <DynamicSwitcher />
                                </div>

                                {/* Nav Links */}
                                <div className="mt-2 flex w-full flex-col gap-2 p-3 pl-4">
                                    {isAllMenuLoading ? (
                                        <>
                                            <Skeleton className="h-8 w-24 rounded-sm bg-gray-200" />
                                            <Skeleton className="h-8 w-24 rounded-sm bg-gray-200" />
                                            <Skeleton className="h-8 w-24 rounded-sm bg-gray-200" />
                                            <Skeleton className="h-8 w-24 rounded-sm bg-gray-200" />
                                        </>
                                    ) : (
                                        teacherMenu.map((menuItem: any) => {
                                            const hasChildren = Array.isArray(menuItem.children) && menuItem.children.length > 0;
                                            const isExpanded = !!expanded[menuItem.alias];

                                            return (
                                                <div key={menuItem.id} className="navbar-item border-b border-gray-50 last:border-0">
                                                    <div className="flex items-center justify-between">
                                                        {menuItem.alias === 'act-for-nature' ? (
                                                            <button type="button" className="navbar-link text-left">
                                                                {menuItem.title}
                                                            </button>
                                                        ) : (
                                                            <Link
                                                                href={menuItem.url ? menuItem.url : route(menuItem.alias)}
                                                                className="navbar-link"
                                                                onClickCapture={() => setIsMobileMenuOpen(false)}
                                                            >
                                                                {menuItem.title}
                                                            </Link>
                                                        )}

                                                        {hasChildren && (
                                                            <button
                                                                type="button"
                                                                className="flex cursor-pointer items-center rounded-md bg-[var(--wwf-secondry)]/10 px-3 py-3 hover:bg-accent"
                                                                onClick={() => toggleSection(menuItem.alias)}
                                                            >
                                                                <ChevronDown
                                                                    className={`size-4 transition-transform ${isExpanded ? 'rotate-180 text-[var(--wwf-secondry)]' : 'text-black'}`}
                                                                />
                                                            </button>
                                                        )}
                                                    </div>

                                                    {hasChildren && isExpanded && (
                                                        <div id={`section-${menuItem.alias}`} className="mb-4">
                                                            <div className="flex w-full flex-col py-4">
                                                                {menuItem.children.map((child: any) => {
                                                                    const link =
                                                                        menuItem.alias === 'resources'
                                                                            ? getLink(child)
                                                                            : child.url
                                                                              ? child.url
                                                                              : `/${child.alias}`;
                                                                    const isExternal = !!child.url;

                                                                    return (
                                                                        <Fragment key={child.id}>
                                                                            {isExternal ? (
                                                                                <a
                                                                                    href={link}
                                                                                    target="_blank"
                                                                                    className="flex items-center gap-3 rounded-md p-2 hover:bg-gray-50"
                                                                                >
                                                                                    <div
                                                                                        className={cn(
                                                                                            'size-10 shrink-0 overflow-hidden rounded-md border border-gray-100',
                                                                                            menuItem.alias === 'resources' && 'p-2',
                                                                                        )}
                                                                                    >
                                                                                        <img
                                                                                            loading="lazy"
                                                                                            src={`${VITE_APP_URL}/${child.imgdata}`}
                                                                                            className="h-full w-full object-cover"
                                                                                            alt={child.title}
                                                                                        />
                                                                                    </div>
                                                                                    <div>
                                                                                        <p className="text-sm font-medium text-[#1d1d1b]">
                                                                                            {child.title}
                                                                                        </p>
                                                                                        {child.hint && (
                                                                                            <p className="line-clamp-1 text-xs text-gray-500">
                                                                                                {child.hint}
                                                                                            </p>
                                                                                        )}
                                                                                    </div>
                                                                                </a>
                                                                            ) : (
                                                                                <Link
                                                                                    href={
                                                                                        menuItem.alias === 'learn-for-nature' ||
                                                                                        menuItem.alias === 'teach-for-nature'
                                                                                            ? route('content.child', {
                                                                                                  section: menuItem.alias,
                                                                                                  alias: child.alias,
                                                                                              })
                                                                                            : link
                                                                                    }
                                                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                                                    className="flex items-center gap-3 rounded-md p-2 hover:bg-gray-50"
                                                                                >
                                                                                    <div
                                                                                        className={cn(
                                                                                            'size-10 shrink-0 overflow-hidden rounded-md border border-gray-100',
                                                                                            menuItem.alias === 'resources' && 'p-2',
                                                                                        )}
                                                                                    >
                                                                                        <img
                                                                                            loading="lazy"
                                                                                            src={`${VITE_APP_URL}/${child.imgdata}`}
                                                                                            className="h-full w-full object-cover"
                                                                                            alt={child.title}
                                                                                        />
                                                                                    </div>
                                                                                    <div>
                                                                                        <p className="text-sm font-medium text-[#1d1d1b]">
                                                                                            {child.title}
                                                                                        </p>
                                                                                        {child.hint && (
                                                                                            <p className="line-clamp-1 text-xs text-gray-500">
                                                                                                {child.hint}
                                                                                            </p>
                                                                                        )}
                                                                                    </div>
                                                                                </Link>
                                                                            )}
                                                                        </Fragment>
                                                                    );
                                                                })}

                                                                {/* Special "Latest Resource" for Resources Section */}
                                                                {/* {menuItem.alias === "resources" && latestNuggets && (
                                                                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                                                                        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Latest Resource</h4>
                                                                        <img src={latestNuggets[0]?.img} className="w-full h-24 object-cover rounded-md mb-2" alt="Latest" />
                                                                        <p className="text-sm font-bold line-clamp-1">{latestNuggets[0]?.title}</p>
                                                                        <Link
                                                                            href={`/resource/nature-nuggets/${latestNuggets[0]?.alias}`}
                                                                            className="text-[var(--wwf-secondry)] text-xs font-bold mt-1 block"
                                                                        >
                                                                            Explore →
                                                                        </Link>
                                                                    </div>
                                                                )} */}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })
                                    )}

                                    {/* Other Menu Items Section */}
                                    <div className="navbar-item">
                                        <div className="flex items-center justify-between">
                                            <span className="navbar-link">Other</span>
                                            <button
                                                type="button"
                                                className="flex items-center rounded-md bg-[var(--wwf-secondry)]/10 px-3 py-3 hover:bg-accent"
                                                onClick={() => toggleSection('others')}
                                            >
                                                <ChevronDown
                                                    className={`size-4 transition-transform ${expanded['others'] ? 'rotate-180 text-[var(--wwf-secondry)]' : 'text-black'}`}
                                                />
                                            </button>
                                        </div>
                                        {expanded['others'] && (
                                            <div className="mb-8 border-b border-gray-100">
                                                <div className="flex flex-col gap-6 p-2 py-4">
                                                    {otherMenuItems?.map((menu) => (
                                                        <div key={menu.id} className="dropdown-column">
                                                            <h3 className="mb-3 text-xs font-bold tracking-widest text-gray-400 uppercase">
                                                                {menu.title}
                                                            </h3>
                                                            <ul className="flex flex-col gap-2">
                                                                {menu.children.map((child: any) => (
                                                                    <li key={child.id}>
                                                                        {child.url ? (
                                                                            <a
                                                                                href={child.url}
                                                                                target="_blank"
                                                                                className="flex items-center gap-2 text-sm text-gray-700 hover:text-[var(--wwf-secondry)]"
                                                                            >
                                                                                <ArrowRightToLine className="size-4 shrink-0" strokeWidth={1} />
                                                                                {child.title}
                                                                            </a>
                                                                        ) : (
                                                                            <Link
                                                                                href={`/${child.alias}`}
                                                                                onClick={() => setIsMobileMenuOpen(false)}
                                                                                className="flex items-center gap-2 text-sm text-gray-700 hover:text-[var(--wwf-secondry)]"
                                                                            >
                                                                                <ArrowRightToLine className="size-4 shrink-0" strokeWidth={1} />
                                                                                {child.title}
                                                                            </Link>
                                                                        )}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    ))}
                                                    {/* Latest Game Shortcut */}
                                                    <div className="rounded-lg bg-green-50 p-3">
                                                        <p className="mb-2 text-sm font-bold">Latest Game</p>
                                                        <img
                                                            loading="lazy"
                                                            src={latestGame?.img}
                                                            alt="Latest Resource"
                                                            className="my-4 aspect-square rounded-lg"
                                                        />
                                                        <Link
                                                            href={`/resource/games/${latestGame?.alias}`}
                                                            className="inline-block rounded-full bg-[var(--wwf-secondry)] px-3 py-1 text-xs text-white"
                                                        >
                                                            Play Now
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <div className="my-4">
                                        <GoogleTranslate />
                                    </div>
                                </div>

                                {/* Footer Actions */}
                                <div className="flex w-full flex-col gap-4 px-4">
                                    {/* <button
                                                    onClick={() => switchMode("teacher")}
                                                    disabled={isPending}
                                                    className="group relative w-full flex items-center justify-center gap-3 px-3 py-3 font-medium rounded-sm transition-all duration-300 bg-[#f9fff2] border border-[#f5dfcc] text-black">
                                                    <span className="text-xs tracking-wide uppercase">Switch to <span className="font-bold">Educator Mode</span></span>
                                                </button> */}

                                    {/* <form onSubmit={handleSubmit(onSubmit)} className="relative">
                                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                                    <input
                                                        {...register("search")}
                                                        onChange={handleInputChange}
                                                        className="w-full rounded-md border border-gray-200 bg-gray-50 px-10 py-3 text-sm focus:outline-none"
                                                        placeholder="Search topics..."
                                                    />
                                                </form> */}

                                    {!isAuthenticated && (
                                        <div className="mt-8 flex flex-col gap-2">
                                            <Link href={route('login')} onClickCapture={() => setIsMobileMenuOpen(false)}>
                                                <button className="login-register-ver-2 outline-btn flex w-full justify-center">
                                                    <p>Login</p>
                                                </button>
                                            </Link>

                                            <Link href={route('register')} onClickCapture={() => setIsMobileMenuOpen(false)}>
                                                <button className="login-register-ver-2 flex w-full justify-center">
                                                    <p>SignUp</p>
                                                </button>
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        </div>
                    </>
                )}
            </AnimatePresence>
            <AnimatePresence>
                {isSearchModalOpen && (
                    <div className="fixed inset-0 z-[10001] flex items-start justify-center px-4 pt-20">
                        {/* Backdrop Overlay */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsSearchModalOpen(false)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />

                        {/* Search Container */}
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: -20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: -20 }}
                            className="relative w-full max-w-2xl overflow-hidden rounded-xl border border-[#333] bg-[#1a1a1a] shadow-2xl"
                        >
                            <div className="flex items-center gap-3 p-4">
                                <Search className="size-5 shrink-0 text-gray-400" />

                                <form onSubmit={handleSubmit(onSubmit)} className="flex-1">
                                    <input
                                        {...register('search')}
                                        autoFocus
                                        placeholder="Search topics, courses, or resources..."
                                        className="w-full bg-transparent py-2 text-lg text-white focus:outline-none"
                                        onChange={handleInputChange}
                                    />
                                </form>

                                <button
                                    onClick={() => setIsSearchModalOpen(false)}
                                    className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/10"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="border-t border-[#333] bg-[#111] px-4 py-2">
                                <p className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">Press Enter to search</p>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default HeaderTeacher;
