import React, { useEffect, useState } from 'react';
import { Home, BookOpen, GraduationCap, CalendarDays } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link, usePage } from '@inertiajs/react';

const BottomNav = () => {
    const { url } = usePage();
    const [activeItem, setActiveItem] = useState('Home');
    const [isHidden, setHidden] = useState(false);

    const navItems = [
        { id: 'Home', icon: Home, label: 'Home', href: "/" },
        { id: 'Courses', icon: GraduationCap, label: 'Courses', href: "/learn-for-nature" },
        { id: 'Resources', icon: BookOpen, label: 'Resources', href: "/resources" },
        { id: 'Events', icon: CalendarDays, label: 'Events', href: "/events" },
    ];

    const autoHideOnScroll = true;
    const scrollThreshold = 3;


    useEffect(() => {
        if (!autoHideOnScroll) return
        let lastY = window.scrollY
        let raf = 0

        const onScroll = () => {
            if (raf) return
            raf = window.requestAnimationFrame(() => {
                const y = window.scrollY
                const delta = y - lastY
                if (Math.abs(delta) > scrollThreshold) {
                    setHidden(delta > 0)
                    lastY = y
                }
                raf = 0
            })
        }

        window.addEventListener("scroll", onScroll, { passive: true })
        return () => {
            window.removeEventListener("scroll", onScroll)
            if (raf) cancelAnimationFrame(raf)
        }
    }, [autoHideOnScroll, scrollThreshold])

    return (
        <nav className={cn("md:hidden fixed bottom-2 left-1/2 transform -translate-x-1/2 w-full max-w-md px-2 z-91 transition-all duration-300", isHidden ? "translate-y-[calc(100%+0.75rem)] opacity-0 pointer-events-none" : "translate-y-0 opacity-100",)}>
            <div className="bg-black rounded-lg shadow-lg border-t border-gray-800 p-2">
                <div className="flex justify-between items-center">
                    {navItems.map((item) => {
                        const IconComponent = item.icon;
                        const isActive = url === item.href || url.startsWith(`${item.href}/`);

                        return (
                            <Link
                                key={item.id}
                                href={item.href}
                                className={`flex flex-col items-center justify-center flex-1 py-2 px-3 rounded-md transition-all duration-200 ${isActive
                                        ? 'bg-green-900/20 text-[var(--wwf-primary)]'
                                        : 'text-white'
                                    }`}
                            >
                                <IconComponent
                                    size={18}
                                    className={`mb-1 ${isActive ? 'text-[var(--wwf-primary)]' : 'text-white'}`}
                                />
                                <span
                                    className={`text-xs ${isActive ? 'text-[var(--wwf-primary)]' : 'text-white'
                                        }`}
                                >
                                    {item.label}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
};

export default BottomNav;