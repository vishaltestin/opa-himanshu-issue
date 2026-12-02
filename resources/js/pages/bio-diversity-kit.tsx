import { Button } from "@/components/ui/button";
import {
    ArrowDownWideNarrow,
    CircleArrowUp,
    Globe,
    Heart,
    ListFilter
} from "lucide-react";
import { useRef, useState } from "react";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog";
import { Textarea } from '@/components/ui/textarea';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

import { Accordion, AccordionContent, AccordionItem } from '@/components/ui/accordion';

import Button2 from '@/components/Button';
import Footer from "@/components/Footer";
import AppLayout from "@/layout/AppLayout";
import { cn } from "@/lib/utils";
import { Head } from "@inertiajs/react";



export default function BioDiversityKit() {
    const [activeId, setActiveId] = useState(1);

    const [openItem, setOpenItem] = useState<string | undefined>(undefined);
    const [feedbackDialogOpen, setFeedbackDialogOpen] = useState(false);
    const [feedback, setFeedback] = useState("");

    const [kit, setKit] = useState([
        {
            language: "English",
            title: "Biodiversity Explorer Kit",
            description: "This 'Biodiversity Explorer Kit' is for simply anybody to fall in love with biodiversity in your backyard. This kit comprises a series of guides to observe and document life around you, it is designed to help you get started in engaging with and learning about the fascinating flora and fauna that we share our world with.",
            image: "/images/new.jpeg",
            link: "#",
            likes: 10,
            isLiked: true,
        },
        {
            language: "Hindi",
            title: "Biodiversity Explorer Kit",
            description: "This 'Biodiversity Explorer Kit' is for simply anybody to fall in love with biodiversity in your backyard. This kit comprises a series of guides to observe and document life around you, it is designed to help you get started in engaging with and learning about the fascinating flora and fauna that we share our world with.",
            image: "/images/new.jpeg",
            link: "#",
            likes: 10,
            isLiked: true,
        },
        {
            language: "Tamil",
            title: "Biodiversity Explorer Kit",
            description: "This 'Biodiversity Explorer Kit' is for simply anybody to fall in love with biodiversity in your backyard. This kit comprises a series of guides to observe and document life around you, it is designed to help you get started in engaging with and learning about the fascinating flora and fauna that we share our world with.",
            image: "/images/new.jpeg",
            link: "#",
            likes: 10,
            isLiked: true,
        },
        {
            language: "Marathi",
            title: "Biodiversity Explorer Kit",
            description: "This 'Biodiversity Explorer Kit' is for simply anybody to fall in love with biodiversity in your backyard. This kit comprises a series of guides to observe and document life around you, it is designed to help you get started in engaging with and learning about the fascinating flora and fauna that we share our world with.",
            image: "/images/new.jpeg",
            link: "#",
            likes: 10,
            isLiked: true,
        },
    ])

    const handleLike = (index: number) => {
        setKit(prev =>
            prev.map((item, i) => {
                if (i === index) {
                    const isLiked = !item.isLiked;
                    const updatedLikes = isLiked ? item.likes + 1 : Math.max(item.likes - 1, 0);

                    if (isLiked && !item.isLiked) {
                        setFeedbackDialogOpen(true);
                        setFeedback(""); // Reset feedback text
                    }

                    return { ...item, isLiked, likes: updatedLikes };
                }
                return item;
            })
        );
    };

    const handleSubmitFeedback = () => {
        // Handle feedback submission here
        // console.log("Feedback submitted:", feedback);
        setFeedbackDialogOpen(false);
        setFeedback("");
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
                    <div className="flex w-full gap-6 justify-between items-center">
                        <div className="flex md:flex-row md:items-center justify-center">
                            {/* <h2 className="font-wwf mb-2 text-3xl flex-shrink-0 leading-snug font-normal sm:text-4xl md:mb-4 md:text-6xl md:leading-[1.3]">
                                Stories
                            </h2>
                            <img src="/images/arrow.png" alt="" loading="lazy" className="hidden h-20 rotate-[-9deg] lg:block" /> */}
                            <p className="max-w-prose text-lg">
                                Choose from our huge collection of nature and wildlife storybooks for all age-groups!
                            </p>
                        </div>
                        <div className='flex items-center gap-3 p-1 border custom-border-primary rounded-full border-[var(--wwf-primary)] group cursor-pointer select-none' onClick={() => setOpenItem(openItem === "item-1" ? undefined : "item-1")}>
                            <Button variant="grn" className='pb-0 rounded-full py-4 px-4 h-12 w-12 group-hover:bg-[var(--wwf-primary)]/80'>
                                <ListFilter />
                            </Button>
                            <span className='font-medium text-gray-800 pr-3'>Refine by Filter</span>
                        </div>
                    </div>
                    <Accordion type="single" collapsible value={openItem} onValueChange={setOpenItem} className='mt-8'>
                        <AccordionItem value="item-1">
                            <AccordionContent>
                                <div className="flex flex-wrap">
                                    <div className="px-3 lg:w-5/6">
                                        {/* <Search2 /> */}
                                    </div>
                                    <div className="px-3 lg:w-1/6">
                                        <div className="flex h-full items-center gap-2 rounded-full border border-gray-300 bg-gray-100 px-3 py-2">
                                            <div className="flex h-[50px] min-w-[50px] flex-shrink-0 items-center justify-center rounded-full border-none bg-white p-3 text-xl text-gray-800 transition-all duration-200">
                                                <ArrowDownWideNarrow />
                                            </div>
                                            <Select>
                                                <SelectTrigger className="flex-1 cursor-pointer rounded-full border-none bg-white px-4 py-6 text-gray-500 outline-none focus-visible:border-0 focus-visible:ring-0">
                                                    <SelectValue placeholder="Sort by" />
                                                </SelectTrigger>
                                                <SelectContent position='popper'>
                                                    <SelectItem value="all">All</SelectItem>
                                                    <SelectItem value="newest">Newest</SelectItem>
                                                    <SelectItem value="old">Oldest</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                    <div className="pt-4 space-y-8 max-w-7xl mx-auto w-full px-4">
                        {
                            kit.map((list, index) => (
                                <>
                                    <div key={index} className="w-full">
                                        <div className='flex gap-10 group items-center'>
                                            <div className="relative h-65 rounded-lg overflow-hidden">
                                                <img className='transition-all h-full w-full object-contain duration-300 group-hover:scale-105' src={list.image} alt="" />
                                                <div className="absolute inset-0 bg-white/20 opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-300" />
                                            </div>
                                            <div className='space-y-3 flex-1'>
                                                <p className='text-sm font-semibold text-[var(--wwf-secondry)] bg-[var(--wwf-secondry)]/10 rounded-full inline-block px-3 py-1'><Globe className="inline size-4 mr-1" /> {list.language}</p>
                                                <h3 className='text-xl font-semibold cursor-pointer hover:text-[var(--wwf-secondry)] duration-300 transition-all'>{list.title}</h3>
                                                <p className='text-gray-800'>{list.description}</p>
                                                <div className="flex w-full justify-between items-start">
                                                    <div className='flex-1 flex flex-col items-start gap-2'>
                                                        {/* <p className='text-gray-900'>The skies darken and a cool breeze picks up. As the first raindrops hit the earth, suddenly, everything feels different. We reach for umbrellas, sip ...</p> */}

                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="gap-2 transition-colors cursor-pointer text-black"
                                                            onClick={() => handleLike(index)}
                                                        >
                                                            <Heart
                                                                className={cn(
                                                                    "h-4 w-4 transition-colors",
                                                                    list.isLiked ? "fill-red-500 stroke-0" : ""
                                                                )}
                                                            />
                                                            <span className="text-sm font-medium">{list.likes}</span>
                                                        </Button>
                                                    </div>
                                                    {/* <a href={list.link} className='text-[var(--wwf-secondry)] font-bold flex items-center gap-1 hover:text-[var(--wwf-primary)] duration-500 mt-2'>Learn More <ArrowRight className='size-4' /></a> */}
                                                    <Button2 variant='secondary' className='pt-[0.6rem] pb-[0.6rem] px-6'>Download</Button2>
                                                </div>

                                            </div>
                                        </div>
                                    </div>
                                    <div className='w-full h-[1px] bg-gray-200' />
                                </>
                            ))
                        }
                    </div>
                </div>
            </section>
            <Dialog open={feedbackDialogOpen} onOpenChange={setFeedbackDialogOpen}>
                <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                        <DialogTitle>Thanks! We value your feedback</DialogTitle>
                    </DialogHeader>
                    <Textarea placeholder="Write anything else you'd want us to know" rows={5} value={feedback}
                        onChange={(e) => setFeedback(e.target.value)} className="min-h-32 mt-2 resize-none border-gray-400 shadow-none focus:border-[var(--wwf-primary)] focus:shadow-md focus-visible:border-[var(--wwf-primary)] focus-visible:ring-0" />
                    <div className="flex justify-center">
                        <Button variant='grn' size='lg2' onClick={handleSubmitFeedback} disabled={!feedback.trim()}>
                            Send Feedback
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
            <Footer />
        </>
    );
}


BioDiversityKit.layout = (page: React.ReactNode) => <AppLayout children={page} />;