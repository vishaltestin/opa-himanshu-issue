import Button from '@/components/Button';
import CourseCard from '@/components/CourseCard';
import FAQSection from '@/components/Faq';
import Footer from '@/components/Footer';
import { TeacherDemo } from '@/components/home/DemoBannerHome';
import { LatestNuggetPopup } from '@/components/LatestNuggetPopup';
import TestimonialsSection from '@/components/TeacheTestimonial';
import { Badge } from '@/components/ui/badge';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Skeleton } from '@/components/ui/skeleton';
import Worksheet from '@/components/WorkSheet2';
import { useBanners } from '@/hooks/useBanner';
import { useEnrolledCourses } from '@/hooks/useTotalEnrolledCourse';
import AppLayout from '@/layout/AppLayout';
import axios from '@/lib/api';
import { VITE_APP_URL } from '@/lib/app-url';
import { useAuthStore } from '@/store/authStore';
import { Head } from '@inertiajs/react';
import { useQuery } from '@tanstack/react-query';
import Autoplay from 'embla-carousel-autoplay';
import Fade from 'embla-carousel-fade';
import { BookMarked } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';

interface TopLearner {
    id: number | string;
    rank?: number;
    name: string;
    profileImg: string;
    classGrade: string;
    module: number;
    certificateCount: number;
}

interface ApiResponseItem {
    role_name: string;
    id: number;
    user_name: string;
    avatar: string;
    courses_completed: number;
    certificates_earned: string;
}

const staticEducators: TopLearner[] = [
    { id: 'e1', name: 'Kunal Sharma', profileImg: '/images/Male-Educator.webp', classGrade: 'Teacher', module: 2, certificateCount: 1 },
    { id: 'e2', name: 'Riya Patel', profileImg: '/images/Female-Educator.webp', classGrade: 'Teacher', module: 2, certificateCount: 1 },
    { id: 'e3', name: 'Rohan Chauhan', profileImg: '/images/Male-Educator.webp', classGrade: 'Teacher', module: 1, certificateCount: 1 },
    { id: 'e1', name: 'Kunal Sharma', profileImg: '/images/Male-Educator.webp', classGrade: 'Teacher', module: 2, certificateCount: 1 },
    { id: 'e2', name: 'Riya Patel', profileImg: '/images/Female-Educator.webp', classGrade: 'Teacher', module: 2, certificateCount: 1 },
    { id: 'e3', name: 'Rohan Chauhan', profileImg: '/images/Male-Educator.webp', classGrade: 'Teacher', module: 1, certificateCount: 1 },
];

