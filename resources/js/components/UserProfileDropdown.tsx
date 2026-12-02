import { useLogout } from '@/hooks/useAuth';
import axios from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import { useQuery } from '@tanstack/react-query';
import { BellRing, BookOpenText, ChevronDown, ChevronUp, CircleHelp, LayoutDashboard, LogOut, UserPen } from 'lucide-react';
import { useState } from 'react';
import { Dropdown } from './ui/dropdown/Dropdown';
import { DropdownItem } from './ui/dropdown/DropdownItem';
import { cn } from '@/lib/utils';

interface User {
    wwf_id: number | undefined;
    first_name: string | undefined;
    avatar?: string | null | undefined;
    email: string | undefined;
}

interface UserProfileDropdownProps {
    user: User;
    isMobile?: boolean;
    role: string | null;
    className?: string;
}

export default function UserProfileDropdown({ user, isMobile = false, role, className }: UserProfileDropdownProps) {
    // FIX: Removed "!user.role" check.
    // If user exists, we should show the dropdown, even if role is missing.
    // if (!user) return null;

    const [isOpen, setIsOpen] = useState(false);

    const logoutZustand = useAuthStore((state) => state.logout);

    const logoutMutation = useLogout();

    const handleLogout = () => {
        // 1. Call the server-side logout first
        logoutMutation.mutate(undefined, {
            onSuccess: () => {
                // 2. ONLY clear state after server success
                logoutZustand();
                // The router.visit('/') inside useLogout hook will then handle the redirect
            },
            onError: () => {
                // Optional: keep state if logout fails so user isn't stuck
                console.error('Logout failed');
            },
        });
    };

    // Fallback to 'home' if role is missing
    const userDashboardRoute = role ? `${role}-dashboard` : 'home';

    const { data: notifications = [] } = useQuery({
        queryKey: ['notification'],
        queryFn: async () => {
            const response = await axios.post('/opa-notification');
            const data = response.data;
            let items = [];

            // 1. Process Courses
            if (data?.Courses) {
                data.Courses.forEach((menu) => {
                    if (menu.courses) {
                        menu.courses.forEach((course) => {
                            items.push({ date: course.created_at });
                        });
                    }
                });
            }

            // 2. Process Resources
            if (data?.Resources) {
                data.Resources.forEach((menu) => {
                    const resourcesArray = Array.isArray(menu.resources) ? menu.resources : menu.resources ? [menu.resources] : [];

                    resourcesArray.forEach((resource) => {
                        items.push({ date: resource.created_at });
                    });
                });
            }

            return items;
        },
        // Keep data fresh for 5 minutes to prevent spamming your API from the header
        staleTime: 1000 * 60 * 5,
    });

    // Calculate how many notifications are from "today"
    const today = new Date().toDateString();
    const newNotificationsCount = notifications.filter((notification) => new Date(notification.date).toDateString() === today).length;

    function toggleDropdown() {
        setIsOpen(!isOpen);
    }

    function closeDropdown() {
        setIsOpen(false);
    }

    return (
        <div className="relative">
            <button onClick={toggleDropdown} className="dropdown-toggle group flex cursor-pointer items-center text-gray-700 dark:text-gray-400">
                <span className="mr-1 h-7 w-7 overflow-hidden rounded-full lg:h-8 lg:w-8 bg-white">
                    <img src={user?.avatar ? `/${user.avatar}` : '/images/WWF_Logo.jpg'} width={40} height={40} alt="User" className="h-full w-full object-cover" />
                </span>

                {!isMobile && (
                    <>
                        <p className="ms-1 text-white lg:text-lg">Hi! {(user?.first_name?.trim() || user?.email?.split('@')[0])?.split(/\s+/)[0]}</p>
                        {isOpen ? (
                            <ChevronUp className="size-4 text-[var(--wwf-secondry)]" />
                        ) : (
                            <ChevronDown className="size-4 text-gray-300 transition-all duration-300 group-hover:text-[var(--wwf-secondry)]" />
                        )}
                    </>
                )}
            </button>

            <Dropdown
                isOpen={isOpen}
                onClose={closeDropdown}
                className={cn("absolute -right-13 sm:right-0 mt-[17px] flex w-[260px] flex-col rounded-md border border-gray-200 bg-white p-3 shadow-lg dark:border-gray-800", className)}
            >
                <div>
                    <span className="text-theme-sm block font-medium text-gray-700 dark:text-gray-400">{user.first_name}</span>
                    <span className="text-theme-xs mt-0.5 block text-sm text-gray-500 dark:text-gray-400">
                        My Id: WWF-INOPA#{user.wwf_id} <span className="font-medium">{role || 'Student'}</span>
                    </span>
                </div>

                <ul className="flex flex-col gap-1 border-b border-gray-200 py-2 lg:pt-4 lg:pb-3 dark:border-gray-800">
                    <li>
                        <DropdownItem
                            onItemClick={closeDropdown}
                            tag="a"
                            // Ensure route exists or fallback to #
                            to={route().has(userDashboardRoute) ? route(userDashboardRoute) : '#'}
                            className="group text-theme-sm flex items-center gap-3 rounded-lg px-2 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-700 lg:px-3 lg:py-2 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
                        >
                            <LayoutDashboard
                                strokeWidth={1.5}
                                className="size-5 text-gray-500 group-hover:text-gray-700 lg:size-6 dark:group-hover:text-gray-300"
                            />
                            My Dashboard
                        </DropdownItem>
                    </li>
                    <li>
                        <DropdownItem
                            onItemClick={closeDropdown}
                            tag="a"
                            // Ensure route exists or fallback to #
                            to="/edit-profile"
                            className="group text-theme-sm flex items-center gap-3 rounded-lg px-2 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-700 lg:px-3 lg:py-2 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
                        >
                            <UserPen
                                strokeWidth={1.5}
                                className="size-5 text-gray-500 group-hover:text-gray-700 lg:size-6 dark:group-hover:text-gray-300"
                            />
                            Manage Profile
                        </DropdownItem>
                    </li>

                    {role === 'teacher' && (
                        <li>
                            <DropdownItem
                                onItemClick={closeDropdown}
                                tag="a"
                                to="/create-lesson-plan"
                                className="group text-theme-sm flex items-center gap-3 rounded-lg px-2 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-700 lg:px-3 lg:py-2 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
                            >
                                <BookOpenText
                                    strokeWidth={1.5}
                                    className="size-5 text-gray-500 group-hover:text-gray-700 lg:size-6 dark:group-hover:text-gray-300"
                                />
                                Create Lesson Plan
                            </DropdownItem>
                        </li>
                    )}
                    <li>
                        <DropdownItem
                            onItemClick={closeDropdown}
                            tag="a"
                            to="/notifications" // Changed 'to' to 'href' for standard HTML/Inertia links if needed
                            className="group text-theme-sm flex items-center gap-3 rounded-lg px-2 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-700 lg:px-3 lg:py-2 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
                        >
                            <BellRing
                                strokeWidth={1.5}
                                className="size-5 text-gray-500 group-hover:text-gray-700 lg:size-6 dark:group-hover:text-gray-300"
                            />
                            Notifications
                            {newNotificationsCount > 0 && (
                                <span className="flex flex-1 items-center justify-end">
                                    <span className="top-0 right-0 flex size-4 items-center justify-center rounded-full bg-red-600 text-xs font-semibold text-white">
                                        {newNotificationsCount}
                                    </span>
                                </span>
                            )}
                        </DropdownItem>
                    </li>
                    <li>
                        <DropdownItem
                            onItemClick={closeDropdown}
                            tag="a"
                            to="/contact" // Changed 'to' to 'href' for standard HTML/Inertia links if needed
                            className="group text-theme-sm flex items-center gap-3 rounded-lg px-2 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-700 lg:px-3 lg:py-2 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
                        >
                            <CircleHelp
                                strokeWidth={1.5}
                                className="size-5 text-gray-500 group-hover:text-gray-700 lg:size-6 dark:group-hover:text-gray-300"
                            />
                            Help and Support
                        </DropdownItem>
                    </li>
                </ul>
                <button
                    onClick={handleLogout}
                    className="group text-theme-sm mt-1 flex w-full cursor-pointer items-center gap-3 rounded-lg px-2 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-700 lg:mt-3 lg:px-4 lg:py-2 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
                >
                    <LogOut strokeWidth={1.5} className="size-5 text-gray-500 group-hover:text-gray-700 lg:size-6 dark:group-hover:text-gray-300" />
                    Log out
                </button>
            </Dropdown>
        </div>
    );
}
