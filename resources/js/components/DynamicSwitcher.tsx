import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, School, Loader2, Backpack, Info, CheckCircleIcon } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useChangeMode } from '@/hooks/useChangeMode';
import { usePage, router } from '@inertiajs/react';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';
import { toast } from 'sonner';

export default function DynamicSwitcher() {
    // 1. Get auth state and active mode
    const { user, activeMode } = useAuthStore();
    const { url } = usePage();

    // 2. Get mutation state
    const { mutate: switchMode, isPending } = useChangeMode();

    /**
     * LOGIC FOR GUESTS:
     * If not logged in, we determine the mode based on the URL path.
     * This ensures the switcher shows "Educator" while on a Student page and vice versa.
     */
    // const isTeacherPath = url.startsWith('/teacher');
    const teacherRoutes = [
        '/teacher',
        '/ai-lesson-plan-generator',
        '/ai-lesson-plan-generator-result'
    ];

    const isTeacherPath = teacherRoutes.some(route =>
        url.startsWith(route)
    );
    const effectiveMode = user ? activeMode : (isTeacherPath ? 'teacher' : 'student');
    const isStudent = effectiveMode === 'student';

    // 3. Handle the toggle logic
    const handleToggle = () => {
        if (isPending) return;

        const targetMode = isStudent ? 'teacher' : 'student';

        if (user) {
            // Logged in: Use the API mutation
            switchMode(targetMode);
        } else {
            toast.success(
                targetMode === "teacher"
                    ? "Welcome to Educator Mode! Inspire, Teach, and Lead."
                    : "Welcome to Student Mode! Explore, Learn, and Grow.",
            );
            // Guest: Just navigate to the corresponding dashboard/home
            router.visit(targetMode === 'teacher' ? '/teacher' : '/');
        }
    };

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <motion.button
                    onClick={handleToggle}
                    disabled={isPending}
                    whileHover={isPending ? {} : { scale: 1.02 }}
                    whileTap={isPending ? {} : { scale: 0.95 }}
                    style={{ backfaceVisibility: 'hidden', transform: 'translateZ(0)' }}
                    className={`
                relative flex items-center gap-2 pl-1 pr-4 py-1 rounded-full border antialiased
                transition-all duration-300 ease-out shadow-sm
                ${isPending ? 'opacity-70 cursor-wait grayscale-[0.5]' : 'cursor-pointer'} 
                ${isStudent
                            ? 'bg-white border-[var(--wwf-secondry)]/20 text-[var(--wwf-secondry)] hover:border-[var(--wwf-secondry)]/30 hover:bg-orange-50'
                            : 'bg-white border-emerald-100 text-emerald-600 hover:border-emerald-200 hover:bg-emerald-50'
                        }
            `}
                >
                    {/* Icon Circle */}
                    <div className={`
                flex items-center justify-center w-8 h-8 rounded-full 
                transition-colors duration-300
                ${isStudent ? 'bg-[var(--wwf-secondry)]/20 text-[var(--wwf-secondry)]' : 'bg-emerald-100 text-emerald-600'}
            `}>
                        <AnimatePresence mode="wait">
                            {isPending ? (
                                <motion.div
                                    key="loader"
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0, opacity: 0 }}
                                >
                                    <Loader2 size={16} className="animate-spin" />
                                </motion.div>
                            ) : isStudent ? (
                                <motion.div
                                    key="student"
                                    initial={{ rotate: -90, scale: 0 }}
                                    animate={{ rotate: 0, scale: 1 }}
                                    exit={{ rotate: 90, scale: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <GraduationCap size={16} />
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="educator"
                                    initial={{ rotate: -90, scale: 0 }}
                                    animate={{ rotate: 0, scale: 1 }}
                                    exit={{ rotate: 90, scale: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <Backpack size={16} />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Text Label */}
                    <div className="relative h-5 min-w-[110px] w-[110px] overflow-hidden flex items-center">
                        <AnimatePresence mode="wait" initial={false}>
                            {isPending ? (
                                <motion.div
                                    key="switching"
                                    initial={{ y: 15, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    exit={{ y: -15, opacity: 0 }}
                                    className="absolute font-semibold text-xs uppercase tracking-tight select-none"
                                >
                                    Switching
                                </motion.div>
                            ) : (
                                <motion.div
                                    key={user ? activeMode : (isTeacherPath ? 'guest-t' : 'guest-s')}
                                    initial={{ y: 15, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    exit={{ y: -15, opacity: 0 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    className="absolute font-semibold text-[12px] uppercase select-none"
                                >
                                    {/* Logic for guest view: 
                                If on teacher path, show "Student" to allow switching back.
                                If on student path, show "Educator" to allow switching to teacher.
                            */}
                                    {/* I'm {' '} */}
                                    {isStudent ? "Student Mode" : "Educator Mode"}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.button>
            </TooltipTrigger>
            <TooltipContent side='left' className='z-[1001] shadow-xl'>
                <p className='text-xs px-1 flex items-center gap-2 py-1'>
                    <CheckCircleIcon size={14} className='text-green-500' />
                    {isStudent ? "Switch to Educator Mode" : "Switch to Student Mode"}
                </p>
            </TooltipContent>
        </Tooltip>
    );
}