export default function Teacher() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const { user, isAuthenticated } = useAuthStore();
    const autoplay = useRef(Autoplay({ delay: 3000, stopOnInteraction: false }));
    const plugin = useRef(
        Autoplay({
            delay: 3000,
            stopOnInteraction: false,
            stopOnMouseEnter: false,
        }),
    );

    const text =
        'Reflects a commitment to supporting educators with the right tools, resources, and strategies to deliver impactful instruction. By enabling thoughtful lesson planning, engaging content, and learner-centered approaches, it enhances teaching effectiveness while creating meaningful, enriching learning experiences for students.';

    const { data: popupBlogs } = useQuery({
        queryKey: ['blog-listing'],
        queryFn: async () => {
            const { data } = await axios.get('/blog');

            if (data?.status !== 1) {
                throw new Error('Failed to load blogs');
            }

            return data?.Latest_Blogs;
        },
        staleTime: 1000 * 60 * 5, // 5 minutes
    });

    const { data: courseMenus } = useQuery({
        queryKey: ['courses', 'all'],
        queryFn: async () => {
            const res = await axios.get('/courses');
            return res.data.Data;
        },
        staleTime: 1000 * 60 * 10,
        refetchOnWindowFocus: false,
    });

    const teachForNatureCourses = useMemo(() => {
        if (!courseMenus) return [];

        const menu = courseMenus.find((m: any) => m.alias === 'teach-for-nature');

        if (!menu) return [];

        return menu.courses.map((course: any) => ({
            id: course.id,
            title: course.title,
            alias: course.alias,
            introtext: course.introtext,
            introtext1: course.introtext1,
            img: course.img || `${import.meta.env.VITE_APP_URL}/${course.imgdata}`,
            video: course.video,
            sdg_goals: course.sdg_goals,
            duration: course.duration,
            grade: course.grade,
            tags: course.tags,
            parent_title: menu.title,
            parent_alias: menu.alias,
        }));
    }, [courseMenus]);

    const { data, isLoading } = useQuery({
        queryKey: ['leaderboard'],
        queryFn: async () => {
            const response = await axios.post('/role-leaderboard');
            const rawData = response.data;

            const processRole = (apiItems: ApiResponseItem[], fallbacks: TopLearner[]) => {
                const formatted = (apiItems || []).map((item) => ({
                    id: item.id,
                    name: item.user_name,
                    profileImg: item.avatar || '/images/default-user.jpg',
                    classGrade: item.role_name,
                    module: item.courses_completed,
                    certificateCount: parseInt(item.certificates_earned) || 0,
                }));

                // Logic: If less than 3, fill with static data
                if (formatted.length < 5) {
                    const needed = 5 - formatted.length;
                    return [...formatted, ...fallbacks.slice(0, needed)];
                }
                return formatted;
            };

            return {
                teachers: processRole(rawData.Teacher, staticEducators),
            };
        },
    });

    const { courses: enrolledCourses } = useEnrolledCourses(user?.id);
    const { data: aboutBanners } = useBanners('AboutSlider');

    const enrolledSet = useMemo(() => new Set(enrolledCourses.map((c) => c.menu_id)), [enrolledCourses]);

    const LoadingSkeleton = () => (
        <div className="relative flex w-full flex-col items-center p-4">
            <Skeleton className="absolute top-0 left-1/2 z-1 h-24 w-24 -translate-x-1/2 rounded-full" />
            <div className="relative mt-10 flex w-full flex-col items-center gap-2 rounded-tl-md rounded-tr-3xl rounded-br-md rounded-bl-3xl bg-gray-100 p-3 pt-12 pb-4">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="mt-2 h-8 w-full" />
            </div>
        </div>
    );

    const LearnerCard = ({ person, index }: { person: TopLearner; index: number }) => (
        <div className="relative flex flex-col items-center p-4" key={person.id}>
            <div className="custom-border-slate-200 absolute top-0 left-1/2 z-1 h-24 w-24 -translate-x-1/2 rounded-full bg-white p-2">
                <img
                    className="h-full w-full rounded-full object-cover"
                    src={person?.profileImg && person.profileImg !== 'N/A' ? `${VITE_APP_URL}/${person.profileImg}` : '/images/Male-Educator.webp'}
                    alt="profile image"
                    loading="lazy"
                />
            </div>
            <div className="relative mt-10 flex w-full flex-col items-center gap-1 rounded-tl-md rounded-tr-3xl rounded-br-md rounded-bl-3xl bg-white p-3 pt-12 pb-4 shadow-md">
                {/* <span className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--wwf-secondry)] font-bold text-white">
                    #{index + 1}
                </span> */}
                <p className="text-center text-lg font-semibold text-black">{person.name}</p>
                <p className="text-sm text-muted-foreground">{person.classGrade}</p>
                <p className="flex items-center gap-1 rounded-sm text-sm">
                    <BookMarked className="size-3" />
                    {person.module} Course Enrolled
                </p>
                <Badge className="mt-2 rounded-sm border-[var(--wwf-secondry)] bg-transparent text-accent-foreground">
                    <i className="bi bi-award mr-1"></i>
                    {person.certificateCount} Certificate Achieved
                </Badge>
            </div>
        </div>
    );

    return (
        <>
            <Head>
                <title>One Planet Academy for Teachers and Educators | WWF-India</title>
            </Head>
            {popupBlogs && <LatestNuggetPopup data={popupBlogs} />}
            <TeacherDemo />
            {/* <HomeAnimatedBanner />  */}
            <section className="pt-8 pb-16 md:pt-16 md:pb-28">
                <div className="mx-auto w-full max-w-7xl px-4">
                    <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-2 md:gap-0">
                        <div className="h-full md:pe-12">
                            <div className="h-full w-full">
                                <img src="/images/LESSON-PLAN-BUILDER.webp" alt="" className="h-full w-full rounded-lg object-fill" />
                            </div>
                        </div>
                        <div className="pb-0 md:ps-12 md:pb-4">
                            <div className="flex w-full flex-col items-center text-center md:items-start md:text-start">
                                {/* <SectionBadge icon={Wand2} text="Create Instantly" colorClass="text-blue-600" bgClass="bg-blue-50" borderClass="border-blue-100" /> */}
                                <h2 className="mb-4 font-wwf text-3xl leading-snug font-normal text-black sm:text-4xl md:text-5xl lg:text-6xl">
                                    Lesson Plan Builder
                                </h2>
                                <p className="sm:tex-lg mb-4 text-black md:max-w-prose md:text-xl">
                                    Planning meaningful lessons takes time and thought. We understand that balancing this with everything else can be
                                    challenging.
                                </p>
                                <p className="sm:tex-lg mb-4 text-black md:max-w-prose md:text-xl">
                                    Our AI-powered lesson plan builder is here to support you. It helps you create structured, curriculum-aligned
                                    lesson plans in minutes!
                                </p>
                                <p className="sm:tex-lg mb-8 text-black md:max-w-prose md:text-xl">
                                    Enter your classroom details and goals. The tool draws on hundreds of One Planet Academy resources and trusted
                                    teaching approaches to generate a lesson plan or worksheet. You can review, adapt, and use it in your classroom.
                                </p>
                                <Button href={route('ai-lesson-plan-generator')} variant="secondary" className="w-auto">
                                    Generate Lesson Plan
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Worksheet />
            <section className="pb-16 lg:pb-28">
                <div className="mb-4 w-full lg:mb-0">
                    <div className="mx-auto mb-10 flex w-full max-w-7xl flex-col items-start justify-between gap-4 px-4 md:flex-row md:items-center">
                        <div className="flex flex-col md:flex-row md:items-center">
                            <div className="flex w-full items-center justify-between lg:w-auto">
                                <h2 className="mb-2 flex-shrink-0 font-wwf text-4xl leading-snug font-normal sm:text-4xl md:mb-4 md:text-6xl md:leading-[1.3]">
                                    Our Courses
                                </h2>
                                <Button variant="tertiary" className="inline-flex sm:hidden">
                                    Explore
                                </Button>
                            </div>
                            <img src="/images/arrow.png" alt="" loading="lazy" className="hidden h-16 rotate-[-9deg] md:block" />
                            <p className="mt-2 max-w-prose md:mt-0 md:ml-8">
                                Choose from courses designed to support you in teaching your subject and environmental topics. Each course helps you
                                bring concepts into the classroom in ways that are engaging and easy for students to understand.
                            </p>
                        </div>

                        {/* Right section */}
                        <div className="our-course_right flex w-full items-center justify-center gap-3 self-start md:self-center lg:w-auto lg:justify-start">
                            <Button variant="tertiary" className="hidden sm:inline-flex" linkType="Link" href="/teach-for-nature">
                                Explore
                            </Button>
                        </div>
                    </div>
                    <Carousel
                        opts={{
                            align: 'center',
                            loop: true,
                        }}
                        className="w-full"
                    >
                        <CarouselContent className="-ml-4">
                            {teachForNatureCourses?.map((course: any) => (
                                <CarouselItem key={course.id} className="basis-[85%] md:basis-[48%] lg:basis-[28%]">
                                    <div className="h-full p-0.5">
                                        <CourseCard
                                            key={course.alias}
                                            title={course.title}
                                            alias={course.alias}
                                            description={course.introtext}
                                            modules={course.introtext1}
                                            duration={course.duration}
                                            grade={course.grade}
                                            videoUrl={course.video}
                                            imageUrl={course.img}
                                            parentTitle={course.parent_title}
                                            parentAlias={course.parent_alias}
                                            isEnrolled={enrolledSet.has(course.id)}
                                        />
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>

                        {/* Hide arrows on mobile to match your slick settings */}
                        <div className="hidden md:block">
                            <CarouselPrevious className="left-8 size-16 border border-dashed border-black transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600" />
                            <CarouselNext className="right-8 size-16 border border-dashed border-black transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600" />
                        </div>
                    </Carousel>
                </div>
            </section>
            <section className="px-4 pb-16 md:pb-24">
                <div className="mx-auto w-full max-w-7xl">
                    <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-2 md:gap-0">
                        <div className="order-2 md:order-1 md:pe-12">
                            <div className="flex w-full flex-col items-center text-center md:items-start md:text-start">
                                {/* <SectionBadge icon={Leaf} text="Eco Insights" colorClass="text-blue-600" bgClass="bg-blue-50" borderClass="border-blue-100" /> */}
                                <h2 className="mb-4 font-wwf text-3xl leading-snug font-normal text-black sm:text-4xl md:text-5xl lg:text-6xl">
                                    Carbon Footprint Calculator
                                </h2>
                                <p className="mb-8 text-black sm:text-lg md:max-w-prose md:text-xl">
                                    Our daily choices, from using electricity to travelling or managing waste, all have an impact on the environment.
                                    This calculator helps you and your students understand how these everyday actions contribute to a carbon
                                    footprint. It can be used as a simple classroom tool to encourage reflection and support more responsible,
                                    sustainable choices.
                                </p>
                                <Button variant="secondary" href="/carbon-footprint-tracker" linkType="Link" className="w-auto">
                                    Explore
                                </Button>
                            </div>
                        </div>
                        <div className="order-1 md:order-2 md:ps-12">
                            <div className="h-full w-full">
                                <img src="/images/CARBON-FOOTPRINT-CALCULATOR.webp" alt="" className="h-full w-full rounded-lg object-fill" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mb-10 bg-[#f7f8fa] py-16 lg:py-18">
                <div className="mx-auto w-full max-w-7xl">
                    <div className="w-full px-4 lg:px-6">
                        <div className="mb-12 text-center">
                            <span className="rounded-full bg-[var(--wwf-secondry)]/10 px-3 py-1 text-xs font-bold text-[var(--wwf-secondry)]">
                                Meet Our
                            </span>
                            <h2 className="mb-4 font-wwf text-3xl leading-snug font-normal sm:text-4xl md:text-5xl lg:text-6xl">Top Educators</h2>
                            <p className="mx-auto leading-relaxed font-medium sm:text-lg md:max-w-prose">
                                Celebrating the achievements of our most dedicated learners who continue to inspire with their commitment and growth
                            </p>
                        </div>
                        {isLoading ? (
                            <div className="flex gap-4 px-8">
                                <LoadingSkeleton />
                                <LoadingSkeleton />
                            </div>
                        ) : (
                            <section className="relative w-full lg:px-8">
                                <Carousel
                                    plugins={[autoplay.current]}
                                    opts={{
                                        align: 'start',
                                        loop: true,
                                    }}
                                    className="w-full"
                                >
                                    {/* -ml-4 and pl-4 create the gutter between LearnerCards */}
                                    <CarouselContent className="-ml-4">
                                        {data?.teachers?.map((learner: any, index: number) => (
                                            <CarouselItem key={`${learner.id}-${index}`} className="basis-full pl-4 md:basis-1/4">
                                                <div className="h-full py-2">
                                                    <LearnerCard person={learner} index={index} />
                                                </div>
                                            </CarouselItem>
                                        ))}
                                    </CarouselContent>

                                    {/* Arrows are visible on all breakpoints per your settings */}
                                    <CarouselPrevious className="left-0 size-10 border border-dashed border-black bg-white transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600 md:size-12 lg:-left-7 lg:size-16" />
                                    <CarouselNext className="right-0 size-10 border border-dashed border-black bg-white transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600 md:size-12 lg:-right-7 lg:size-16" />
                                </Carousel>
                            </section>
                        )}
                    </div>
                </div>
            </section>

            <TestimonialsSection />

            <FAQSection />

            <section className="wwf-about relative overflow-hidden px-4 pt-10 pb-16 md:pt-16 md:pb-28">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col gap-10 md:flex-row md:gap-0">
                        <div className="md:w-1/2 md:pe-6">
                            <div className="image-box relative block h-full sm:px-4">
                                <div className="shape !-top-7">
                                    <img src="images/shape-1.png" alt="" />
                                </div>
                                <div className="shape-2">
                                    <img src="images/ring.png" alt="" className="spin-animation" />
                                </div>
                                <Carousel
                                    plugins={[plugin.current, Fade()]}
                                    opts={{
                                        loop: true,
                                        watchDrag: false,
                                    }}
                                    className="h-full w-full"
                                >
                                    <CarouselContent>
                                        {aboutBanners?.map((banner, index) => (
                                            <CarouselItem key={index} className="basis-full">
                                                <div className="image">
                                                    <img src={banner.file} alt={banner.name} loading="lazy" />
                                                </div>
                                            </CarouselItem>
                                        ))}
                                    </CarouselContent>
                                    {/* <CarouselContent>
                                        <CarouselItem className="basis-full">
                                            <div className="h-full">
                                                <div className="image">
                                                    <img
                                                        loading="lazy"
                                                        src="https://natureconnect.digitalfueled.in/public/photos/shares/image/banner/TN_Bonds-with-Biodiversity.jpg"
                                                        alt=""
                                                    />
                                                </div>
                                            </div>
                                        </CarouselItem>
                                        <CarouselItem className="basis-full">
                                            <div className="h-full">
                                                <div className="image">
                                                    <img
                                                        loading="lazy"
                                                        src="https://natureconnect.digitalfueled.in/public/photos/shares/image/banner/TN_Ours-is-Nature.jpg"
                                                        alt=""
                                                    />
                                                </div>
                                            </div>
                                        </CarouselItem>
                                        <CarouselItem className="basis-full">
                                            <div className="h-full">
                                                <div className="image">
                                                    <img
                                                        loading="lazy"
                                                        src="https://natureconnect.digitalfueled.in/public/frontend/images/Gallery/gallery-11.webp"
                                                        alt=""
                                                    />
                                                </div>
                                            </div>
                                        </CarouselItem>
                                        <CarouselItem className="basis-full">
                                            <div className="h-full">
                                                <div className="image">
                                                    <img
                                                        loading="lazy"
                                                        src="https://natureconnect.digitalfueled.in/public/frontend/images/Gallery/gallery-9.png"
                                                        alt=""
                                                    />
                                                </div>
                                            </div>
                                        </CarouselItem>
                                    </CarouselContent> */}
                                </Carousel>
                            </div>
                        </div>
                        <div className="md:w-1/2 md:ps-12">
                            <div className="flex h-full flex-col items-center justify-center text-center md:items-start md:text-start">
                                <h2 className="mb-4 font-wwf text-3xl leading-snug font-normal sm:text-4xl lg:text-6xl lg:leading-[1.3]">
                                    About One Planet Academy
                                </h2>
                                <p className="mb-4 text-lg font-semibold sm:text-xl">
                                    One Planet Academy is WWF-India’s environmental education platform for educators, learners, and citizens.
                                </p>
                                <p className="mb-4 text-base sm:text-lg">
                                    It brings together resources and tools that make it easier to understand environmental issues, support teaching
                                    and learning, and connect knowledge to everyday action. The platform offers curriculum-aligned content,
                                    interactive experiences, and practical resources. It aims to build the knowledge and skills needed to learn,
                                    teach, and act for the environment in meaningful ways.
                                </p>
                                <div className="mt-8 flex flex-row justify-center gap-4 lg:justify-start">
                                    <Button variant="secondary" linkType="Link" href="/about-us">
                                        Learn More
                                    </Button>
                                    {!isAuthenticated && (
                                        <Button variant="tertiary" linkType="Link" href="/register">
                                            Join Us
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}

Teacher.layout = (page: React.ReactNode) => <AppLayout children={page} />;
