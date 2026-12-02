import React from 'react'
import Button2 from './Button';

interface ResourseBannerProps {
    handleScroll: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    textBlack?: string;
    textGreen?: string;
    description?: string;
}

const ResourseBanner = ({ handleScroll, textBlack, textGreen, description }: ResourseBannerProps) => {
    
    
    return (
        <div className='w-full border-b bg-[#EFf1FE] relative overflow-hidden'>

            {/* Background Decor Elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-200/30 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-indigo-200/30 rounded-full blur-3xl pointer-events-none"></div>

            <div className='max-w-full mx-auto relative'>
                <div className="flex flex-wrap -mx-4 items-center">
                    <div className="lg:w-1/2 px-3 flex flex-col items-start pl-28 relative z-4">
                        <span className='py-1 px-4 rounded-full bg-[var(--wwf-secondry)]/20 text-[var(--wwf-secondry)] font-semibold text-sm'>Our Courses</span>
                        <h1 className='font-wwf text-[3.5rem] mb-2'>{textBlack} <span className="text-[var(--wwf-primary)]">{textGreen}</span></h1>
                        <p className='text-xl mb-10 max-w-[55ch]'>{description}</p>
                        <Button2 onClick={handleScroll} variant='secondary' className='pt-[0.6rem] pb-[0.6rem] px-6'>Browse the Course</Button2>
                    </div>
                    <div className='lg:w-1/2'>
                        <div className="intro-banner-img w-full max-h-108 h-108 overflow-hidden flex items-center">
                            <img
                                height={475}
                                src="/images/learn-7.jpg"
                                loading='lazy'
                                className='h-full w-full object-cover object-center'
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ResourseBanner