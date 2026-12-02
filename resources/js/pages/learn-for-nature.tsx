import CourseCard from '@/components/CourseCard';
import Footer from '@/components/Footer';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { CourseFilterSearch } from '@/components/search/CourseFilterSearch';
import { Button } from '@/components/ui/button';
import { useContentByAlias } from '@/hooks/useContent';
import { useEnrolledCourses } from '@/hooks/useTotalEnrolledCourse';
import AppLayout from '@/layout/AppLayout';
import axios from '@/lib/api';
import { getTextFromHtml } from '@/lib/getTextFromHtml';
import { useAuthStore } from '@/store/authStore';
import { Head } from '@inertiajs/react';
import { useQuery } from '@tanstack/react-query';
import { ListFilter } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';

export default function LearnForNature() {
    const [openItem, setOpenItem] = useState<string | undefined>(undefined);
    const sectionRef = useRef<HTMLDivElement>(null);
    const [filters, setFilters] = useState({
        query: '',
        tag: '',
        grade: '',
        sdg: '',
    });
    const { user } = useAuthStore();
    const { data: banner } = useContentByAlias('learn-for-nature');
    const content = banner?.ContentData;

    const { data: courseMenus, isLoading } = useQuery({
        queryKey: ['courses', 'all'],
        queryFn: async () => {
            const res = await axios.get('/courses');
            return res.data.Data;
        },
        staleTime: 1000 * 60 * 10,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
    });

    const learnForNatureCourses = useMemo(() => {
        if (!courseMenus) return [];

        const menu = courseMenus.find((m: any) => m.alias === 'learn-for-nature');

        if (!menu) return [];

        return menu.courses
        .filter((course: any) => course.alias !== 'child-safeguarding-policy')
        .map((course: any) => ({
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

    const { courses: enrolledCourses } = useEnrolledCourses(user?.id);

    const filteredCourses = useMemo(() => {
        return learnForNatureCourses.filter((course: any) => {
            const matchesQuery =
                course.title.toLowerCase().includes(filters.query.toLowerCase()) ||
                course.introtext.toLowerCase().includes(filters.query.toLowerCase());

            const matchesGrade = !filters.grade || filters.grade === 'all' || course.grade?.includes(filters.grade);

            const matchesTag = !filters.tag || filters.tag === 'all' || course.tags?.includes(filters.tag);

            const matchesSDG = !filters.sdg || filters.sdg === 'all' || course.sdg_goals?.includes(filters.sdg);

            return matchesQuery && matchesGrade && matchesTag && matchesSDG;
        });
    }, [learnForNatureCourses, filters]);

    const enrolledSet = useMemo(() => new Set(enrolledCourses.map((c) => c.menu_id)), [enrolledCourses]);
    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault(); // 👈 prevent default anchor navigation
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    return (
        <>
            <Head title={content?.metatitle}>
                <meta name="description" content={content?.metadescription} />
            </Head>
            {/* <HeaderStudent /> */}

            {/* <div className="relative w-full overflow-hidden border-b bg-[#EFf1FE]">
                <div className="pointer-events-none absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-purple-200/30 blur-3xl"></div>
                <div className="pointer-events-none absolute right-[-10%] bottom-[-10%] h-[600px] w-[600px] rounded-full bg-indigo-200/30 blur-3xl"></div>

                <div className="relative mx-auto max-w-full">
                    <div className="flex flex-col items-center sm:flex-row">
                        <div className="relative z-4 order-2 flex flex-col items-center px-3 py-8 text-center sm:order-1 sm:w-1/2 sm:items-start sm:pl-14 sm:text-start md:py-0 md:pl-28">
                            <span className="hidden sm:inline-block mb-1 rounded-full bg-[var(--wwf-secondry)]/20 px-4 py-1 text-sm font-semibold text-[var(--wwf-secondry)]">
                                Our Courses
                            </span>
                            <h1 className="hidden sm:block mb-4 font-wwf text-3xl md:text-5xl">{highlightText(content?.sub_title, content?.title)}</h1>
                            <p className="mb-0 sm:mb-4 md:mb-8 md:pr-12 md:text-xl">{content?.introtext}</p>
                            <Button2 onClick={handleScroll} variant="secondary" className="hidden sm:flex md:px-6 md:pt-[0.6rem] md:pb-[0.6rem]">
                                Browse the Course
                            </Button2>
                        </div>
                        <div className="relative order-1 w-full sm:order-2 sm:w-1/2">
                            <div className="intro-banner-img flex h-50 w-full items-center overflow-hidden sm:h-72 md:h-108 md:max-h-108">
                                <img height={475} src={content?.img1} loading="lazy" className="h-full w-full object-cover object-center" />
                            </div>
                            <div className="sm:hidden absolute h-full w-full top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center">
                                <span className="mb-1 rounded-full bg-[#e6cdc4] px-4 py-1 text-sm font-semibold text-[var(--wwf-secondry)]">
                                    Our Courses
                                </span>
                                <h1 className="mb-4 font-wwf text-3xl md:text-5xl">{highlightText(content?.sub_title, content?.title)}</h1>
                            </div>
                        </div>
                    </div>
                </div>
            </div> */}
            {/* <BannerStyleOne
                title={content?.title}
                tag="Our Courses"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Browse the Course"
            /> */}

            <BannerStyleTwo
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Browse the Course"
            />

            <section className="w-full scroll-mt-28 overflow-hidden pt-8 pb-16 md:pb-28" ref={sectionRef} id="target">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="flex w-full flex-col items-center justify-between gap-8 text-center md:flex-row md:gap-12 md:text-start">
                        <div className="flex">
                            <p className="md:text-lg">{getTextFromHtml(content?.article_description)}</p>
                        </div>
                        <div
                            className="custom-border-primary group flex shrink-0 cursor-pointer items-center gap-3 rounded-full border border-[var(--wwf-primary)] p-1 select-none"
                            onClick={() => setOpenItem(openItem === 'item-1' ? undefined : 'item-1')}
                        >
                            <Button variant="grn" className="size-10 rounded-full p-3 pb-0 group-hover:bg-[var(--wwf-primary)]/80 md:size-12 md:p-4">
                                <ListFilter />
                            </Button>
                            <span className="pr-3 font-medium text-gray-800">Refine by Filter</span>
                        </div>
                    </div>
                    {/* <CourseFilterSearch openItem={openItem} setOpenItem={setOpenItem} /> */}
                    <CourseFilterSearch openItem={openItem} setOpenItem={setOpenItem} filters={filters} setFilters={setFilters} />
                    <div className="relative grid grid-cols-1 space-y-8 pt-4 sm:grid-cols-2 md:grid-cols-3 md:gap-8">
                        <div
                            className="absolute top-1/2 -left-36 w-[26rem] max-w-full -translate-y-1/2 overflow-hidden rounded-full opacity-20 mix-blend-multiply"
                            style={{ background: 'radial-gradient(50% 50%,#fff0 0,#fff 100%)' }}
                        >
                            <img className="h-auto max-w-full text-transparent opacity-100 mix-blend-lighten" src="/images/dot-shape.gif" alt="" />
                        </div>
                        {filteredCourses.length > 0 ? (
                            filteredCourses.map((course: any) => (
                                <div key={course.id} className="w-full">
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
                            ))
                        ) : (
                            <div className="col-span-3 py-20 text-center text-gray-500">No courses found matching your criteria.</div>
                        )}
                        <div
                            className="absolute -right-36 -bottom-24 -z-[1] w-[26rem] max-w-full overflow-hidden rounded-full opacity-20 mix-blend-multiply"
                            style={{ background: 'radial-gradient(50% 50%,#fff0 0,#fff 100%)' }}
                        >
                            <img className="h-auto max-w-full text-transparent opacity-100 mix-blend-lighten" src="/images/dot-shape.gif" alt="" />
                        </div>
                    </div>
                </div>
                {/* <div className="flex justify-center mt-12">
                    <Button
                        variant='orgOutline'
                        size='lg2'
                        className='rounded-lg'
                    >
                        <Loader className='size-5 mt-1' /> Load More
                    </Button>
                </div> */}
            </section>
            <Footer />
        </>
    );
}

LearnForNature.layout = (page: React.ReactNode) => <AppLayout children={page} />;
