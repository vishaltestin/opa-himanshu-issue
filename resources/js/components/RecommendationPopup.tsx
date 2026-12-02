import { useEffect, useState } from "react";
import {
    GraduationCap,
    BookOpen,
    FileText,
    X,
} from "lucide-react";

import { useRecommendationPopup } from "@/hooks/useRecommendationPopup";
import { useAuthStore } from "@/store/authStore";
import { Link } from "@inertiajs/react";

const DISMISSED_PERMANENTLY_KEY = "recommendation_dismissed_permanently";

// TYPES
interface PopupContent {
    title: string;
    description: React.ReactNode;
    primaryText: string;
    secondaryText: string;
    icon: React.ReactNode;
    theme: "green" | "orange" | "black";
    link: string;
}

// CONTENT
const contents: PopupContent[] = [
    {
        title: "Ready to Start Learning?",
        description: (
            <>
                Join now and begin your <span className="text-[var(--wwf-primary)] font-semibold">learning journey</span> today.
            </>
        ),
        primaryText: "Enrol Now",
        secondaryText: "Close",
        icon: <GraduationCap className="text-[var(--wwf-primary)]" />,
        theme: "green",
        link: "/login"
    },
    // {
    //     title: "For Teachers",
    //     description: (
    //         <>
    //             Explore courses for{" "}
    //             <span className="text-[var(--wwf-secondry)] font-semibold">educators</span>
    //         </>
    //     ),
    //     primaryText: "Start",
    //     secondaryText: "Browse",
    //     icon: <BookOpen className="text-[var(--wwf-secondry)]" />,
    //     theme: "orange",
    // },
    // {
    //     title: "New Resource",
    //     description: (
    //         <>
    //             Explore our{" "}
    //             <span className="text-gray-600 font-semibold">new material</span>
    //         </>
    //     ),
    //     primaryText: "Explore",
    //     secondaryText: "Close",
    //     icon: <FileText className="text-gray-600" />,
    //     theme: "black",
    // },
];

const theme = {
    green: {
        bg: "bg-[var(--wwf-primary)]/10",
        btn: "bg-[var(--wwf-primary)] hover:bg-[var(--wwf-primary)]/90",
    },
    orange: {
        bg: "bg-[var(--wwf-secondry)]/10",
        btn: "bg-[var(--wwf-secondry)] hover:bg-[var(--wwf-secondry)]/90",
    },
    black: {
        bg: "bg-black/10",
        btn: "bg-black hover:bg-black/90",
    },
};

export default function RecommendationPopup() {
    const { isOpen, open, close } = useRecommendationPopup();
    const [index, setIndex] = useState(0);
    const [dontShowAgain, setDontShowAgain] = useState(false);

    // MOCK AUTH CHECK: Replace this with your actual auth hook (e.g., useAuth())
    const { isAuthenticated } = useAuthStore();

    const isLoggedIn = isAuthenticated;

    useEffect(() => {
        // 1. NEVER show if user is logged in
        if (isLoggedIn) return;

        // 2. Check if user explicitly clicked "Don't ask again" in a past session
        const isPermanentlyDismissed = localStorage.getItem(DISMISSED_PERMANENTLY_KEY);
        if (isPermanentlyDismissed === "true") return;

        // 3. Stop if we've finished the current session's sequence
        if (index >= contents.length) return;

        // 4. Timer Logic
        if (!isOpen) {
            const delay = index === 0 ? 120000 : 80000;
            const timer = setTimeout(() => {
                open();
            }, delay);

            return () => clearTimeout(timer);
        }
    }, [index, isOpen, open, isLoggedIn]);

    const handleNext = () => {
        // If the checkbox was ticked, save to localStorage before moving on
        if (dontShowAgain) {
            localStorage.setItem(DISMISSED_PERMANENTLY_KEY, "true");
        }

        close();
        setTimeout(() => {
            setIndex((prev) => prev + 1);
        }, 300);
    };

    if (!isOpen || index >= contents.length || isLoggedIn) return null;

    const current = contents[index];



    const activeTheme = theme[current.theme];

    return (
        <div className="hidden md:block fixed z-[91] bottom-6 left-6">
            <div className="w-full md:w-[330px] bg-white rounded-2xl shadow-2xl p-4 animate-slideUp relative">
                <button onClick={handleNext} className="absolute cursor-pointer right-4 top-4 text-gray-400 hover:text-gray-600">
                    <X size={20} />
                </button>

                <div className={`p-4 rounded-xl w-fit ${activeTheme.bg}`}>
                    {current.icon}
                </div>

                <h2 className="text-xl font-bold mt-4">{current.title}</h2>
                <p className="text-slate-900 mt-2">{current.description}</p>

                {/* Don't ask again Checkbox */}
                {/* <div className="flex items-center gap-2 mt-4 text-sm text-gray-500">
                    <input
                        type="checkbox"
                        id="dontShow"
                        checked={dontShowAgain}
                        onChange={(e) => setDontShowAgain(e.target.checked)}
                        className="rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                    />
                    <label htmlFor="dontShow" className="cursor-pointer">Don't show this again</label>
                </div> */}
                <div className="grid grid-cols-2 gap-4 mt-4">
                    <Link href={current.link}
                        onClick={handleNext}
                        className={`w-full font-wwf text-xl flex justify-center items-center cursor-pointer text-white pt-1.5 pb-3 rounded-lg transition-colors ${activeTheme.btn}`}
                    >
                        {current.primaryText}
                    </Link>

                    <button
                        onClick={handleNext}
                        className="w-full font-wwf text-xl cursor-pointer custom-border-slate-200 pt-1.5 pb-3 rounded-lg hover:bg-gray-50 transition-colors text-gray-600"
                    >
                        Close
                    </button>
                </div>

                {/* Progress indicators */}
                {/* <div className="flex gap-2 mt-4">
                    {contents.map((_, i) => (
                        <div
                            key={i}
                            className={`h-1 rounded-full transition-all ${i === index ? "w-6 bg-gray-400" : "w-2 bg-gray-200"
                                }`}
                        />
                    ))}
                </div> */}
            </div>
        </div>
    );
}