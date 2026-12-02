import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { Fancybox } from '@fancyapps/ui/dist/fancybox/';
import '@fancyapps/ui/dist/fancybox/fancybox.css';
import { Head, Link } from '@inertiajs/react';
import Autoplay from 'embla-carousel-autoplay';
import Fade from 'embla-carousel-fade';
import { useEffect, useRef, useState } from 'react';

const days = [
    {
        id: 0,
        label: 'DAY 1',
        schedule: [
            { time: '10:00 - 10:10', title: 'Introduction' },
            { time: '10:10 - 10:20', title: 'Welcome address & Expectation Setting' },
            { time: '10:20 - 10:30', title: 'Journey and Timeline' },
            { time: '10:30', title: 'Special Message from the CBD', italic: true },
            { time: '10:30 - 11:00', title: 'Understanding GBF and NBSAPs' },
            { time: '11:00 - 11:45', title: 'Negotiation and Consensus-building' },
            { time: '11:45 - 12:15', title: 'Technology for Conservation' },
            { time: '12:15', title: 'QnA', italic: true },
        ],
        video: '#',
    },
    {
        id: 1,
        label: 'DAY 2',
        schedule: [
            { time: '09:00 - 09:30', title: 'Opening Remarks' },
            { time: '09:30 - 11:00', title: 'Biodiversity Insights' },
            { time: '11:00 - 12:30', title: 'Climate Action Workshop' },
            { time: '12:30', title: 'Networking Lunch', italic: true },
        ],
        video: '#',
    },
    {
        id: 2,
        label: 'DAY 3',
        schedule: [
            { time: '10:00 - 10:45', title: 'Conservation Strategies' },
            { time: '10:45 - 11:30', title: 'Case Studies & Best Practices' },
            { time: '11:30 - 12:00', title: 'Panel Discussion' },
        ],
        video: '#',
    },
    {
        id: 3,
        label: 'DAY 4',
        schedule: [
            { time: '09:00 - 10:00', title: 'Closing Session' },
            { time: '10:00 - 11:00', title: 'Final Remarks & Next Steps' },
        ],
        video: '#',
    },
];

const testimonials = [
    {
        quote: '“MCOP5 is a place where learnt many things, taking part in MCOP5 feels like an achievement for life cause what I have learnt; understanding of people, conservation of resources, teamwork, punctuality, and more. I will truly wish to take part in the next MCOP if I can.”',
        author: '- Student Delegate',
    },
    {
        quote: '“The youth are crucial change-makers of a country. We should conduct more rallies and competitions to create awareness at the school level. It is everyone’s responsibility to protect the environment.”',
        author: '- Ayaan Singh Bisht, Student Delegate, Himachal Pradesh',
    },
    {
        quote: '“Those on-ground sessions were really, really impactful. It changed my view for sustainability and biodiversity.”',
        author: '- Student Delegate',
    },
    {
        quote: '“My perspective towards the environment changed a lot. Took resolutions regarding reduction of plastic usage and successfully implemented at my home, guiding others also towards it.”',
        author: '- Coordinating Teacher',
    },
    {
        quote: '“My biggest takeaway (from MCOP5) is that you breathe what you buy.”',
        author: '- Akansha Mishra, Student Delegate, Meghalaya',
    },
    {
        quote: '“The sessions with all the different speakers helped me to understand the issues of climate change and all the benefits of biodiversity conservation.”',
        author: '- Student Delegate',
    },
    {
        quote: '“Young people can drive change by adopting sustainable lifestyles, supporting eco-friendly businesses, and holding leaders accountable for their environmental commitments.”',
        author: '- ZiyaRouf, Student Delegate, Jammu and Kashmir',
    },
];

