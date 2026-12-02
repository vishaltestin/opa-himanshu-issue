import React from 'react';
import { ArrowRight } from 'lucide-react';
import Button2 from './Button';

interface ElibBannerProps {
    handleScroll: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    textBlack: string;
    textGreen: string;
    description: string;
}

// Main App Component
const ElibBanner = ({ handleScroll, textBlack, textGreen, description }: ElibBannerProps) => {
    return (
        <div className="relative w-full bg-gradient-to-r from-[#F9FAFB] to-[#E6F7F1] overflow-hidden min-h-[450px] flex items-center">

            {/* 1. Dotted Background (Top Left) */}
            <div className="absolute top-0 left-0 z-0 animate-fade-in-down">
                <img
                    src="/images/breadcrumb-1-1.png"
                    alt="dotted-shape"
                    className="w-auto h-auto opacity-60 md:opacity-100"
                />
            </div>

            {/* 2. Circular Lines Background (Right Side - Behind Image) */}
            <div className="absolute top-1/2 right-0 md:right-10 transform -translate-y-1/2 z-0">
                <img
                    src="/images/breadcrumb-1-2.png"
                    alt="circular-lines"
                    className="w-[300px] md:w-[500px] lg:w-auto h-auto opacity-80"
                />
            </div>

            {/* --- Main Content Container --- */}
            <div className="max-w-7xl mx-auto relative z-10 w-full">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12">

                    {/* Left Side: Text Content */}
                    <div className="w-full md:w-1/2 flex flex-col items-start">
                        <span className='py-1 px-4 mb-4 rounded-full bg-[var(--wwf-secondry)]/20 text-[var(--wwf-secondry)] font-semibold text-sm'>Our Courses</span>
                        <h1 className='font-wwf text-5xl mb-4'>{textBlack} <span className="text-[var(--wwf-primary)]">{textGreen}</span></h1>
                        <p className='text-xl mb-8'>{description}</p>
                        <Button2 onClick={handleScroll} variant='secondary' className='pt-[0.6rem] pb-[0.6rem] px-6'>Browse the Course</Button2>
                        {/* <div className="relative inline-block">
                                <h1 className='font-wwf text-5xl mb-4'>Learn For <span className="text-[var(--wwf-primary)]">Nature</span></h1>
                                
                                <div className="absolute -bottom-2 left-0 w-full h-4 z-0">
                                    <svg viewBox="0 0 200 20" className="w-full h-full" preserveAspectRatio="none">
                                        <path d="M5,15 Q50,5 90,12 T180,5" fill="none" stroke="#FFC107" strokeWidth="12" strokeLinecap="round" className="opacity-40" />
                                        <path d="M10,12 Q60,18 110,10 T190,14" fill="none" stroke="#FFC107" strokeWidth="8" strokeLinecap="round" className="opacity-60" />
                                    </svg>
                                </div>
                            </div>
                            <p className='text-xl mb-8'>Journey through classic short stories filled with adventure, <br />tragedy and fantasy.</p>
                            <Button2 onClick={handleScroll} variant='secondary' className='pt-[0.6rem] pb-[0.6rem] px-6'>Browse the Course</Button2> */}
                    </div>

                    {/* Right Side: Main Image */}
                    <div className="w-full md:w-1/2 flex justify-center md:justify-end relative">
                        {/* The Main Image needs to be styled with rounded corners to match reference */}
                        <div className="relative z-10 max-w-[512px] max-h-[290px]">
                            <img
                                src="/images/learn-7.jpg"
                                alt="Event Speaker"
                                className="rounded-lg shadow-xl w-full h-full object-cover"
                            />
                            <div className="absolute -left-8 -top-8 -z-1 animate-[spin_24s_linear_infinite] opacity-80">
                                <img src="/images/icon-2.webp" alt="" />
                            </div>
                            <div className="absolute -right-12 -bottom-12 animate-[spin_24s_linear_infinite]">
                                <img src="/images/icon-3.webp" alt="" />
                            </div>
                            {/* Decorative border outline effect (optional, to enhance depth) */}
                            <div className="absolute -inset-4 custom-border-primary-2 rounded-lg -z-10 hidden lg:block opacity-50"></div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ElibBanner;