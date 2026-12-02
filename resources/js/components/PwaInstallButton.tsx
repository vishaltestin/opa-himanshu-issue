import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useEffect, useState } from 'react';

export default function PwaInstallButton() {
    const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleBeforeInstallPrompt = (e: any) => {
            // Prevent the browser's default mini-infobar
            e.preventDefault();
            // Save the event to trigger it later
            setDeferredPrompt(e);
            // Show our custom button
            setIsVisible(true);
        };

        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
        };
    }, []);

    const handleInstallClick = async () => {
        if (!deferredPrompt) return;

        // Show the browser's native install prompt
        deferredPrompt.prompt();

        // Wait for the user to respond
        const { outcome } = await deferredPrompt.userChoice;

        if (outcome === 'accepted') {
            // If they install it, hide the button permanently
            setIsVisible(false);
        }

        // Clear the saved prompt since it can't be used again
        setDeferredPrompt(null);
    };

    // If the browser hasn't fired the event, render nothing
    if (!isVisible) return null;

    return (
        <div className="fixed min-[480px]:bottom-[40px] bottom-22 min-[480px]:right-[50px] right-5 z-50">
            <Tooltip>
                <TooltipTrigger asChild>
                    <button
                        onClick={handleInstallClick}
                        className="shadow-pulse-animate flex size-13 md:size-15 cursor-pointer items-center overflow-hidden rounded-full shadow-lg"
                    >
                        <img src="/images/app-logo.webp" alt="" />
                    </button>
                </TooltipTrigger>
                <TooltipContent
                    side="left"
                    align="end"
                    sideOffset={16}
                    className="hidden md:block z-[1001] max-w-[320px] rounded-2xl ring ring-border bg-white p-5 shadow-2xl text-wrap"
                >
                    <div className="flex flex-col gap-3 w-full">
                        <div className="flex items-center gap-3">
                            <div className="flex size-8 shrink-0 items-center justify-center rounded-sm bg-primary/10">
                                <svg
                                    className="size-5 text-primary"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                    />
                                </svg>
                            </div>
                            <div>
                                <h4 className="text-base leading-tight font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                                    Download the App
                                </h4>
                            </div>
                        </div>

                        <p className="mt-0.5 text-[13px] font-medium text-primary">
                            Benefit from a faster, more focused learning experience.
                        </p>

                        <p className="text-[13px] leading-relaxed text-slate-800">
                            Access courses easily, sync across devices, and launch quickly from your taskbar or home screen.
                        </p>
                    </div>
                </TooltipContent>
            </Tooltip>
        </div>
    );
}