const timelineData = [
    {
        id: 1,
        title: 'Registrations',
        img: 'images/mcop7/Registrations.png',
        start: '25 May',
        end: '7 July',
        aos: 'fade-right',
        posClasses: 'md:left-[8.5%] md:-top-[1%]',
        imgClasses: 'max-w-[17vw] md:max-w-[10vw]',
    },
    {
        id: 2,
        title: (
            <>
                MCOP6 Virtual <br />
                Sessions
            </>
        ),
        img: 'images/mcop7/MCOP6-Virtual-Sessions.png',
        start: '15 July',
        end: '18 July',
        aos: 'fade-right',
        posClasses: 'md:left-[38%] md:-top-[1%]',
        imgClasses: 'max-w-[17vw] md:max-w-[10vw]',
    },
    {
        id: 3,
        title: (
            <>
                Action Plan <br />
                Submission
            </>
        ),
        img: 'images/mcop7/Action-Plan-Submission.png',
        start: '19 July',
        end: '27 July',
        aos: 'fade-right',
        posClasses: 'md:right-[18%] md:-top-[1%]',
        imgClasses: 'max-w-[17vw] md:max-w-[10vw]',
    },
    {
        id: 4,
        title: (
            <>
                On-ground <br />
                Implementation
            </>
        ),
        img: 'images/mcop7/On-ground-Implementation.png',
        start: 'July 2025',
        end: 'October 2025',
        aos: 'fade-left',
        posClasses: 'md:top-[20%] md:-right-[4%] xl:-right-[2%]',
        imgClasses: 'max-w-[17vw] md:max-w-[12vw]',
    },
    {
        id: 5,
        title: (
            <>
                State-level Winners <br />
                Announcement
            </>
        ),
        img: 'images/mcop7/State-level-Winners-Announcement.png',
        start: '1 December',
        end: null,
        aos: 'fade-left',
        posClasses: 'md:top-[47%] md:left-[2%]',
        imgClasses: 'max-w-[17vw] md:max-w-[10vw]',
    },
    {
        id: 6,
        title: 'Report Submission',
        img: 'images/mcop7/Report-Submission.png',
        start: '20 October',
        end: '8 November',
        aos: 'fade-left',
        posClasses: 'md:top-[47%] md:left-[29%] lg:left-[37%]',
        imgClasses: 'max-w-[17vw] md:max-w-[10vw]',
    },
    {
        id: 7,
        title: (
            <>
                Follow-up Calls and <br />
                Expert Sessions
            </>
        ),
        img: 'images/mcop7/Follow-up-Calls-and--Expert-Sessions.png',
        start: 'July 2025',
        end: 'October 2025',
        aos: 'fade-left',
        posClasses: 'md:top-[47%] md:right-[17%] lg:right-[15%]',
        imgClasses: 'max-w-[17vw] md:max-w-[10vw]',
    },
    {
        id: 8,
        title: (
            <>
                Interviews of <br />
                Shortlisted Schools
            </>
        ),
        img: 'images/mcop7/Interviews-of-Shortlisted-Schools.png',
        start: '8 December',
        end: '20 December',
        aos: 'fade-right',
        posClasses: 'md:-bottom-[11%] md:left-[9%] lg:left-[15%]',
        imgClasses: 'max-w-[17vw] md:max-w-[11vw]',
    },
    {
        id: 9,
        title: (
            <>
                Zonal Winners <br />
                Announcement
            </>
        ),
        img: 'images/mcop7/Zonal-Winners-Announcement.png',
        start: '22 December',
        end: null,
        aos: 'fade-right',
        posClasses: 'md:-bottom-[7%] md:left-[41%] lg:left-[50.6%]',
        imgClasses: 'max-w-[17vw] md:max-w-[10vw]',
    },
    {
        id: 10,
        title: 'MCOP6 Finale',
        img: 'images/mcop7/MCOP6-Finale.png',
        start: 'January 2026',
        end: null,
        aos: 'fade-right',
        posClasses: 'md:-bottom-[7.3%] xl:-bottom-[4.3%] md:right-[4%] lg:right-[1%]',
        imgClasses: 'max-w-[26vw] md:max-w-[13vw] !important',
    },
];

const bentoData = [
    {
        id: 'left-col',
        spanClass: 'md:col-span-5 md:row-span-2',
        images: ['/images/mcop7/1.jpg', '/images/mcop7/2.jpg', '/images/mcop7/3.jpg'],
    },
    {
        id: 'top-mid',
        spanClass: 'md:col-span-3 md:row-span-1',
        images: ['/images/mcop7/4.jpg', '/images/mcop7/5.jpg'],
    },
    {
        id: 'top-right',
        spanClass: 'md:col-span-4 md:row-span-1',
        images: ['/images/mcop7/6.jpg', '/images/mcop7/7.jpg', '/images/mcop7/8.jpg'],
    },
    {
        id: 'mid-right',
        spanClass: 'md:col-span-7 md:row-span-1',
        images: ['/images/mcop7/9.jpg', '/images/mcop7/10.jpg'],
    },
    {
        id: 'bottom-1',
        spanClass: 'md:col-span-4 md:row-span-1',
        images: ['/images/mcop7/11.jpg', '/images/mcop7/12.jpg'],
    },
    {
        id: 'bottom-2',
        spanClass: 'md:col-span-4 md:row-span-1',
        images: ['/images/mcop7/13.jpg', '/images/mcop7/14.jpg'],
    },
    {
        id: 'bottom-3',
        spanClass: 'md:col-span-4 md:row-span-1',
        images: ['/images/mcop7/15.jpg', '/images/mcop7/16.jpg'],
    },
];

const newResources = [
    {
        id: 1,
        title: 'MCOP6 All You Need to Know',
        image: '/images/mcop7/MCOP6-Evaluation-Rubric-MCOP6-Rubric.png',
        pdf: '/images/mcop7/MCOP6-Evaluation-Rubric-MCOP6-Rubric.pdf',
    },
    {
        id: 2,
        title: 'MCOP6 All You Need to Know',
        image: '/images/mcop7/All-You-Need-to-Know.png',
        pdf: '/images/mcop7/MCOP6_All-You-Need-To-Know.pdf',
    },
    {
        id: 3,
        title: 'All You Need To Know About',
        image: '/images/mcop7/FAQ-Document.png',
        pdf: '/images/mcop7/MCOP6_Frequently-Asked-Questions.pdf',
    },
];

// Mock data for the "ARCHIVES" tab
const archiveResources = [
    {
        id: 1,
        title: 'MCOP 1: REPORT 2020',
        image: '/images/mcop7/mcop-2.jpg',
    },
    {
        id: 2,
        title: 'MCOP 2: REPORT 2021',
        image: '/images/mcop7/mcop-1.jpg',
    },
    {
        id: 3,
        title: 'MCOP 3: REPORT 2022',
        image: '/images/mcop7/mcop.jpg',
    },
    {
        id: 4,
        title: 'MCOP 4: REPORT 2023',
        image: '/images/mcop7/mcop4.png',
    },
    {
        id: 5,
        title: 'MCOP 5: REPORT 2024',
        image: '/images/mcop7/mcop5.png',
    },
];

