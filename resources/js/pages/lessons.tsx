import { Button } from '@/components/ui/button';
import { Clock, Download, GraduationCap, ListFilter, Pencil, Tag } from 'lucide-react';
import { useRef, useState } from 'react';

import { Dialog, DialogTrigger } from '@/components/ui/dialog';

import Button2 from '@/components/Button';
import Footer from '@/components/Footer';
import LoginModal from '@/components/LoginModal';
import { LessonWorksheetFilterSearch } from '@/components/search/LessonWorsheetFilterSearch';
import { BookCardSkeleton } from '@/components/skeletons/BookSkeleton';
import { useContentByAlias } from '@/hooks/useContent';
import { useLessonWorksheetFilters } from '@/hooks/useResourecFilters';
import AppLayout from '@/layout/AppLayout';
import axios from '@/lib/api';
import { VITE_APP_URL } from '@/lib/app-url';
import { getTextFromHtml } from '@/lib/getTextFromHtml';
import { useAuthStore } from '@/store/authStore';
import { Head } from '@inertiajs/react';
import { useQuery } from '@tanstack/react-query';

export default function AiLessonPlans() {
    const [openItem, setOpenItem] = useState<string | undefined>(undefined);
    const sectionRef = useRef<HTMLDivElement>(null);

    const { user } = useAuthStore();

    const { data: banner } = useContentByAlias('lessons');
    const content = banner?.ContentData;

    const { data, isLoading, isError } = useQuery({
        queryKey: ['lessonplan'],
        queryFn: async () => {
            const { data } = await axios.post('/get-lessonplan');

            if (data?.status !== 1) {
                throw new Error('Failed to load lesson plans');
            }

            return data;
        },
    });

    const lessonPlan = data?.Data || [];

    const { filters, setFilters, filteredData } = useLessonWorksheetFilters(lessonPlan);

    const handleDownload = async (item: any) => {
        try {
            // 1. Send tracking data to your API
            await axios.post('/download', {
                user_id: user?.id, // Ensure your authStore provides 'id'
                type: 'LessonPlan',
                title: item.title,
                topic_id: item.id, // Or item.topic_id depending on your API data
            });

            // 2. Trigger the actual file download
            const link = document.createElement('a');
            link.href = `${VITE_APP_URL}/${item.file}`;
            link.target = '_blank';

            // The 'download' attribute prompts the browser to save instead of open
            link.setAttribute('download', item.title || 'download');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            console.error('Download failed:', error);
        }
    };

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault(); // 👈 prevent default anchor navigation
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    return (
        <>
            <Head title="Lesson Plan | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />
            {/* <HeaderTeacher /> */}

            <div className="relative w-full overflow-hidden border-b bg-white">
                <img
                    src="/images/Resources-04.webp"
                    loading="lazy"
                    className="h-full min-h-86 w-full object-cover object-left sm:min-h-96 sm:object-center md:min-h-108"
                />
                <div className="absolute top-1/2 left-1/2 z-1 h-full w-full -translate-x-1/2 -translate-y-1/2 sm:top-0 sm:left-0 sm:-translate-x-0 sm:-translate-y-0">
                    <div className="flex h-full w-full flex-col items-center justify-center sm:flex-row sm:justify-start">
                        <div className="relative z-4 order-2 flex flex-col items-center px-3 py-8 text-center sm:order-1 sm:w-1/2 sm:items-start sm:pl-14 sm:text-start md:py-0 md:pl-28">
                            {/* <span className="mb-1 hidden rounded-full bg-[var(--wwf-secondry)]/20 px-4 py-1 text-sm font-semibold text-[var(--wwf-secondry)] sm:inline-block">
                            {tag}
                        </span> */}
                            {content?.sub_title || content?.title ? (
                                <h1 className="mb-4 max-w-[32ch] font-wwf text-3xl text-primary sm:block md:text-5xl">
                                    {content?.sub_title ? content?.sub_title : content?.title}
                                </h1>
                            ) : (
                                <div className="mb-4 h-8 w-3/4 max-w-[32ch] animate-pulse rounded bg-gray-300/50 sm:block md:h-12"></div>
                            )}
                            {content?.introtext ? (
                                <p className="mb-6 text-white sm:mb-6 md:mb-8 md:pr-12 md:text-xl">{content?.introtext}</p>
                            ) : (
                                <div className="mb-6 w-full space-y-2 sm:mb-6 md:mb-8 md:pr-12">
                                    <div className="h-4 w-full animate-pulse rounded bg-gray-300/50 md:h-6"></div>
                                    <div className="h-4 w-5/6 animate-pulse rounded bg-gray-300/50 md:h-6"></div>
                                </div>
                            )}
                            <div className="flex items-center gap-4">
                                <Button2 onClick={handleScroll} variant="secondary" className="text-primary md:px-6 md:pt-[0.6rem] md:pb-[0.6rem]">
                                    Browse Lessons
                                </Button2>
                                <Button2
                                    onClick={handleScroll}
                                    variant="tertiary"
                                    linkType="Link"
                                    href="/ai-lesson-plan-generator"
                                    className="md:px-6 md:pt-[0.6rem] md:pb-[0.6rem]"
                                >
                                    Create Lesson Plan
                                </Button2>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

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
                    <LessonWorksheetFilterSearch filters={filters} setFilters={setFilters} openItem={openItem} setOpenItem={setOpenItem} />
                    <div className="relative mt-6 grid grid-cols-1 gap-8 pt-4 sm:grid-cols-2 md:grid-cols-4 md:space-y-8">
                        <div
                            className="absolute top-1/2 -left-36 w-[26rem] max-w-full -translate-y-1/2 overflow-hidden rounded-full opacity-20 mix-blend-multiply"
                            style={{ background: 'radial-gradient(50% 50%,#fff0 0,#fff 100%)' }}
                        >
                            <img className="h-auto max-w-full text-transparent opacity-100 mix-blend-lighten" src="/images/dot-shape.gif" alt="" />
                        </div>
                        {isLoading ? (
                            Array.from({ length: 8 }).map((_, i) => <BookCardSkeleton key={i} />)
                        ) : filteredData.length > 0 ? (
                            filteredData.map((data, index) => (
                                <div key={index} className="w-full">
                                    <div className="group relative w-full">
                                        {/* 2. Card Container: Absolute positioned to 'pop out' without moving neighbors */}
                                        <div className="relative h-full w-full rounded-lg border border-slate-200 bg-white shadow-lg transition-all duration-300 ease-out md:rounded-xl">
                                            {/* Image Section */}
                                            <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-slate-100">
                                                <img src={data.image} alt={data.title} className="h-full w-full object-cover" />

                                                {/* Floating Badge (Top Right) */}
                                                <div className="absolute top-3 right-3">
                                                    <div className="flex items-center gap-2 rounded-sm bg-white/90 px-2.5 py-1 text-sm font-semibold shadow-sm backdrop-blur-sm">
                                                        <Pencil className="h-4 w-4 text-[var(--wwf-secondry)]" />
                                                        Lesson Plan
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Content Section */}
                                            <div className="relative flex h-[116px] flex-col gap-2 rounded-b-2xl bg-white p-4">
                                                <div className="h-px w-full bg-slate-100" />
                                                {/* Default View Content */}
                                                <div className="space-y-1">
                                                    <div className="mb-1 flex items-center justify-between text-xs font-medium text-slate-500">
                                                        <span className="tracking-wide text-slate-400 uppercase">{data.subject}</span>
                                                        <div className="flex items-center gap-1">
                                                            <span className="rounded-full bg-slate-100 px-2 py-0.5">{data.class}</span>
                                                        </div>
                                                    </div>

                                                    <h3 className="mt-1 mb-2 line-clamp-2 leading-snug font-semibold text-black group-hover:line-clamp-none sm:text-lg">
                                                        {data.title}
                                                    </h3>
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="invisible absolute -bottom-10 left-1/2 z-[1050] h-auto w-[310px] -translate-x-1/2 translate-y-24 overflow-hidden rounded-xl bg-white opacity-0 shadow-xl transition-all duration-200 ease-in-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
                                            style={{ border: '1px solid var(--wwf-primary)' }}
                                        >
                                            <div className="max-h-50 overflow-hidden">
                                                <img src={data.image} alt="" className="h-full w-full object-cover object-top" />
                                            </div>

                                            <div className="space-y-3 p-3">
                                                {/* Divider */}
                                                <div className="h-px w-full bg-slate-100" />
                                                <h3 className="line-clamp-2 leading-snug font-semibold text-black group-hover:line-clamp-none sm:text-lg">
                                                    {data.title}
                                                </h3>

                                                {/* Info Grid */}
                                                <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3">
                                                    <div className="flex items-center gap-1 text-xs text-slate-700">
                                                        <GraduationCap className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
                                                        <span className="font-semibold"></span>
                                                        {data.class}
                                                    </div>
                                                    <div className="flex items-center gap-1 text-xs text-slate-700">
                                                        <Clock className="h-3.5 w-3.5 shrink-0 text-orange-500" />
                                                        <span className="font-semibold"></span> {data.duration_time}
                                                    </div>
                                                    <div className="col-span-2 flex items-start gap-2 text-xs text-slate-700">
                                                        <Tag className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                                                        <span className="text-slate-600">{data.goal}</span>
                                                    </div>
                                                </div>
                                                {!user ? (
                                                    <Dialog>
                                                        <DialogTrigger asChild>
                                                            <button className="flex w-full cursor-pointer items-center justify-center gap-2 pt-1 font-semibold text-black hover:text-[var(--wwf-secondry)]">
                                                                <Download className="h-4 w-4" /> Download
                                                            </button>
                                                        </DialogTrigger>

                                                        <LoginModal />
                                                    </Dialog>
                                                ) : (
                                                    // <a
                                                    //     href={`${VITE_APP_URL}/${data.file}`}
                                                    //     target="_blank"
                                                    //     rel="noopener noreferrer"
                                                    //     className="w-full pt-1 text-black font-semibold flex items-center justify-center gap-2 hover:text-[var(--wwf-secondry)]"
                                                    // >
                                                    //     <Download className="w-4 h-4" /> Download
                                                    // </a>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDownload(data)}
                                                        className="flex w-full cursor-pointer items-center justify-center gap-2 pt-1 font-semibold text-black transition-colors hover:text-[var(--wwf-secondry)]"
                                                    >
                                                        <Download className="h-4 w-4" /> Download
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="col-span-full py-20 text-center text-gray-500">No resources found matching your criteria.</p>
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

AiLessonPlans.layout = (page: React.ReactNode) => <AppLayout children={page} />;
