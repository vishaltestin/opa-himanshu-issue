import Button2 from '@/components/Button';
import Footer from '@/components/Footer';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { useContentByAlias } from '@/hooks/useContent';
import AppLayout from '@/layout/AppLayout';
import { Head } from '@inertiajs/react';
import Autoplay from 'embla-carousel-autoplay';
import { GraduationCap, Leaf, MessageCircle } from 'lucide-react';
import React, { useRef } from 'react';

export default function AboutUs() {
    const sectionRef = useRef<HTMLDivElement>(null);

    const { data } = useContentByAlias('about-us');

    const content = data?.ContentData;

    const autoplay = useRef(Autoplay({ delay: 3000, stopOnInteraction: false }));

    const aboutBannerImage = ['/images/ab-1.jpg', '/images/ab-2.jpg', '/images/ab-3.jpg'];
    const learnForNatureImage = ['/images/lfn-1.jpg', '/images/lfn-2.jpg', '/images/lfn-3.jpg'];
    const learnForNatureTwoImage = ['/images/lfnn-1.jpg', '/images/lfnn-2.jpg', '/images/lfnn-3.jpg'];

    const cardData = [
        {
            id: 1,
            category: 'Courses',
            description: 'Build the capacity of educators to teach environmental topics and encourage conservation action',
            buttonText: 'Explore Courses',
            imageUrl: '/images/learn-7.jpg',
            icon: GraduationCap,
            link: '/learn-for-nature',
        },
        {
            id: 2,
            category: 'Resources',
            description: 'Engage students and young people through a rich collection of interactive nature-based learning resources',
            buttonText: 'Explore Resources',
            imageUrl: '/images/Cool-Conservationist.jpg',
            icon: Leaf,
            link: '/resources',
        },
        {
            id: 3,
            category: 'Events',
            description: 'Enable learners to understand biodiversity, reflect on environmental issues, and take part in meaningful conversations',
            buttonText: 'Explore Events',
            imageUrl: '/images/gallery-13.webp',
            icon: MessageCircle,
            link: '/events',
        },
    ];

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault(); // 👈 prevent default anchor navigation
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    return (
        <>
            <Head title="About Us | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />
            {/* <HeaderStudent /> */}
            {/* <div className='w-full border-b bg-[#EFf1FE] relative overflow-hidden'>

                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-200/30 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-indigo-200/30 rounded-full blur-3xl pointer-events-none"></div>

                <div className='max-w-full mx-auto relative'>
                    <div className="flex flex-col sm:flex-row items-center">
                        <div className="order-2 sm:order-1 sm:w-1/2 px-3 py-8 md:py-0 flex flex-col text-center sm:text-start items-center sm:items-start sm:pl-14 md:pl-28 relative z-4">
                            <span className='py-1 px-4 rounded-full bg-[var(--wwf-secondry)]/20 text-[var(--wwf-secondry)] font-semibold text-sm mb-1'>Our Resources</span>
                            <h1 className='font-wwf text-3xl md:text-5xl mb-4'>
                                {highlightText(content?.sub_title, content?.title)}
                            </h1>
                            <p className='md:text-xl mb-4 md:mb-8 md:pr-12'>{content?.introtext}</p>
                            <Button2 onClick={handleScroll} variant='secondary' className='md:pt-[0.6rem] md:pb-[0.6rem] md:px-6'>Browse the Events</Button2>
                        </div>
                        <div className='order-1 sm:order-2 w-full sm:w-1/2'>
                            <div className="intro-banner-img w-full h-56 sm:h-64 md:max-h-108 md:h-108 overflow-hidden flex items-center">
                                <img
                                    height={475}
                                    src={content?.img1}
                                    loading='lazy'
                                    className='h-full w-full object-cover object-center'
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div> */}
            {/* <BannerStyleOne
                title={content?.title}
                tag="One Planet Academy"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Explore"
            /> */}
            <BannerStyleTwo
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage="/images/Resources-04.webp"
                buttonText="Explore"
            />
            <section className="scroll-mt-28 pt-12 pb-16 md:pt-20 md:pb-28" ref={sectionRef} id="target">
                <div className="w-full">
                    <p className="mx-auto mb-8 max-w-[70ch] px-4 text-center text-lg font-medium sm:text-xl md:mb-16 md:text-2xl">
                        One Planet Academy is WWF-India’s environmental education platform for learners, educators, and citizens. It brings together
                        simple and engaging resources that help you understand environmental issues and connect learning with everyday life. <br />
                        The platform offers interactive experiences, learning materials, and practical tools that make it easier to explore the
                        environment and take meaningful action in your own way.
                    </p>
                    <p className="mx-auto mb-8 text-center font-wwf text-4xl md:mb-16 md:text-5xl lg:text-6xl">
                        Learning with Nature in a Digital World
                    </p>
                    <div className="w-full">
                        <Carousel
                            plugins={[autoplay.current]}
                            opts={{
                                align: 'start',
                                loop: true,
                            }}
                            className="w-full"
                        >
                            <CarouselContent className="ml-0">
                                {aboutBannerImage.map((img, index) => (
                                    <CarouselItem key={index} className="basis-full pl-0">
                                        <div className="w-full overflow-hidden">
                                            <img src={img} alt="about-slider-image" className="h-full w-full object-cover" />
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>

                            {/* Navigation Arrows */}
                            <div>
                                <CarouselPrevious className="left-2 size-10 border border-dashed border-black bg-white transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600 md:size-12 lg:left-10 lg:size-16" />
                                <CarouselNext className="right-2 size-10 border border-dashed border-black bg-white transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600 md:size-12 lg:right-10 lg:size-16" />
                            </div>
                        </Carousel>
                    </div>
                    <p className="mx-auto mt-16 mb-14 max-w-prose px-4 text-center text-lg font-medium sm:text-xl md:text-2xl">
                        Nature has inspired humanity since time immemorial. Learning from nature has led to some of the world’s greatest innovations.
                        Even today, it continues to offer solutions to complex challenges. One Planet Academy brings this idea into learning and
                        teaching. It offers courses, resources, and experiences that help learners understand the environment and support educators in
                        bringing these ideas into the classroom in meaningful ways.
                    </p>
                    <p className="mx-auto mb-8 text-center font-wwf text-4xl md:mb-16 md:text-5xl lg:text-6xl">
                        Learning, Teaching, and Acting for Nature
                    </p>
                    <div className="w-full">
                        {/* <Slider {...learnForNature} className="w-full">
                            {learnForNatureImage.map((img, index) => (
                                <div key={index} className="w-full">
                                    <img src={img} alt="about-slider-image" className="h-full w-full" />
                                </div>
                            ))}
                        </Slider> */}
                        <Carousel
                            plugins={[autoplay.current]}
                            opts={{
                                align: 'start',
                                loop: true,
                            }}
                            className="w-full"
                        >
                            <CarouselContent className="ml-0">
                                {learnForNatureImage.map((img, index) => (
                                    <CarouselItem key={index} className="basis-full pl-0">
                                        <div className="w-full overflow-hidden">
                                            <img src={img} alt="about-slider-image" className="h-full w-full object-cover" />
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>

                            {/* Navigation Arrows */}
                            <div>
                                <CarouselPrevious className="left-2 size-10 border border-dashed border-black bg-white transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600 md:size-12 lg:left-10 lg:size-16" />
                                <CarouselNext className="right-2 size-10 border border-dashed border-black bg-white transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600 md:size-12 lg:right-10 lg:size-16" />
                            </div>
                        </Carousel>
                    </div>
                    <p className="mx-auto mt-16 mb-14 max-w-[70ch] px-4 text-center text-lg font-medium sm:text-xl md:text-2xl">
                        Education plays a vital role in how we understand the world and respond to it. Educators guide learning in classrooms,
                        learners bring curiosity and fresh ideas, and citizens carry this understanding into everyday life.
                    </p>
                    <div className="w-full">
                        {/* <Slider {...learnForNatureTwo} className="w-full">
                            {learnForNatureTwoImage.map((img, index) => (
                                <div key={index} className="w-full">
                                    <img src={img} alt="about-slider-image" className="h-full w-full" />
                                </div>
                            ))}
                        </Slider> */}
                        <Carousel
                            plugins={[autoplay.current]}
                            opts={{
                                align: 'start',
                                loop: true,
                            }}
                            className="w-full"
                        >
                            <CarouselContent className="ml-0">
                                {learnForNatureTwoImage.map((img, index) => (
                                    <CarouselItem key={index} className="basis-full pl-0">
                                        <div className="w-full overflow-hidden">
                                            <img src={img} alt="about-slider-image" className="h-full w-full object-cover" />
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>

                            {/* Navigation Arrows */}
                            <div>
                                <CarouselPrevious className="left-2 size-10 border border-dashed border-black bg-white transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600 md:size-12 lg:left-10 lg:size-16" />
                                <CarouselNext className="right-2 size-10 border border-dashed border-black bg-white transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600 md:size-12 lg:right-10 lg:size-16" />
                            </div>
                        </Carousel>
                    </div>
                    <p className="mx-auto my-16 max-w-prose px-4 text-center text-lg font-medium sm:text-xl md:text-2xl">
                        At One Planet Academy, we work closely with educators and students to understand their needs and experiences. This has
                        inspired us to create a platform that better supports learning and teaching about the environment in meaningful and practical
                        ways.
                    </p>
                    <div className="flex flex-col items-center justify-center gap-2.5">
                        <h2 className="flex justify-center text-center">
                            <span className="font-wwf text-[32px] leading-15 text-black uppercase sm:text-[50px]">One Planet</span>
                            <span className="ml-2.5 bg-black px-5 pt-0 pb-2.5 font-wwf text-[32px] leading-15 text-white uppercase sm:text-[50px]">
                                Academy
                            </span>
                        </h2>
                        {/* <p className="text-xl font-medium">Building Capacity, Engagement, and Action for Nature Text: One Planet Academy works to:</p> */}
                        <p className="text-xl font-medium">
                            A Space For Nature, <span className="font-bold text-[var(--wwf-primary)]">Online</span>
                        </p>
                    </div>
                    <p className="mx-auto mt-10 mb-8 max-w-[70ch] px-4 text-center text-lg font-medium sm:text-xl md:mb-16 md:text-2xl">
                        One Planet Academy, developed in partnership with Capgemini, brings together courses, resources, and experiences that help
                        people learn from nature, build understanding of environmental challenges, and feel empowered to act. It supports innovation
                        in learning and encourages everyone to take part in shaping a more sustainable future.
                    </p>
                    <h3 className="mb-4 text-center font-wwf text-2xl md:text-3xl">Building Capacity, Engagement, and Action for Nature</h3>
                    <p className="mb-12 text-center text-lg">One Planet Academy works to:</p>
                    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-28 px-4 md:grid-cols-3 md:gap-8">
                        {cardData.map((item) => (
                            <div className="group relative mb-8 h-[275px] w-full border border-gray-100 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-700 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(141,187,65,0.15)] md:mb-16 md:h-[350px]">
                                {/* Background Image with soft zoom */}
                                <div className="absolute inset-0 h-full w-full overflow-hidden rounded-3xl">
                                    <img
                                        src={item.imageUrl}
                                        alt={item.category}
                                        className="h-full w-full object-cover opacity-90 transition-transform duration-1000 ease-out group-hover:scale-110 group-hover:opacity-100"
                                    />
                                    {/* Soft light gradient overlay */}
                                    {/* <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-700" /> */}
                                </div>

                                {/* Floating Category Tag */}
                                <div className="absolute top-4 left-4 z-20">
                                    <div className="flex items-center gap-2 rounded-2xl border border-white bg-white px-4 py-2 shadow-sm">
                                        {/* <item.icon size={16} className="text-[#8dbb41]" /> */}
                                        <span className="text-[10px] font-black tracking-[0.2em] text-[var(--wwf-secondry)] uppercase">
                                            {item.category}
                                        </span>
                                    </div>
                                </div>

                                <div className="custom-border-slate-200 absolute right-6 -bottom-24 left-6 z-10 overflow-hidden rounded-2xl bg-white p-4 shadow-lg backdrop-blur-xl transition-all duration-500 sm:p-6 md:p-8">
                                    <div className="relative flex flex-col items-center text-center">
                                        <p className="mb-8 leading-relaxed font-semibold text-black sm:font-bold md:text-lg">{item.description}</p>
                                        <Button2 variant="tertiary" linkType="Link" href={item.link}>
                                            {item.buttonText}
                                        </Button2>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mx-auto max-w-7xl">
                        <AboutSection />
                    </div>
                    {/* {content?.article_description && (
                        <HtmlContent html={content?.article_description} className='space-y-4' />
                    )} */}
                </div>
            </section>
            <Footer />
        </>
    );
}

export const AboutSection = () => {
    return (
        <div className="px-4 pt-12 text-black md:pt-20">
            <div className="">
                {/* WWF Section */}
                <section className="grid grid-cols-1 items-center gap-10 pt-20 pb-16 text-center md:grid-cols-12 md:items-start md:text-start">
                    {/* Logo Container */}
                    <div className="flex justify-center md:col-span-3 md:justify-start">
                        <div className="custom-border-slate-200 group flex size-60 items-center justify-center rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                            <img
                                src="/images/cap-logo.jpeg"
                                alt="Capgemini Logo Placeholder"
                                className="max-h-full max-w-full object-contain transition-all"
                            />
                        </div>
                    </div>

                    {/* Content Container */}
                    <div className="space-y-6 md:col-span-9">
                        <div>
                            <h2 className="mb-1 font-wwf text-3xl uppercase md:text-4xl lg:text-5xl">About Capgemini</h2>
                            <div className="mx-auto h-[2px] w-18 rounded-full bg-[var(--wwf-secondry)] md:mx-0"></div>
                        </div>

                        <div className="space-y-4 leading-relaxed">
                            <p className="md:text-lg">
                                Capgemini is a global leader in consulting, digital transformation, technology and engineering services. The Group is
                                at the forefront of innovation to address the entire breadth of clients’ opportunities in the evolving world of cloud,
                                digital and platforms. Building on its strong 50-year+ heritage and deep industry-specific expertise, Capgemini
                                enables organizations to realize their business ambitions through an array of services from strategy to operations.
                                Capgemini is driven by the conviction that the business value of technology comes from and through people. Today, it
                                is a multicultural company of 270,000 team members in almost 50 countries. With Altran, the Group reported 2019
                                combined revenues of €17billion.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Capgemini Section */}
                <section className="grid grid-cols-1 items-center gap-10 pt-10 text-center md:grid-cols-12 md:items-start md:pt-16 md:text-start">
                    {/* Logo Container */}
                    <div className="flex justify-center md:col-span-3 md:justify-start">
                        <div className="custom-border-slate-200 group flex size-60 items-center justify-center rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                            <img
                                src="/images/wwf-logo-big.jpg"
                                alt="WWF Logo Placeholder"
                                className="max-h-full max-w-full object-contain grayscale transition-all group-hover:grayscale-0"
                            />
                        </div>
                    </div>

                    {/* Content Container */}
                    <div className="space-y-6 md:col-span-9">
                        <div>
                            <h2 className="mb-1 font-wwf text-3xl uppercase md:text-4xl lg:text-5xl">About WWF</h2>
                            <div className="mx-auto h-[2px] w-18 rounded-full bg-[var(--wwf-primary)] md:mx-0"></div>
                        </div>

                        <div className="space-y-4 leading-relaxed md:text-lg">
                            <p>
                                WWF-India was established as a Charitable Trust on 27th November 1969 to further the mission to stop the degradation
                                of the planet's natural environment and build a future in which humans live in harmony with nature. Rechristened World
                                Wide Fund for Nature-India in 1987, WWF-India has over 40 years of experience in this field.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

AboutUs.layout = (page: React.ReactNode) => <AppLayout children={page} />;