const targetsData = [
    {
        id: 1,
        title: 'Target 1',
        img: 'images/mcop7/target-1.png',
        desc: 'Restore a local degraded ecosystem (urban forest, wetland, river, marine, or coastal) by engaging all the stakeholders.',
        link: 'https://youtu.be/iqCxp-xVD1M',
    },
    {
        id: 2,
        title: 'Target 2',
        img: 'images/mcop7/target-02.png',
        desc: 'Reduce the presence of invasive alien species in your city with all the stakeholders.',
        link: 'https://youtu.be/1qhd1lE6A3M',
    },
    {
        id: 3,
        title: 'Target 3',
        img: 'images/mcop7/target-03.png',
        desc: 'Implement waste management and disposal measures with all the stakeholders in your city.',
        link: 'https://youtu.be/YKQIVa261Oo',
    },
    {
        id: 4,
        title: 'Target 4',
        img: 'images/mcop7/target-05.png',
        desc: 'Identify a climate risk in your city and develop a disaster preparedness plan using a nature-based solution.',
        link: 'https://youtu.be/W689Ua6vf7o',
    },
    {
        id: 5,
        title: 'Target 5',
        img: 'images/mcop7/target-04.png',
        desc: 'Assess soil health in your city and strategise a plan to improve soil health.',
        link: 'https://youtu.be/2LzQx_8ZCQo',
    },
    {
        id: 6,
        title: 'Target 6',
        img: 'images/mcop7/target-06.png',
        desc: 'Conserve the green and blue spaces in your city by engaging all the stakeholders.',
        link: 'https://youtu.be/8BJtFE2v6VE',
    },
    {
        id: 7,
        title: 'Target 7',
        img: 'images/mcop7/target-07.png',
        desc: "Implement a plan in your school's municipal area with all the stakeholders to conserve biodiversity.",
        link: 'https://youtu.be/gR3WUePtweQ',
    },
    {
        id: 8,
        title: 'Target 8',
        img: 'images/mcop7/target-08.png',
        desc: 'Implement plastic reduction plan for three local businesses in your city.',
        link: 'https://youtu.be/oeZi4lWrLA8',
    },
    {
        id: 9,
        title: 'Target 9',
        img: 'images/mcop7/target-09.png',
        desc: 'Encourage the population in your city to make sustainable consumption choices and reduce waste generation.',
        link: 'https://youtu.be/_VOhlPEHSpA',
    },
    {
        id: 10,
        title: 'Target 10',
        img: 'images/mcop7/target-10.png',
        desc: 'Document local and native biodiversity species in your area, and raise awareness about threatened species and their conservation needs.',
        link: 'https://youtu.be/dwc118B0Z9Q',
    },
];

const YoutubeIcon = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
);

