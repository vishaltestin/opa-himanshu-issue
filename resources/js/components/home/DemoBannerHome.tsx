import { useIsMobile } from '@/hooks/useMobile';
import React from 'react';

export function StudentDemo() {
    const isMobile = useIsMobile();
    return (
        <>
            {isMobile ? (
                <div className="relative flex items-center justify-center">
                    <img src="/images/home/student-home-mobile-new.webp" alt="" />
                    <div className="absolute w-full top-[30%] left-1/2 -translate-x-1/2 mb-26 flex flex-col items-center gap-3">
                        <span className="w-76.5">
                            <img src="/images/home/Element-09.webp" alt="" className="fade-in-down-hero" />
                        </span>
                        <AnimatedSlogan />
                    </div>
                </div>
            ) : (
                <div className="relative flex h-[42vw] items-center justify-center overflow-hidden bg-white">
                    <img src="/images/home/Background.webp" alt="" className="absolute" />
                    <span className="absolute top-0 left-0 z-1">
                        <img src="/images/home/Elements-08.webp" alt="" className="leaf-crawl w-full" />
                    </span>
                    <div className="relative z-10 mb-26 flex flex-col items-center gap-3">
                        <span className="w-[43vw] max-w-[578px]">
                            <img src="/images/home/Element-09.webp" alt="" className="fade-in-down-hero" />
                        </span>
                        <AnimatedSlogan />
                    </div>
                    <span className="absolute bottom-0 left-0 z-4 w-[35vw]">
                        <img src="/images/home/Elements-19.webp" alt="" className="fade-in-up-hero delay-4" />
                    </span>
                    <span className="absolute bottom-[7%] -left-[0.3%] z-3 w-[25.5vw]">
                        <img src="/images/home/Element-18.webp" alt="" className="fade-in-up-hero delay-2" />
                    </span>
                    <span className="fade-in-up-hero absolute bottom-[12.5%] left-[13.2%] z-5 w-14 delay-5">
                        <img src="/images/home/Elements-20.webp" alt="" className="butterfly" />
                    </span>
                    <span className="absolute bottom-[26%] left-0 z-2 flex w-[12vw] justify-center">
                        <img src="/images/home/Elements-01.webp" alt="" className="reveal" />
                    </span>
                    <span className="absolute top-[31%] left-[7.5%] z-2 w-[5.21vw]">
                        <img src="/images/home/Elements-06.webp" alt="" className="animate-[spin_24s_infinite]" />
                    </span>
                    <span className="absolute top-[42%] left-[21%] z-2 w-[4.2vw]">
                        <img src="/images/home/Elements-07.webp" alt="" className="spin-grow-hero" />
                    </span>
                    <span className="absolute bottom-[25%] left-[16.8%] z-2 flex w-[6.8vw] justify-center">
                        <img src="/images/home/Elements-02.webp" alt="" className="reveal" />
                    </span>
                    <span className="absolute right-[19.5%] bottom-[17%] z-2 flex w-[12vw] justify-center">
                        <img src="/images/home/Elements-03.webp" alt="" className="reveal" />
                    </span>
                    <span className="absolute right-[9%] bottom-[19%] z-2 flex w-[6.8vw] justify-center">
                        <img src="/images/home/Elements-04.webp" alt="" className="reveal" />
                    </span>
                    <span className="absolute top-[20%] right-[4%] z-2 flex w-[8.81vw] justify-center">
                        <img src="/images/home/Element-20.webp" alt="" className="animate-[spin_24s_infinite_reverse]" />
                    </span>
                    <span className="absolute right-0 bottom-[37.5%] z-2 flex w-[6.8vw] justify-center">
                        <img src="/images/home/Elements-05.webp" alt="" className="reveal" />
                    </span>
                    <span className="absolute right-0 bottom-0 z-5 w-[36.5vw]">
                        <img src="/images/home/Element-19.webp" alt="" className="fade-in-up-hero delay-2" />
                    </span>
                </div>
            )}
        </>
    );
}


