import {
    CircleArrowUp
} from "lucide-react";
import { useRef, useState } from "react";




import Button2 from '@/components/Button';
import PortalLibrary from "@/components/CircleOrbit";
import Footer from "@/components/Footer";
import AppLayout from "@/layout/AppLayout";
import { Head } from "@inertiajs/react";



export default function ELibrary() {
    const [activeId, setActiveId] = useState(1);

    const categories = [
        {
            id: 1,
            title: "STORIES",
            desc: "Tales From The Wild.",
            defaultImg: "/images/h-stories-icon.png",
            hoverImg: "/images/stories-icon.png",
            bgImg: "/images/learn-1.jpg"
        },
        {
            id: 2,
            title: "COMICS",
            desc: "Learn About Nature, While Having A Laugh!",
            defaultImg: "/images/h-comicico.png",
            hoverImg: "/images/comicico.png",
            bgImg: "/images/learn-7.jpg"
        },
        {
            id: 3,
            title: "PODCASTS",
            desc: "Learn To Be A Voice For The Planet.",
            defaultImg: "/images/h-podcast-icon.png",
            hoverImg: "/images/podcast-icon.png",
            bgImg: "/images/learn-1.jpg"
        },
        {
            id: 4,
            title: "NATURE NUGGETS",
            desc: "Exciting Updates From The World Of Nature.",
            defaultImg: "/images/h-nature-nugget-icon.png",
            hoverImg: "/images/nature-nugget-icon.png",
            bgImg: "/images/learn-7.jpg"
        },
        {
            id: 5,
            title: "BIODIVERSITY EXPLORER KIT",
            desc: "Guides And Activities For Home, School, And Field",
            defaultImg: "/images/h-bioico.png",
            hoverImg: "/images/bioico.png",
            bgImg: "/images/learn-1.jpg"
        },
        {
            id: 6,
            title: "360 DEGREE EXPERIENCE",
            desc: "Virtual Exploration Of Natural Landscapes",
            defaultImg: "/images/h-expico.png",
            hoverImg: "/images/expico.png",
            bgImg: "/images/learn-7.jpg"
        },
        {
            id: 7,
            title: "BIODIVERSITY MAPS",
            desc: "Atlas For The Wild",
            defaultImg: "/images/h-bioico.png",
            hoverImg: "/images/bioico.png",
            bgImg: "/images/learn-1.jpg"
        },
        {
            id: 8,
            title: "GAMES",
            desc: "Play To Learn How To Be An Earth Hero!",
            defaultImg: "/images/h-gameico.png",
            hoverImg: "/images/gameico.png",
            bgImg: "/images/learn-7.jpg"
        },
        {
            id: 9,
            title: "VIDEOS",
            desc: "Watch To Know Why Nature Need Us.",
            defaultImg: "/images/h-videoico.png",
            hoverImg: "/images/videoico.png",
            bgImg: "/images/learn-1.jpg"
        },
        {
            id: 10,
            title: "INTERACTIVES",
            desc: "Explore Nature Like Never Before With Our Digital Interactives!",
            defaultImg: "/images/h-gameico.png",
            hoverImg: "/images/gameico.png",
            bgImg: "/images/learn-7.jpg"
        },
        {
            id: 11,
            title: "RESOURCES",
            desc: "Essential Downloads To Learn, Teach, And Act!",
            defaultImg: "/images/h-Resources-icon-01.png",
            hoverImg: "/images/Resources-icon-01.png",
            bgImg: "/images/learn-1.jpg"
        },
        {
            id: 12,
            title: "GREEN BITES",
            desc: "Quick Reads, Big Ideas!",
            defaultImg: "/images/h-expico.png",
            hoverImg: "/images/expico.png",
            bgImg: "/images/learn-7.jpg"
        },
    ];

    const leftSide = categories.slice(0, 6);
    const rightSide = categories.slice(6, 12);
    const activeItem = categories.find(c => c.id === activeId);

    // Helper to create the CONVEX curve effect (Inverted)
    const getCurveOffset = (index: number) => {
        // Top/Bottom (0,5) move closer to center (60px offset)
        // Middle (2,3) stay further out (0px offset)
        const offsets = [100, 40, 0, 0, 40, 100];

        return offsets[index] || 0;
    };

    const sectionRef = useRef<HTMLDivElement>(null);

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault(); // 👈 prevent default anchor navigation
        sectionRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };


    return (
        <>
            <Head title="Games | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />
            {/* <HeaderStudent /> */}
            <div className='w-full pt-14 border-b pb-8 bg-[#EFF2F9] relative'>
                <div className="absolute h-full w-max top-0 left-0">
                    <img className="h-full" src="/images/course-banner-bg-2.png" alt="" />
                </div>
                <div className='max-w-7xl mx-auto'>
                    <div className="flex flex-wrap -mx-4 items-center">
                        <div className="lg:w-7/12 px-3 flex flex-col items-start">
                            <p className="mb-2 inline-flex items-center rounded-sm bg-[var(--wwf-secondry)] px-2 py-0.5 text-sm font-semibold tracking-[3px] text-white sm:text-[15px]">
                                Our Courses <CircleArrowUp strokeWidth={2} className="ms-1 size-4.5 rotate-45" />
                            </p>
                            <h1 className='font-wwf text-5xl mb-4'>Learn For <span className="text-[var(--wwf-primary)]">Nature</span></h1>
                            <p className='text-xl mb-8'>Journey through classic short stories filled with adventure, <br />tragedy and fantasy.</p>
                            <Button2 onClick={handleScroll} variant='secondary' className='pt-[0.6rem] pb-[0.6rem] px-6'>Browse the Course</Button2>
                        </div>
                        <div className='lg:w-5/12 px-3 py-2'>
                            <div className="w-full flex items-center justify-end relative z-[1]">
                                <img className='h-84' src="/images/p-bg.png" alt="" />
                            </div>
                            <img src="/images/globe.gif" alt="" className="absolute -top-10 right-24 opacity-15 text-transparent mix-blend-plus-lighter w-[40%] scale-75" />
                            {/* <img src="/images/p-bg-2.png" alt="" className="absolute bott0m-[18%] w-[16rem] right-[10rem]" /> */}
                            {/* <img src="/images/p-bg-3.png" alt="" className="absolute bottom-[18%] w-[16rem] right-[2rem]" /> */}
                            <img src="/images/p-bg-4.png" alt="" className="absolute top-[42%] right-[3%] w-10 duration-1000 z-[2] zoom-in-out" />
                            <img src="/images/p-bg-5.png" alt="" className="absolute top-[15%] right-[22%] w-12 animate-bounce duration-1000 z-[2]" />
                            <div className="absolute bottom-[15%] right-[13rem] z-[2]">
                                <div className="audio-control">
                                    <div className="waveform">
                                        {Array.from({ length: 50 }).map((_, i) => {
                                            const height = Math.floor(Math.random() * 35) + 10; // 10–35px
                                            const delay = (i % 7) * 0.1; // cycles every 7
                                            return (
                                                <div
                                                    key={i}
                                                    className="wave-bar"
                                                    style={{
                                                        height: `${height}px`,
                                                        animationDelay: `${delay}s`,
                                                    }}
                                                ></div>
                                            );
                                        })}
                                    </div>
                                    {/* <div className="play-btn bg-white/30 backdrop-blur-xl border">
                                        <Mic className="size-5 text-white" />
                                    </div> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <section className="pt-8 pb-28 scroll-mt-28" ref={sectionRef} id="target">
                <div className="mx-auto max-w-7xl">
                    <div className="flex w-full gap-6 justify-between items-start">
                        <div className="flex md:flex-row md:items-center justify-center">
                            {/* <h2 className="font-wwf mb-2 text-3xl flex-shrink-0 leading-snug font-normal sm:text-4xl md:mb-4 md:text-6xl md:leading-[1.3]">
                                Stories
                            </h2>
                            <img src="/images/arrow.png" alt="" loading="lazy" className="hidden h-20 rotate-[-9deg] lg:block" /> */}
                            {/* <p className="max-w-prose text-lg">
                                Learn at every step of the way as you explore our exciting range of nature games!
                            </p> */}
                        </div>
                    </div>
                    <PortalLibrary />
                </div>
            </section>
            <Footer />
        </>
    );
}


ELibrary.layout = (page: React.ReactNode) => <AppLayout children={page} />;