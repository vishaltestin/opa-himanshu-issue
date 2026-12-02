import { useLessonFilters } from '@/hooks/useResourecFilters';
import axios from '@/lib/api';
import { VITE_APP_URL } from '@/lib/app-url';
import { useAuthStore } from '@/store/authStore';
import { Link } from '@inertiajs/react';
import { useQuery } from '@tanstack/react-query';
import Autoplay from 'embla-carousel-autoplay';
import { Clock, Download, GraduationCap, ListFilter, Pencil, Plus, Tag } from 'lucide-react';
import { useRef, useState } from 'react';
import Button2 from './Button';
import LoginModal from './LoginModal';
import { LessonFilterSearch } from './search/LessonFilterSearch';
import { BookCardSkeleton } from './skeletons/BookSkeleton';
import { Button } from './ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { Dialog, DialogTrigger } from './ui/dialog';

// --- Main Card Component ---
const WorksheetCard = ({ data, isAuthenticated }: any) => {
    return (
        // 1. Wrapper: Holds space in the grid (prevents layout shift)
        <div className="group relative w-full">
            {/* 2. Card Container: Absolute positioned to 'pop out' without moving neighbors */}
            <div className="relative h-full w-full rounded-xl border border-slate-200 bg-white shadow-lg transition-all duration-300 ease-out">
                {/* Image Section */}
                <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-slate-100">
                    <img src={data.image} alt={data.title} className="h-full w-full object-cover" />

                    {/* Floating Badge (Top Right) */}
                    <div className="absolute top-3 right-3">
                        <div className="flex items-center gap-2 rounded-sm bg-white/90 px-2.5 py-1 text-sm font-semibold shadow-sm backdrop-blur-sm">
                            <Pencil className="h-4 w-4 text-[var(--wwf-secondry)]" />
                            {data.type}
                        </div>
                    </div>

                    {/* Overlay Gradient (Only visible on hover for text readability) */}
                    {/* <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" /> */}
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

                        <h3 className="mt-1 mb-2 line-clamp-2 text-lg leading-snug font-semibold text-black group-hover:line-clamp-none">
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
                    <h3 className="line-clamp-2 text-lg leading-snug font-semibold text-black group-hover:line-clamp-none">{data.title}</h3>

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
                    {!isAuthenticated ? (
                        <Dialog>
                            <DialogTrigger asChild>
                                <button className="flex w-full cursor-pointer items-center justify-center gap-2 pt-1 font-semibold text-black hover:text-[var(--wwf-secondry)]">
                                    <Download className="h-4 w-4" /> Download
                                </button>
                            </DialogTrigger>

                            <LoginModal />
                        </Dialog>
                    ) : (
                        <a
                            href={`${VITE_APP_URL}/${data.file}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex w-full items-center justify-center gap-2 pt-1 font-semibold text-black hover:text-[var(--wwf-secondry)]"
                        >
                            <Download className="h-4 w-4" /> Download
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};

export default function Worksheet() {
    const [openItem, setOpenItem] = useState<string | undefined>(undefined);
    const { isAuthenticated } = useAuthStore();
    const autoplay = useRef(Autoplay({ delay: 3000, stopOnInteraction: false }));

    const { data, isLoading, isError } = useQuery({
        queryKey: ['home-resources'],
        queryFn: async () => {
            const [worksheetRes, lessonplanRes] = await Promise.all([axios.post('/get-worksheet'), axios.post('/get-lessonplan')]);

            if (worksheetRes.data?.status !== 1) {
                throw new Error('Failed to load worksheets');
            }

            if (lessonplanRes.data?.status !== 1) {
                throw new Error('Failed to load lesson plans');
            }

            return {
                worksheets: worksheetRes.data.Data,
                lessonplans: lessonplanRes.data.Data,
            };
        },
        staleTime: 1000 * 60 * 5,
    });

    const allItems = [...(data?.worksheets ?? []), ...(data?.lessonplans ?? [])];

    const { filters, setFilters, filteredData } = useLessonFilters(allItems);

    return (
        <div className="relative mb-30 bg-[#F7F8FA] px-4 pt-10 pb-8 md:pt-14">
            {/* <div className="absolute w-full bg-[#F7F8FA] h-full -z-1 top-0 pointer-events-none" /> */}
            <div className="relative mx-auto max-w-7xl">
                <div className="flex w-full flex-col items-center justify-between gap-8 text-center md:flex-row md:gap-0 md:text-start">
                    <div className="flex shrink-0 flex-col items-center gap-4 md:flex-row md:gap-0">
                        <h2 className="font-wwf text-3xl md:text-4xl lg:text-5xl">Resources</h2>
                        <img src="/images/arrow.png" alt="" className="hidden h-16 rotate-[-9deg] xl:block" />
                        <p className="md:ml-8 md:max-w-[68ch]">
                            {' '}
                            Explore a complete collection of tools, templates, and materials designed to support you in creating effective worksheets
                            and structured lesson plans with ease.
                        </p>
                        {/* <p className="md:ml-8 md:max-w-prose">
                            {' '}
                            A complete collection of tools, templates, and materials to help <br className="hidden md:block" />
                            educators create effective worksheets and structured lesson plans with ease.
                        </p> */}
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
                <LessonFilterSearch filters={filters} setFilters={setFilters} openItem={openItem} setOpenItem={setOpenItem} />

                {/* Slide-down Filter Panel */}

                <section className="relative -mt-10 w-full">
                    <Carousel
                        plugins={[autoplay.current]}
                        opts={{
                            align: 'start',
                            loop: true,
                        }}
                        className="w-full"
                    >
                        {isLoading ? (
                            Array.from({ length: 4 }).map((_, i) => <BookCardSkeleton key={i} />)
                        ) : filteredData.length > 0 ? (
                            <CarouselContent className="-ml-4 py-20">
                                {filteredData.map((sheet: any, index) => (
                                    <CarouselItem
                                        key={index}
                                        // Responsive logic: 1 slide (mobile), 1/2 slide (tablet), 1/4 slide (desktop)
                                        className="basis-full pl-4 sm:basis-1/2 lg:basis-1/4"
                                    >
                                        <div className="h-full py-2">
                                            <WorksheetCard data={sheet} isAuthenticated={isAuthenticated} />
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                        ) : (
                            <p className="col-span-full py-20 text-center text-gray-500">No resources found matching your criteria.</p>
                        )}

                        {/* Arrows: Desktop only (hidden on mobile and tablet per your settings) */}
                        {allItems?.length > 4 && (
                            <div className="hidden md:block">
                                <CarouselPrevious className="-left-12 size-16 border border-dashed border-black bg-white transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600" />
                                <CarouselNext className="-right-12 size-16 border border-dashed border-black bg-white transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600" />
                            </div>
                        )}
                    </Carousel>
                </section>
                <div className="absolute -bottom-[8.5%] z-1 mt-3 flex w-full flex-row items-center justify-center gap-6 sm:-bottom-[10.5%] md:-bottom-[12.5%]">
                    <Button2
                        variant="secondary"
                        linkType="Link"
                        href="/resource/lessons"
                        className="!bg-white px-6 pt-2.5 pb-2.5 text-lg sm:pt-[0.8rem] sm:pb-[0.8rem] sm:text-2xl md:pt-[0.3rem] md:pb-[0.6rem]"
                    >
                        View All
                    </Button2>
                    <Link
                        href="/create-lesson-plan"
                        className="flex cursor-pointer items-center gap-2 rounded-full border-2 border-transparent bg-[var(--wwf-primary)] px-4 py-3 font-wwf text-lg text-white transition-all duration-300 hover:border-[var(--wwf-primary)] hover:bg-white hover:text-black sm:px-8 sm:py-3.5 sm:text-2xl [&_span]:text-lg sm:[&_span]:text-2xl"
                    >
                        <span className="mb-1.5 text-2xl leading-[1]">Create New</span>
                        <Plus />
                    </Link>
                </div>
            </div>
        </div>
    );
}