export function TeacherDemo() {
    const isMobile = useIsMobile();
    return (
        <>
            {isMobile ? (
                <div className="relative flex items-center justify-center">
                    <img src="/images/home/teacher-home-mobile-new.webp" alt="" />
                    <div className="absolute top-[30%] left-1/2 mb-26 flex w-full -translate-x-1/2 flex-col items-center gap-3">
                        <span className="w-76.5">
                            <img src="/images/home/Element-09.webp" alt="" className="fade-in-down-hero" />
                        </span>
                        <AnimatedSlogan />
                    </div>
                </div>
            ) : (
                <div className="relative flex h-[42vw] items-center justify-center overflow-hidden bg-white">
                    <img src="/images/home/Background.webp" alt="" className="absolute" />
                    <span className="absolute top-0 left-0 z-1">
                        <img src="/images/home/Elements-08.webp" alt="" className="leaf-crawl w-full" />
                    </span>
                    <div className="relative z-10 mb-26 flex flex-col items-center gap-3">
                        <span className="w-[43vw] max-w-[578px]">
                            <img src="/images/home/Element-09.webp" alt="" className="fade-in-down-hero" />
                        </span>
                        <AnimatedSlogan />
                    </div>
                    <span className="absolute bottom-0 left-0 z-4 w-[35vw]">
                        <img src="/images/home/Elements-19.webp" alt="" className="fade-in-up-hero delay-4" />
                    </span>
                    <span className="absolute bottom-[6.45%] left-[2.65%] z-3 w-[22.5vw]">
                        <img src="/images/home/Elements-10.webp" alt="" className="fade-in-up-hero delay-2" />
                    </span>
                    <span className="fade-in-up-hero absolute bottom-[12.5%] left-[13.2%] z-5 w-14 delay-5">
                        <img src="/images/home/Elements-20.webp" alt="" className="butterfly" />
                    </span>
                    <span className="absolute bottom-[26%] left-0 z-2 flex w-[12vw] justify-center">
                        <img src="/images/home/Elements-01.webp" alt="" className="reveal" />
                    </span>
                    <span className="absolute top-[31%] left-[7.5%] z-2 w-[5.21vw]">
                        <img src="/images/home/Elements-06.webp" alt="" className="animate-[spin_24s_infinite]" />
                    </span>
                    <span className="absolute top-[42%] left-[21%] z-2 w-[4.2vw]">
                        <img src="/images/home/Elements-07.webp" alt="" className="spin-grow-hero" />
                    </span>
                    <span className="absolute bottom-[25%] left-[16.8%] z-2 flex w-[6.8vw] justify-center">
                        <img src="/images/home/Elements-02.webp" alt="" className="reveal" />
                    </span>
                    <span className="absolute right-[19.5%] bottom-[17%] z-2 flex w-[12vw] justify-center">
                        <img src="/images/home/Elements-03.webp" alt="" className="reveal" />
                    </span>
                    <span className="absolute right-[9%] bottom-[19%] z-2 flex w-[6.8vw] justify-center">
                        <img src="/images/home/Elements-04.webp" alt="" className="reveal" />
                    </span>
                    <span className="absolute top-[20%] right-[4%] z-2 flex w-[8.81vw] justify-center">
                        <img src="/images/home/Element-20.webp" alt="" className="animate-[spin_24s_infinite_reverse]" />
                    </span>
                    <span className="absolute right-0 bottom-[37.5%] z-2 flex w-[6.8vw] justify-center">
                        <img src="/images/home/Elements-05.webp" alt="" className="reveal" />
                    </span>
                    <span className="absolute right-0 bottom-0 z-5 w-[36.5vw]">
                        <img src="/images/home/Elements-14.webp" alt="" className="fade-in-up-hero delay-2" />
                    </span>
                </div>
            )}
        </>
    );
}




const AnimatedSlogan = () => {
    const phrases = [
        { text: 'Learn', color: 'text-[var(--wwf-primary)]', glow: 'rgba(132, 204, 22, 0.5)' },
        { text: 'Today.', color: 'text-white', glow: 'transparent' },
        { text: 'Teach', color: 'text-[var(--wwf-primary)]', glow: 'rgba(132, 204, 22, 0.5)' },
        { text: 'Tomorrow.', color: 'text-white', glow: 'transparent' },
        { text: 'Act', color: 'text-[var(--wwf-primary)]', glow: 'rgba(132, 204, 22, 0.5)' },
        { text: 'Forever.', color: 'text-white', glow: 'transparent' },
    ];

    return (
        <>
            {/* keep animation CSS */}
            <style>{`
        @keyframes reveal2 {
          0% {
            opacity: 0;
            transform: translateY(30px);
            filter: blur(12px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }

        @keyframes breath {
          0%, 100% {
            text-shadow: 0 0 0px rgba(0,0,0,0);
          }
          50% {
            text-shadow: 0 0 15px var(--glow-color);
          }
        }

        /* Staggered Exit-Enter Keyframes */
        @keyframes exit-reenter {
          0%, 75% {
            transform: translateY(0);
            opacity: 1;
            filter: blur(0);
          }
          80% {
            /* Quick Exit Up */
            transform: translateY(-30px);
            opacity: 0;
            filter: blur(8px);
          }
          80.1% {
            /* Teleport to start position below */
            transform: translateY(30px);
            opacity: 0;
            filter: blur(8px);
          }
          88%, 100% {
            /* Re-enter from bottom */
            transform: translateY(0);
            opacity: 1;
            filter: blur(0);
          }
        }

        .phrase-unit {
          opacity: 0;
          display: inline-block;
          will-change: transform, opacity, filter;
        }

        /* Logic for words without glow */
        .animate-standard {
          animation: 
            reveal2 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards,
            exit-reenter 6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          animation-delay: var(--entry-delay), var(--loop-delay);
        }

        /* Logic for words with glow (breath animation added) */
        .animate-glow {
          animation: 
            reveal2 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards,
            breath 4s ease-in-out infinite,
            exit-reenter 6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          animation-delay: var(--entry-delay), var(--breath-delay), var(--loop-delay);
        }
      `}</style>

            {/* TEXT ONLY (no full screen wrapper) */}
            <p className="text-center fluid-text md:font-semibold tracking-tight">
                {phrases.map((phrase, index) => {
                    const isGlow = phrase.glow !== 'transparent';
                    const entryDelay = 0.2 + index * 0.15;
                    const loopDelay = 4 + index * 0.15; // Staggered start for the 6s loop
                    const breathDelay = 2 + index * 0.2;

                    return (
                        <React.Fragment key={index}>
                            <span
                                className={`phrase-unit ${isGlow ? 'animate-glow' : 'animate-standard'} ${phrase.color}`}
                                style={{
                                    '--glow-color': phrase.glow,
                                    '--entry-delay': `${entryDelay}s`,
                                    '--loop-delay': `${loopDelay}s`,
                                    '--breath-delay': `${breathDelay}s`,
                                }}
                            >
                                {phrase.text}
                            </span>
                            {index < phrases.length - 1 && <span className="inline-block">&nbsp;</span>}
                        </React.Fragment>
                    );
                })}
            </p>
        </>
    );
};
