import { Button } from '@/components/ui/button';
import { ListFilter } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';

import CourseCard from '@/components/CourseCard';
import Footer from '@/components/Footer';
import { CourseFilterSearch } from '@/components/search/CourseFilterSearch';
import { useContentByAlias } from '@/hooks/useContent';
import AppLayout from '@/layout/AppLayout';
import axios from '@/lib/api';
import { getTextFromHtml } from '@/lib/getTextFromHtml';
import { Head } from '@inertiajs/react';
import { useQuery } from '@tanstack/react-query';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { useEnrolledCourses } from '@/hooks/useTotalEnrolledCourse';
import { useAuthStore } from '@/store/authStore';

export default function TeachForNature() {
    const [openItem, setOpenItem] = useState<string | undefined>(undefined);
    const sectionRef = useRef<HTMLDivElement>(null);
    const [filters, setFilters] = useState({
        query: '',
        tag: '',
        grade: '',
        sdg: '',
    });

    const { user } = useAuthStore();
    const { data: banner } = useContentByAlias('teach-for-nature');
    const content = banner?.ContentData;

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

    const { courses: enrolledCourses } = useEnrolledCourses(user?.id);

    const filteredCourses = useMemo(() => {
        return teachForNatureCourses.filter((course: any) => {
            const matchesQuery =
                course.title.toLowerCase().includes(filters.query.toLowerCase()) ||
                course.introtext.toLowerCase().includes(filters.query.toLowerCase());

            const matchesGrade = !filters.grade || filters.grade === 'all' || course.grade?.includes(filters.grade);

            const matchesTag = !filters.tag || filters.tag === 'all' || course.tags?.includes(filters.tag);

            const matchesSDG = !filters.sdg || filters.sdg === 'all' || course.sdg_goals?.includes(filters.sdg);

            return matchesQuery && matchesGrade && matchesTag && matchesSDG;
        });
    }, [teachForNatureCourses, filters]);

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
                    <CourseFilterSearch openItem={openItem} setOpenItem={setOpenItem} filters={filters} setFilters={setFilters} />
                    <div className="relative grid grid-cols-1 space-y-8 pt-4 md:grid-cols-3 md:gap-8">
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

TeachForNature.layout = (page: React.ReactNode) => <AppLayout children={page} />;
