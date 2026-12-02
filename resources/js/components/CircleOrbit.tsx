import { useMenu } from '@/hooks/useMenu';
import { VITE_APP_URL } from '@/lib/app-url';
import { useAuthStore } from '@/store/authStore';
import { Link } from '@inertiajs/react';
import { ArrowRight, Loader2 } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';

const PortalLibrary: React.FC = () => {
    const { activeMode } = useAuthStore();
    const mode = activeMode ?? 'student';

    const { data: menuData, isLoading, isError } = useMenu(mode);

    const [activeId, setActiveId] = useState<number | null>(null);
    const [isHovering, setIsHovering] = useState<boolean>(false);

    const orbitItems = useMemo(() => {
        if (!menuData) return [];
        const resourceCategory = menuData.find((item: any) => item.id === 6);
        return resourceCategory?.children || [];
    }, [menuData]);

    useEffect(() => {
        if (orbitItems.length > 0 && activeId === null) {
            setActiveId(orbitItems[0].id);
        }
    }, [orbitItems, activeId]);

    // 3. Auto-rotation logic (Desktop only)
    useEffect(() => {
        if (isHovering || orbitItems.length === 0) return;

        const interval = setInterval(() => {
            if (window.innerWidth < 768) return;

            setActiveId((currentId) => {
                const currentIndex = orbitItems.findIndex((c: any) => c.id === currentId);
                const nextIndex = (currentIndex + 1) % orbitItems.length;
                return orbitItems[nextIndex].id;
            });
        }, 3000);
        return () => clearInterval(interval);
    }, [isHovering, orbitItems]);

    const activeItem = useMemo(() => orbitItems.find((c: any) => c.id === activeId), [activeId, orbitItems]);

    // Loading State
    if (isLoading)
        return (
            <div className="flex h-screen items-center justify-center bg-black/10">
                <Loader2 className="animate-spin text-green-600" size={48} />
            </div>
        );
    if (isError || orbitItems.length === 0) return null;

    return (
        <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-[url('/images/elibrary_main.jpg')] bg-cover py-8 font-sans text-gray-800 before:absolute before:top-0 before:left-0 before:z-1 before:h-full before:w-full before:bg-[rgba(0,0,0,0.5)] before:content-[''] sm:min-h-screen sm:py-38">
            {/* MOBILE VIEW: Grid Layout (Circle style) */}
            <div className="relative z-10 grid grid-cols-3 gap-4 px-4 md:hidden">
                {orbitItems.map((item: any) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveId(item.id)}
                        className={`flex flex-col items-center gap-2 rounded-xl p-2 ring ring-gray-700 transition-all ${activeId === item.id ? 'bg-[var(--wwf-primary)]' : 'bg-gray-100'}`}
                    >
                        <img
                            src={`${VITE_APP_URL}${item.imgdata}`}
                            className={`h-10 w-10 object-contain ${activeId === item.id ? 'brightness-0 invert' : ''}`}
                            alt={item.title}
                        />
                        <span className={`text-center text-[9px] leading-tight font-bold uppercase ${activeId === item.id ? 'text-white' : 'text-black'}`}>{item.title}</span>
                    </button>
                ))}
            </div>

            {/* DESKTOP VIEW: Your EXACT Orbit Design */}
            <div className="relative z-1 hidden h-full w-full scale-[0.85] items-center justify-center py-12 md:flex md:scale-100">
                {/* 1. THE REVOLVING LAYER */}
                <div
                    className="animate-orbit absolute flex h-[340px] w-[340px] items-center justify-center md:h-[700px] md:w-[700px]"
                    style={{ animationPlayState: isHovering ? 'paused' : 'running' }}
                >
                    <div className="pointer-events-none absolute inset-0 rounded-full border border-gray-200"></div>
                    <div className="pointer-events-none absolute inset-[-40px] animate-[spin_120s_linear_infinite] rounded-full border border-dashed border-gray-200 opacity-50"></div>

                    {orbitItems.map((item: any, index: number) => {
                        const angle = (index / orbitItems.length) * 2 * Math.PI - Math.PI / 2;
                        const radius = 50;
                        const x = Math.cos(angle) * radius;
                        const y = Math.sin(angle) * radius;

                        return (
                            <div
                                key={item.id}
                                className="absolute -mt-7 -ml-7 flex h-14 w-14 items-center justify-center md:-mt-10 md:-ml-10 md:h-20 md:w-20"
                                style={{ left: `${50 + x}%`, top: `${50 + y}%` }}
                            >
                                <button
                                    onMouseEnter={() => {
                                        setActiveId(item.id);
                                        setIsHovering(true);
                                    }}
                                    onMouseLeave={() => setIsHovering(false)}
                                    onClick={() => setActiveId(item.id)}
                                    className={`group animate-counter-orbit relative flex h-full w-full cursor-pointer items-center justify-center rounded-full shadow-sm transition-all duration-500 ${
                                        activeId === item.id
                                            ? 'z-20 scale-125 bg-[var(--wwf-primary)] shadow-xl ring-4 ring-white'
                                            : 'z-10 border border-gray-200 bg-white hover:scale-110'
                                    }`}
                                    style={{ animationPlayState: isHovering ? 'paused' : 'running' }}
                                >
                                    <img
                                        src={`${VITE_APP_URL}${item.imgdata}`}
                                        alt={item.title}
                                        /* INVERT LOGIC: 
                                           If active, make icon white (brightness-0 invert). 
                                           If inactive, keep original (or apply subtle grayscale if desired).
                                        */
                                        className={`h-10 w-10 object-contain transition-all ${activeId === item.id ? 'brightness-0 invert' : ''}`}
                                    />
                                </button>
                            </div>
                        );
                    })}
                </div>
                <div className="relative z-10 h-[480px] w-[480px] rounded-full">
                    <div className="group relative h-full w-full overflow-hidden rounded-full border-[10px] border-white bg-white shadow-2xl transition-all duration-700">
                        {activeItem && (
                            <>
                                {/* Using a placeholder or item image for the background circle */}
                                <div className="absolute inset-0 bg-green-900">
                                    <img
                                        key={activeItem.id}
                                        src={`${VITE_APP_URL}${activeItem.imgdata}`}
                                        className="absolute inset-0 h-full w-full scale-150 object-cover opacity-30 blur-sm"
                                    />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-white">
                                    <div className="mb-4 scale-110 transform text-white/90 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)] transition-all duration-500">
                                        <img src={`${VITE_APP_URL}${activeItem.imgdata}`} className="h-12 w-12 object-contain brightness-0 invert" />
                                    </div>
                                    <h2 className="mb-2 font-wwf text-3xl leading-none md:text-4xl">{activeItem.title}</h2>
                                    <p className="mb-6 max-w-[300px] text-sm font-medium text-white/90">{activeItem.hint}</p>
                                    <Link
                                        href={`/resource/${activeItem.path}`}
                                        className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--wwf-primary)] text-white shadow-lg transition-transform hover:scale-110 hover:bg-[var(--wwf-secondry)]"
                                    >
                                        <ArrowRight size={20} />
                                    </Link>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* MOBILE ACTIVE CARD (Details for the grid selection) */}
            <div className="relative z-10 mt-6 w-[90%] rounded-2xl bg-white p-6 md:hidden">
                <h2 className="font-wwf text-2xl text-[var(--wwf-primary)]">{activeItem?.title}</h2>
                <p className="mt-1 text-sm text-gray-600">{activeItem?.hint}</p>

                {/* Replaced <button> with Inertia <Link> so it actually navigates */}
                {activeItem && (
                    <Link
                        href={`/resource/${activeItem.path}`}
                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--wwf-primary)] py-3 font-bold text-white uppercase"
                    >
                        Explore <ArrowRight size={18} />
                    </Link>
                )}
            </div>
        </div>
    );
};

export default PortalLibrary;