export default function Mcop() {
    const [activeDay, setActiveDay] = useState(0);
    const [activeTab, setActiveTab] = useState('new');
    const currentDay = days[activeDay];

    const plugin = useRef(Autoplay({ delay: 3000, stopOnInteraction: true }));

    const handleOpenGallery = () => {
        // Finds the first rendered anchor tag belonging to the gallery and clicks it
        const firstImage = document.querySelector('[data-fancybox="gallery"]') as HTMLElement;
        if (firstImage) {
            firstImage.click();
        }
    };

    useEffect(() => {
        Fancybox.bind('[data-fancybox="gallery"]', {
            Carousel: {
                infinite: true,
            },
            Images: {
                zoom: true,
            },
        });

        return () => {
            Fancybox.destroy();
        };
    }, []);
    
    useEffect(() => {
        // Find the PWA manifest link injected by @PwaHead
        const manifestLink = document.querySelector('link[rel="manifest"]');
        let originalHref = '';

        if (manifestLink) {
            // Save the original href and remove it to disable PWA prompt
            originalHref = manifestLink.getAttribute('href') || '';
            manifestLink.removeAttribute('href'); 
        }

        // Cleanup function: Restore the manifest when leaving the page
        return () => {
            if (manifestLink && originalHref) {
                manifestLink.setAttribute('href', originalHref);
            }
        };
    }, []);

    return (
        <>
            <Head>
                <title>MODEL CONFERENCE OF PARTIES 7 | One Planet Academy | WWF-India</title>
                <meta name="description" content="MODEL CONFERENCE OF PARTIES 7 | One Planet Academy | WWF-India" />
            </Head>
            <header className="flex w-full items-center justify-center">
                <img src="/images/mcop7/MCOP7_Logo.png" alt="MODEL CONFERENCE OF PARTIES 7 Logo" />
            </header>
            <section className="relative h-screen w-full">
                <img src="/images/mcop7/banner.jpg" alt="" className="h-full w-full object-cover" />
                <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-4">
                    <h1 className="text-[40px] leading-[1.2] font-extrabold text-white">
                        MODEL <br />
                        CONFERENCE <br />
                        OF PARTIES 7
                    </h1>
                    <img src="/images/mcop7/3d-1.png" alt="" />
                    <McopButton />
                </div>
            </section>

            <section className="bg-[url('/images/mcop7/BACKGROUND-01.jpg')] bg-cover pt-28 pb-16">
                <div className="mx-auto max-w-7xl">
                    <div className="grid grid-cols-2 gap-28">
                        <div className="flex flex-col items-start">
                            <h2 className="mb-2.5 text-[38px] font-extrabold text-white">WHAT IS THE MCOP?</h2>
                            <p className="mb-4 text-justify text-white">
                                The Model Conference of Parties (MCOP) is a unique opportunity for students to step into the shoes of global leaders
                                and decision-makers working to protect nature. Organised by WWF-India in partnership with Capgemini,{' '}
                                <strong>
                                    MCOP is inspired by the Conference of the Parties (COP) under the United Nations Convention on Biological
                                    Diversity (CBD).
                                </strong>
                            </p>
                            <p className="mb-4 text-justify text-white">
                                This year’s edition—MCOP6—will bring together student teams from across India for a year-long journey of learning,
                                collaboration, and action to protect biodiversity and contribute to global goals.
                            </p>
                        </div>
                        <div className="flex flex-col items-start">
                            <h2 className="mb-2.5 text-[38px] font-extrabold text-white">THEME “GENERATION 30”</h2>
                            <p className="mb-4 text-justify text-white">
                                MCOP6 continues the theme “Generation 30,” rooted in the Kunming-Montreal Global Biodiversity Framework (GBF), which
                                sets the target to protect 30% of the planet’s land, freshwater, and oceans by 2030.
                            </p>
                            <p className="mb-4 text-justify text-white">
                                Aligned with India’s updated National Biodiversity Strategy and Action Plan (NBSAP), the programme empowers students
                                to be at the forefront of this movement—designing local solutions for global environmental goals.
                            </p>
                        </div>
                    </div>
                    <div className="mt-4 flex w-full flex-col items-center justify-center">
                        <p className="my-4 text-center text-[30px] font-semibold text-white">Excited to showcase your environmental solutions</p>
                        <McopButton>Submit Your Final Report Now!</McopButton>
                        <a
                            href="#"
                            className="mt-6 rounded-lg border-3 border-[#8bb724] px-3.5 py-3 text-[21.5px] font-extrabold text-white transition-all duration-300 hover:bg-[#8bb724]"
                        >
                            Download the Evaluation Rubric
                        </a>
                    </div>
                </div>
            </section>
            <section className="min-h-[675px] bg-[url('/images/mcop7/PROGRAMME-SCHEDULE.jpg')] bg-size-[100%_100%] bg-no-repeat pt-15 pb-25">
                <div className="mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
                        {/* Left Sidebar - Day Tabs */}
                        <div className="flex flex-col gap-4">
                            {/* Logo/Title */}
                            <div className="relative mb-4 flex items-center justify-center rounded-2xl">
                                <img src="/images/mcop7/sc-1.png" alt="" />
                                <h2 className="absolute mb-0 text-[29px] font-extrabold text-[#351847]">VIRTUAL MCOP6</h2>
                            </div>

                            {/* Day Tabs */}
                            <div className="space-y-3">
                                {days.map((day) => (
                                    <button
                                        key={day.id}
                                        onClick={() => setActiveDay(day.id)}
                                        className={cn(
                                            "relative flex cursor-pointer items-center justify-center before:pointer-events-none before:absolute before:top-1/2 before:left-full before:h-0 before:w-0 before:border before:border-transparent before:content-['']",
                                            activeDay === day.id &&
                                                'before:mt-[-16px] before:border-[16px] before:border-transparent before:border-l-[#b6c76b]',
                                        )}
                                    >
                                        <img src="/images/mcop7/sc-2.png" alt="" />
                                        <span className="absolute left-[14%] mb-0 text-[29px] font-extrabold text-[#b2c96e]">{day.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Right Content - Schedule */}
                        <div className="lg:col-span-3 lg:ps-12">
                            {/* Header */}
                            <div className="mb-8 flex items-start justify-between">
                                <div>
                                    <h1 className="mb-4 text-[35px] font-extrabold text-white">PROGRAMME SCHEDULE</h1>
                                    <a
                                        href={currentDay.video}
                                        className="rounded-lg bg-[#b6c76b] bg-[url('/images/mcop7/sc-1.png')] bg-cover bg-no-repeat px-5 py-2.5 font-bold text-black"
                                    >
                                        Watch Now
                                    </a>
                                </div>
                                <div className="text-[35px] font-extralight text-[#88b71d]">15 JULY 2025</div>
                            </div>

                            {/* Schedule List */}
                            <div className="space-y-2.5">
                                {currentDay.schedule.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start justify-between border-b border-dashed border-[#88b71d] pb-2.5 last:border-none"
                                    >
                                        <div className="flex-1">
                                            <p className={`text-white ${item.italic ? 'italic' : ''}`}>{item.title}</p>
                                        </div>
                                        <div className="ml-8 text-right font-semibold whitespace-nowrap text-[#88b71d]">{item.time}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="bg-[url('/images/mcop7/about.jpg')] bg-size-[100%_100%] py-15">
                <div className="mx-auto max-w-7xl">
                    <h2 className="mb-8 text-[38px] font-extrabold text-white">WHAT HAPPENS AT THE MCOP?</h2>
                    <div className="grid grid-cols-4 gap-4">
                        <div className="flex flex-col items-center justify-start px-3 text-center text-white">
                            <img src="/images/mcop7/Learn.png" alt="" className="mb-6" />
                            <h3 className="text-[20px] font-extrabold">LEARN</h3>
                            <p>about biodiversity importance, global conventions, and conservation success stories</p>
                        </div>
                        <div className="flex flex-col items-center justify-start px-3 text-center text-white">
                            <img src="/images/mcop7/Build.png" alt="" className="mb-6" />
                            <h3 className="text-[20px] font-extrabold">BUILD</h3>
                            <p>skills like communication, consensus-building, S.M.A.R.T planning, and leadership</p>
                        </div>
                        <div className="flex flex-col items-center justify-start px-3 text-center text-white">
                            <img src="/images/mcop7/Collaborate.png" alt="" className="mb-6" />
                            <h3 className="text-[20px] font-extrabold">COLLABORATE</h3>
                            <p>with delegates from States/UTs across India and experts in the field of conservation</p>
                        </div>
                        <div className="flex flex-col items-center justify-start px-3 text-center text-white">
                            <img src="/images/mcop7/Act.png" alt="" className="mb-6" />
                            <h3 className="text-[20px] font-extrabold">ACT</h3>
                            <p>and implement biodiversity projects in your community</p>
                        </div>
                    </div>
                </div>
            </section>
            <section className="bg-[url('/images/mcop7/Over-5-incredible-years-bg.jpg')] bg-cover py-12">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-10 flex justify-center">
                        <p className="text-center text-[32px] leading-[1.1] font-medium text-[#3F1549]">
                            <i>
                                Over <strong>5 incredible years,</strong> MCOP has engaged <br />
                                <strong>90+ experts</strong> and partners from across the globe supported
                                <br />
                                <strong>100+ Action</strong> Plans aligned to GBF 2030, leading to
                                <br />
                                <strong>62 student-led</strong> projects on themes such as
                            </i>
                        </p>
                    </div>
                    <div className="mx-auto grid max-w-4xl grid-cols-2 gap-24">
                        <ul className="flex flex-col text-[25px] font-medium text-[#3F1549]">
                            <li className="flex items-start gap-2">
                                <span className="mt-4 size-[7px] shrink-0 rounded-full bg-black" />
                                <span className="italic">Plastic waste management</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-4 size-[7px] shrink-0 rounded-full bg-black" />
                                <span className="italic">Wetland restoration</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-4 size-[7px] shrink-0 rounded-full bg-black" />
                                <span className="italic">Urban biodiversity</span>
                            </li>
                        </ul>
                        <ul className="flex flex-col text-[25px] font-medium text-[#3F1549]">
                            <li className="flex items-start gap-2">
                                <span className="mt-4 size-[7px] shrink-0 rounded-full bg-black" />
                                <span className="italic">Threatened species conservation</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-4 size-[7px] shrink-0 rounded-full bg-black" />
                                <span className="italic">Renewable energy adoption</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-4 size-[7px] shrink-0 rounded-full bg-black" />
                                <span className="italic">Sustainable consumption</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
            <section className="overflow-hidden bg-[url('/images/mcop7/full-mcop6-bg.jpg')] bg-cover bg-center bg-no-repeat py-15">
                <div className="mx-auto max-w-7xl">
                    <h2 className="mb-8 text-[38px] font-extrabold text-white uppercase">Mcop6 Journey</h2>
                    <div className="relative mt-12 mb-20 md:mt-20 md:mb-48">
                        {/* Desktop Background Path Image */}
                        <img className="hidden w-full py-12 pr-0 md:block lg:pr-16 xl:pr-20" src="images/mcop7/line-1.png" alt="" />

                        {/* Mobile Center Line */}
                        <div className="absolute left-1/2 block h-[94%] w-3 -translate-x-1/2 bg-[#8d5c9c] md:hidden"></div>

                        <div className="relative inset-0 mb-8 flex h-full w-full flex-col items-center justify-center gap-20 md:absolute md:mb-0 md:block md:gap-0">
                            {timelineData.map((item) => (
                                <div
                                    key={item.id}
                                    className={`relative flex flex-col items-center md:absolute ${item.posClasses}`}
                                    data-aos={item.aos}
                                    data-aos-duration="1000"
                                >
                                    <img
                                        src={item.img}
                                        alt={`${item.title} Icon`}
                                        className={`mb-2 aspect-square h-auto w-full object-contain ${item.imgClasses}`}
                                    />

                                    <h3 className="mb-3 text-center text-[clamp(1rem,4.18vw-0.3rem,1.7rem)] leading-tight font-bold text-white md:text-[1.5vw]">
                                        {item.title}
                                    </h3>

                                    <div className="flex flex-col items-start">
                                        {item.start && (
                                            <div className="mb-1.5 flex items-center justify-center gap-2">
                                                <span className="inline-block min-w-[4rem] rounded-[10px] bg-[#b4d330] px-2 py-[2px] text-center text-[clamp(0.9rem,3vw,1.1rem)] font-extrabold text-[#3F1549] sm:min-w-[5rem]">
                                                    START
                                                </span>
                                                <span className="font-extrabold text-[#d8b1e5]">{item.start}</span>
                                            </div>
                                        )}

                                        {item.end && (
                                            <div className="mb-1.5 flex items-center justify-center gap-2">
                                                <span className="inline-block min-w-[4rem] rounded-[10px] bg-[#8fe0d6] px-2 py-[2px] text-center text-[clamp(0.9rem,3vw,1.1rem)] font-extrabold text-[#3F1549] sm:min-w-[5rem]">
                                                    END
                                                </span>
                                                <span className="font-extrabold text-[#d8b1e5]">{item.end}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-28">
                        <div className="flex flex-col items-start">
                            <h2 className="mb-2.5 text-[38px] font-extrabold text-white">Who Can Join?</h2>
                            <ul className="space-y-2.5">
                                <li className="flex gap-4 text-white">
                                    <i className="bi bi-circle-fill mt-1"></i>
                                    <span className="text-[19.2px]">
                                        One school team per school | 2-10 students – with TWO leading the project as delegates
                                    </span>
                                </li>
                                <li className="flex gap-4 text-white">
                                    <i className="bi bi-circle-fill mt-1"></i>
                                    <span className="text-[19.2px]">Students from grades 8 to 12</span>
                                </li>
                                <li className="flex gap-4 text-white">
                                    <i className="bi bi-circle-fill mt-1"></i>
                                    <span className="text-[19.2px]">One teacher to coordinate the school team</span>
                                </li>
                            </ul>
                        </div>
                        <div className="flex flex-col items-start">
                            <h2 className="mb-2.5 text-[38px] font-extrabold text-white">WHY SHOULD YOU JOIN ?</h2>
                            <ul className="space-y-2.5">
                                <li className="flex gap-4 text-white">
                                    <i className="bi bi-circle-fill mt-1"></i>
                                    <span className="text-[19.2px]">Learn how global policies shape environmental action</span>
                                </li>
                                <li className="flex gap-4 text-white">
                                    <i className="bi bi-circle-fill mt-1"></i>
                                    <span className="text-[19.2px]">Work towards SDGs, 30x30, and climate goals</span>
                                </li>
                                <li className="flex gap-4 text-white">
                                    <i className="bi bi-circle-fill mt-1"></i>
                                    <span className="text-[19.2px]">Collaborate with experts, peers, and local communities</span>
                                </li>
                                <li className="flex gap-4 text-white">
                                    <i className="bi bi-circle-fill mt-1"></i>
                                    <span className="text-[19.2px]">
                                        Earn recognition, feature on One Planet Academy, and attend the finale in Delhi
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            <section className="overflow-hidden bg-[url('/images/mcop7/MEET-THE-DELEGATES.jpg')] bg-cover bg-center bg-no-repeat py-12">
                <div className="mx-auto max-w-7xl">
                    {/* <h2 className="mb-12 text-[38px] font-extrabold text-white uppercase">Resources and Downloads</h2> */}
                    <div className="mb-8 flex flex-col items-center justify-between gap-6 md:flex-row">
                        <h2 className="mb-12 text-[38px] font-extrabold text-white uppercase">Resources and Downloads</h2>

                        {/* Tabs */}
                        <div className="flex gap-4">
                            <button
                                onClick={() => setActiveTab('new')}
                                className={`relative rounded-xl px-12 py-2.5 text-[1.4rem] font-extrabold uppercase transition-all ${
                                    activeTab === 'new' ? 'bg-[#b6e536] text-[#34164c]' : 'bg-[#8fb827] text-[#34164c]/80 hover:bg-[#b6e536]'
                                }`}
                            >
                                New
                                {activeTab === 'new' && (
                                    <div className="absolute -bottom-3 left-[14%] h-0 w-0 border-t-[12px] border-r-[14px] border-l-[14px] border-t-[#b6e536] border-r-transparent border-l-transparent"></div>
                                )}
                            </button>
                            <button
                                onClick={() => setActiveTab('archives')}
                                className={`relative rounded-xl px-4 py-2 text-[1.4rem] font-extrabold uppercase transition-all ${
                                    activeTab === 'archives' ? 'bg-[#b6e536] text-[#34164c]' : 'bg-[#8fb827] text-[#34164c]/80 hover:bg-[#b6e536]'
                                }`}
                            >
                                Archives
                                {activeTab === 'archives' && (
                                    <div className="absolute -bottom-3 left-[14%] h-0 w-0 border-t-[12px] border-r-[14px] border-l-[14px] border-t-[#b6e536] border-r-transparent border-l-transparent"></div>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Carousel Section */}
                    <Carousel
                        opts={{
                            align: 'start',
                            loop: true,
                        }}
                        className="w-full px-12"
                    >
                        <CarouselContent className="-ml-8 md:-ml-12">
                            {activeTab === 'new'
                                ? newResources.map((item) => (
                                      <CarouselItem key={item.id} className="pl-8 md:basis-1/2 md:pl-12 lg:basis-1/2">
                                          <div className="group flex cursor-pointer flex-col items-center">
                                              <div className="mb-6 w-full overflow-hidden rounded-3xl border-6 border-[#cda1cf]">
                                                  <img src={item.image} alt={item.title} className="h-full w-full rounded-2xl object-cover" />
                                              </div>
                                              <h4 className="text-center text-xl font-extrabold text-white uppercase md:text-[28px]">{item.title}</h4>
                                          </div>
                                      </CarouselItem>
                                  ))
                                : archiveResources.map((item) => (
                                      <CarouselItem key={item.id} className="pl-8 md:basis-1/2 md:pl-12 lg:basis-1/3">
                                          <div className="group flex cursor-pointer flex-col items-center">
                                              <div className="mb-6 aspect-[4/3] w-full overflow-hidden rounded-3xl border-6 border-[#cda1cf]">
                                                  <img src={item.image} alt={item.title} className="h-full w-full rounded-2xl object-cover" />
                                              </div>
                                              <h4 className="text-center text-xl font-extrabold text-white uppercase md:text-[28px]">{item.title}</h4>
                                          </div>
                                      </CarouselItem>
                                  ))}
                        </CarouselContent>
                        <CarouselPrevious className="-left-8 h-16 w-16 border-none bg-transparent hover:bg-transparent">
                            <svg width="512" height="512" x="0" y="0" viewBox="0 0 64 64" xmlSpace="preserve" className="size-16 object-contain">
                                <g transform="matrix(6.123233995736766e-17,-1,1,6.123233995736766e-17,-0.017519235610961914,64.01751685142517)">
                                    <path
                                        d="m61.18 49.08-28-36a1.55 1.55 0 0 0-2.36 0l-28 36a1.49 1.49 0 0 0-.17 1.58A1.51 1.51 0 0 0 4 51.5h56a1.51 1.51 0 0 0 1.35-.84 1.49 1.49 0 0 0-.17-1.58z"
                                        data-name="Layer 47"
                                        fill="#ffffff"
                                        opacity="1"
                                        data-original="#000000"
                                        className=""
                                    ></path>
                                </g>
                            </svg>
                        </CarouselPrevious>
                        <CarouselNext className="-right-8 h-16 w-16 border-none bg-transparent hover:bg-transparent">
                            <svg width="512" height="512" x="0" y="0" viewBox="0 0 64 64" xmlSpace="preserve" className="size-16 object-contain">
                                <g transform="matrix(6.123233995736766e-17,1,-1,6.123233995736766e-17,64.01751685142517,0.01751923561095836)">
                                    <path
                                        d="m61.18 49.08-28-36a1.55 1.55 0 0 0-2.36 0l-28 36a1.49 1.49 0 0 0-.17 1.58A1.51 1.51 0 0 0 4 51.5h56a1.51 1.51 0 0 0 1.35-.84 1.49 1.49 0 0 0-.17-1.58z"
                                        data-name="Layer 47"
                                        fill="#ffffff"
                                        opacity="1"
                                        data-original="#000000"
                                        className=""
                                    ></path>
                                </g>
                            </svg>
                        </CarouselNext>
                    </Carousel>
                </div>
            </section>
            <section className="bg-[url('/images/mcop7/Over-5-incredible-years-bg.jpg')] bg-cover py-12">
                <div className="mx-auto max-w-7xl">
                    <h2 className="mb-12 text-[38px] font-extrabold text-[#3F1549] uppercase">Targets</h2>
                    <div className="mb-4 flex flex-wrap items-center justify-center gap-x-[1.8rem] gap-y-8 md:justify-between md:gap-y-16">
                        {targetsData.map((target) => (
                            <Dialog key={target.id}>
                                {/* TARGET TRIGGER CARD */}
                                <DialogTrigger asChild>
                                    <div
                                        className="flex h-32 w-32 cursor-pointer flex-col items-center justify-center rounded-3xl bg-[#3F1549] p-4 text-white transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)] md:h-48 md:w-48 md:rounded-[3rem]"
                                        data-aos="zoom-in"
                                    >
                                        <p className="m-0 mb-2 text-center text-[clamp(1rem,2.98vw+0.06rem,1.5rem)] font-semibold">{target.title}</p>
                                        <img
                                            src={target.img}
                                            alt={target.title}
                                            className="h-16 max-h-full w-16 max-w-full object-contain md:h-28 md:w-28"
                                        />
                                    </div>
                                </DialogTrigger>

                                {/* TARGET MODAL */}
                                <DialogContent className="rounded-2xl border-none p-0 sm:max-w-lg">
                                    <DialogHeader className="bg-[#6b8c42] px-6 py-4 text-white">
                                        <DialogTitle className="text-2xl font-medium tracking-wide text-white">{target.title}</DialogTitle>
                                    </DialogHeader>

                                    <div className="flex flex-col items-center gap-8 px-6 py-8 text-center">
                                        <p className="text-lg leading-relaxed text-slate-800 md:text-xl">{target.desc}</p>

                                        <a
                                            href={target.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-3 rounded-xl bg-[#a3cc54] px-6 py-3 text-lg font-semibold text-black transition-colors hover:bg-[#92b84a]"
                                        >
                                            Watch Expert Webinar
                                            <YoutubeIcon className="h-7 w-7 text-red-600" />
                                        </a>
                                    </div>
                                </DialogContent>
                            </Dialog>
                        ))}
                    </div>
                </div>
            </section>
            <section className="overflow-hidden bg-[url('/images/mcop7/MCOP6-JOURNEY-background.jpg')] bg-cover bg-center bg-no-repeat py-20">
                <div className="mx-auto max-w-7xl">
                    <h2 className="mb-12 text-[38px] font-extrabold text-white uppercase">Testimonials</h2>
                    <div className="flex w-full justify-center">
                        {' '}
                        {/* Background added for visibility of white text */}
                        <Carousel
                            plugins={[plugin.current]}
                            opts={{
                                loop: true,
                                align: 'center',
                            }}
                            // Replicates `autoplayHoverPause: true`
                            onMouseEnter={plugin.current.stop}
                            onMouseLeave={plugin.current.reset}
                            className="relative mb-12 w-full"
                        >
                            <CarouselContent>
                                {testimonials.map((item, index) => (
                                    <CarouselItem key={index} className="flex items-center justify-center">
                                        <p className="m-0 mx-auto flex w-[83%] flex-col gap-4 text-center text-[clamp(1.125rem,0.5312rem+1.9vw,1.6rem)] font-normal text-white">
                                            {item.quote}
                                            <span className="mt-[10px] font-medium italic">{item.author}</span>
                                        </p>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>

                            {/* Replicates `nav: true` */}
                            <CarouselPrevious className="left-0 hidden md:flex lg:-left-12" />
                            <CarouselNext className="right-0 hidden md:flex lg:-right-12" />
                        </Carousel>
                    </div>
                    <h2 className="mt-14 mb-12 text-[38px] font-extrabold text-white uppercase">Glimpses from the Past: Youth in Action</h2>
                    <div className="grid grid-cols-1 gap-4 md:auto-rows-[250px] md:grid-cols-12">
                        {bentoData.map((segment) => (
                            <div key={segment.id} className={`${segment.spanClass}`}>
                                <AutoCarouselCell images={segment.images} />
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 flex justify-center">
                        <button
                            onClick={handleOpenGallery}
                            className="mt-6 cursor-pointer rounded-lg border-3 border-[#8bb724] px-3.5 py-3 text-[21.5px] font-extrabold text-white uppercase transition-all duration-300 hover:bg-[#8bb724]"
                        >
                            More Photos
                        </button>
                    </div>
                </div>
            </section>
            <section className="bg-[url('/images/mcop7/ONE-PLANET-ACADEMY.jpg')] bg-size-[100%_100%] bg-no-repeat py-15">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col items-center">
                        <div className="mb-[5px] inline-block">
                            {/* Using Flexbox here replaces the need for the old `float: left`.
        The font size defaults to 60px and scales to 4vw on medium screens and up.
      */}
                            <h2 className="flex overflow-hidden rounded-[5px] font-wwf text-[60px] leading-[40px] font-bold uppercase md:text-[4vw]">
                                <span className="bg-black px-[10px] pt-[2px] pb-[10px] leading-[68px] text-white">One Planet</span>
                                <span className="bg-white px-[10px] pt-[2px] pb-[10px] leading-[68px] text-black">Academy</span>
                            </h2>
                        </div>
                        <img src="/images/mcop7/1.png" alt="" className="my-6 w-128" />
                        <h3 className="mb-5 text-center text-[21.5px] font-extrabold text-white">
                            A digital learning destination for <span className="text-[#8bb724]">environment and sustainability.</span>
                        </h3>
                        <p className="mb-5 text-center text-[20px] text-white">
                            Want to learn more about conservation and biodiversity? Check out <br />
                            our digital platform filled with unique courses and engaging resources for <br />
                            educators and students.
                        </p>
                        <a
                            href="#"
                            className="rounded-sm bg-[#8bb724] px-4 py-3.5 text-[21.5px] font-extrabold text-white transition-all duration-300 hover:bg-[#668a12]"
                        >
                            VISIT NOW
                        </a>
                    </div>
                </div>
            </section>
            <footer className="bg-[3F4F3EC] px-10 py-7.5 text-slate-800 md:px-12 lg:px-24">
                <div className="container mx-auto flex flex-col items-center gap-y-12 md:flex-row md:gap-x-12">
                    {/* Left Section: WWF Logo */}
                    <div className="flex flex-shrink-0 flex-col items-center">
                        <img
                            src="/images/mcop7/logo_footer.png" // Image path from user request
                            alt="WWF Panda Logo"
                            className="mb-2 h-auto w-20 md:w-24 lg:w-26"
                        />
                    </div>

                    {/* Right Section: Text and Links */}
                    <div className="flex flex-1 flex-col">
                        {/* Main Prominent Title with generic nature-focused font */}
                        <h2 className="mb-4 font-wwf text-3xl text-black md:text-4xl lg:text-5xl">
                            Building a future in which humans live in harmony with nature.
                        </h2>

                        {/* Thin Separator Line */}
                        <hr className="my-2 border-t border-slate-300" />

                        {/* Div for Links, with wrapping for small screens */}
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-sm">
                            <a href="#" className="text-[#008f9c] hover:text-[#007b86]">
                                Contact us
                            </a>
                            {/* Pipe separator */}
                            <span className="text-slate-400">|</span>
                            <a href="#" className="text-[#008f9c] hover:text-[#007b86]">
                                Terms & Conditions
                            </a>
                        </div>

                        {/* Copyright and Licence Text in smaller font */}
                        <p className="pt-1 text-sm text-slate-700">
                            Photos and graphics © WWF or used with permission. Text available under a Creative Commons licence.
                        </p>
                    </div>
                </div>
            </footer>
        </>
    );
}

const McopButton = ({ href = '#', children = 'Register Now' }) => {
    return (
        <Link
            href={href}
            className="relative z-10 m-[20px] inline-block cursor-pointer overflow-hidden rounded-[18px] border-[5px] border-[#88b71d] bg-[#b7e057] px-[30px] py-[15px] text-[25px] font-extrabold text-[#40154A] uppercase transition-all duration-300 before:absolute before:top-full before:left-full before:-z-10 before:h-[300px] before:w-[450px] before:rounded-full before:bg-[#88b71d] before:transition-all before:duration-700 before:content-[''] hover:-translate-y-[8px] hover:text-[#491455] hover:shadow-[0_9px_30px_rgba(125,255,3,0.31)] hover:before:top-[-72px] hover:before:left-[-30px] active:before:bg-[#b7e057] active:before:duration-0"
        >
            {children}
        </Link>
    );
};

const AutoCarouselCell = ({ images }: any) => {
    // Autoplay logic: vary the timing slightly based on math so they don't flip at the exact same millisecond
    const plugin = useRef(
        Autoplay({
            delay: 5000 + Math.random() * 1000,
            stopOnInteraction: false,
        }),
    );

    return (
        <Carousel
            plugins={[plugin.current, Fade()]}
            opts={{ loop: true, watchDrag: false }}
            className="group h-full w-full overflow-hidden rounded-2xl bg-slate-800 shadow-lg"
        >
            {/* Overriding default Shadcn margins/paddings for a flush fit inside the Bento grid */}
            <CarouselContent className="ml-0 flex h-full w-full">
                {images.map((url, idx) => (
                    <CarouselItem key={idx} className="relative h-full w-full flex-shrink-0 pl-0">
                        {/* The data-fancybox="gallery" attribute hooks this image into the global Fancybox instance */}
                        <a href={url} data-fancybox="gallery" className="block h-full w-full cursor-pointer">
                            <img
                                src={url}
                                alt={`Gallery image ${idx}`}
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                loading="lazy"
                            />
                            {/* Subtle overlay on hover for better click affordance */}
                            <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
                        </a>
                    </CarouselItem>
                ))}
            </CarouselContent>
        </Carousel>
    );
};
