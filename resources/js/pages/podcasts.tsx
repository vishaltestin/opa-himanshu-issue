import Footer from '@/components/Footer';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { BookmarkButton } from '@/components/like-bookmark/BookmarkButton';
import { LikeButton } from '@/components/like-bookmark/LikeButton';
import { ResourceFilterSearch } from '@/components/search/ResourceFilterSearch';
import { PodcastSkeleton } from '@/components/skeletons/PodcastSkeleton';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { useBookmarks } from '@/hooks/useBookmark';
import { useContentByAlias, useResource } from '@/hooks/useContent';
import { useLikes } from '@/hooks/useLikes';
import { useSubMenu } from '@/hooks/useMenu';
import { useResourceFilters } from '@/hooks/useResourecFilters';
// import { useResponsiveSlickSettings } from '@/hooks/useResponsiveSlickSettings';
import AppLayout from '@/layout/AppLayout';
import { VITE_APP_URL } from '@/lib/app-url';
import { useAuthStore } from '@/store/authStore';
import { SaveForLaterButtonProps } from '@/types/bookmark';
import { Head, Link, usePage } from '@inertiajs/react';
import Autoplay from 'embla-carousel-autoplay';
import { ListFilter, Mic } from 'lucide-react';
import { useRef, useState } from 'react';
import { toast } from 'sonner';

type ListingPageProps = {
    type: string;
};

export default function Podcast() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const { user } = useAuthStore();

    const { type } = usePage<ListingPageProps>().props;

    const autoplay = useRef(Autoplay({ delay: 4000, stopOnInteraction: false }));

    const { data } = useContentByAlias(type);

    const content = data?.ContentData;

    const { data: podcastCategories } = useSubMenu(content?.id);

    const podcastCategoriesContent = podcastCategories?.data ?? [];

    // const { data: podcastlistData, isLoading } = useResource("75");
    const { data: podcastlistData, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, status } = useResource('75');

    // const podcastlistDataContent = podcastlistData?.ContentData;
    const podcastlistDataContent = podcastlistData?.pages ? podcastlistData.pages.flatMap((page) => page.ContentData || []) : [];

    const { filters, setFilters, filteredData } = useResourceFilters(podcastlistDataContent);

    const [openItem, setOpenItem] = useState<string | undefined>(undefined);

    const { bookmarkedSet, saveBookmark, makeBookmarkKey } = useBookmarks(user?.id);

    const MicIcon = (
        <svg
            width="512"
            height="512"
            x="0"
            y="0"
            viewBox="0 0 682.667 682.667"
            xmlSpace="preserve"
            className="h-full w-full object-contain group-hover:stroke-white"
        >
            <g>
                <defs>
                    <clipPath id="a" clipPathUnits="userSpaceOnUse">
                        <path d="M0 512h512V0H0Z" fill="#000000" opacity="1" data-original="#000000"></path>
                    </clipPath>
                </defs>
                <g clip-path="url(#a)" transform="matrix(1.33333 0 0 -1.33333 0 682.667)">
                    <path
                        d="M0 0h160"
                        style={{
                            strokeWidth: 40,
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                            strokeMiterlimit: 10,
                            strokeDasharray: 'none',
                            strokeOpacity: 1,
                        }}
                        transform="translate(176 20.036)"
                        fill="none"
                        stroke="#000000"
                        stroke-width="40"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        stroke-dasharray="none"
                        stroke-opacity=""
                        data-original="#000000"
                        opacity="1"
                        className=""
                    ></path>
                    <path
                        d="M0 0v-72"
                        style={{
                            strokeWidth: 40,
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                            strokeMiterlimit: 10,
                            strokeDasharray: 'none',
                            strokeOpacity: 1,
                        }}
                        transform="translate(256 92.036)"
                        fill="none"
                        stroke="#000000"
                        stroke-width="40"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        stroke-dasharray="none"
                        stroke-opacity=""
                        data-original="#000000"
                        opacity="1"
                        className=""
                    ></path>
                    <path
                        d="M0 0c0-88.223-71.777-160-160-160S-320-88.223-320 0"
                        style={{
                            strokeWidth: 40,
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                            strokeMiterlimit: 10,
                            strokeDasharray: 'none',
                            strokeOpacity: 1,
                        }}
                        transform="translate(416 252.036)"
                        fill="none"
                        stroke="#000000"
                        stroke-width="40"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        stroke-dasharray="none"
                        stroke-opacity=""
                        data-original="#000000"
                        opacity="1"
                        className=""
                    ></path>
                    <path
                        d="M0 0c-44.183 0-80 35.817-80 80v160c0 44.183 35.817 80 80 80s80-35.817 80-80V80C80 35.817 44.183 0 0 0Z"
                        style={{
                            strokeWidth: 40,
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                            strokeMiterlimit: 10,
                            strokeDasharray: 'none',
                            strokeOpacity: 1,
                        }}
                        transform="translate(256 172.036)"
                        fill="none"
                        stroke="#000000"
                        stroke-width="40"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        stroke-dasharray="none"
                        stroke-opacity=""
                        data-original="#000000"
                        opacity="1"
                        className=""
                    ></path>
                    <path
                        d="M0 0v40"
                        style={{
                            strokeWidth: 40,
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                            strokeMiterlimit: 10,
                            strokeDasharray: 'none',
                            strokeOpacity: 1,
                        }}
                        transform="translate(96 332.036)"
                        fill="none"
                        stroke="#000000"
                        stroke-width="40"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        stroke-dasharray="none"
                        stroke-opacity=""
                        data-original="#000000"
                        opacity="1"
                        className=""
                    ></path>
                    <path
                        d="M0 0v120"
                        style={{
                            strokeWidth: 40,
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                            strokeMiterlimit: 10,
                            strokeDasharray: 'none',
                            strokeOpacity: 1,
                        }}
                        transform="translate(20 292.036)"
                        fill="none"
                        stroke="#000000"
                        stroke-width="40"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        stroke-dasharray="none"
                        stroke-opacity=""
                        data-original="#000000"
                        opacity="1"
                        className=""
                    ></path>
                    <path
                        d="M0 0v40"
                        style={{
                            strokeWidth: 40,
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                            strokeMiterlimit: 10,
                            strokeDasharray: 'none',
                            strokeOpacity: 1,
                        }}
                        transform="translate(416 332.036)"
                        fill="none"
                        stroke="#000000"
                        stroke-width="40"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        stroke-dasharray="none"
                        stroke-opacity=""
                        data-original="#000000"
                        opacity="1"
                        className=""
                    ></path>
                    <path
                        d="M0 0v120"
                        style={{
                            strokeWidth: 40,
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                            strokeMiterlimit: 10,
                            strokeDasharray: 'none',
                            strokeOpacity: 1,
                        }}
                        transform="translate(492 292.036)"
                        fill="none"
                        stroke="#000000"
                        stroke-width="40"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        stroke-dasharray="none"
                        stroke-opacity=""
                        data-original="#000000"
                        opacity="1"
                        className=""
                    ></path>
                </g>
            </g>
        </svg>
    );

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault(); // 👈 prevent default anchor navigation
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    // const settings = useResponsiveSlickSettings(
    //     {
    //         dots: false,
    //         infinite: true,
    //         speed: 500,
    //         slidesToShow: 1,
    //         slidesToScroll: 1,
    //         autoplay: true,
    //         autoplaySpeed: 4000,
    //         arrows: true,
    //     },
    //     {
    //         desktop: { slidesToShow: 1, centerPadding: '0px' },
    //         tablet: { slidesToShow: 1, centerPadding: '0px' },
    //         mobile: {
    //             slidesToShow: 1,
    //             centerPadding: '0px',
    //             arrows: true,
    //             dots: false,
    //         },
    //     },
    // );
    return (
        <>
            <Head title="Podcast | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />
            {/* <div className="relative w-full overflow-hidden border-b bg-[#F7F8FA] pt-14 pb-8">
                <div className="absolute top-0 left-0 h-full w-max">
                    <img className="h-full" src="/images/course-banner-bg-2.png" alt="" />
                </div>
                <div className="mx-auto max-w-7xl px-4">
                    <div className="flex flex-wrap items-center">
                        <div className="flex w-full flex-col items-center text-center md:w-6/12 md:items-start md:px-3 md:text-start">
                            <p className="mb-2 inline-flex items-center rounded-sm bg-[var(--wwf-secondry)] px-2 py-0.5 text-sm font-semibold tracking-[3px] text-white sm:text-[15px]">
                                Resource <CircleArrowUp strokeWidth={2} className="ms-1 size-4.5 rotate-45" />
                            </p>
                            <h1 className="mb-4 font-wwf text-3xl md:text-5xl">{highlightText(content?.sub_title, content?.title)}</h1>

                            <p className="mb-4 sm:text-lg md:mb-8 md:pr-12 md:text-xl">{content?.introtext}</p>
                            <Button2 onClick={handleScroll} variant="secondary" className="md:px-6 md:pt-[0.6rem] md:pb-[0.6rem]">
                                Browse Podcasts
                            </Button2>
                        </div>
                        <div className="md::w-5/12 mt-8 hidden px-3 py-2 md:mt-0 md:block">
                            <div className="z-[1] flex w-full items-center justify-center lg:relative lg:justify-end">
                                <img className="h-60 lg:h-84" src="/images/p-bg.png" alt="" />
                            </div>
                            <img
                                src="/images/globe.gif"
                                alt=""
                                className="pointer-events-none absolute top-1/2 -right-40 -translate-y-1/2 scale-75 text-transparent opacity-15 mix-blend-plus-lighter lg:-top-10 lg:right-24 lg:w-[40%] lg:-translate-y-0"
                            />
                            <img
                                src="/images/p-bg-4.png"
                                alt=""
                                className="zoom-in-out pointer-events-none absolute top-[60%] right-[3%] z-[2] w-10 duration-1000 lg:top-[42%]"
                            />
                            <img
                                src="/images/p-bg-5.png"
                                alt=""
                                className="pointer-events-none absolute top-[40%] right-auto left-6 z-[2] w-12 animate-bounce duration-1000 lg:top-[15%] lg:right-[22%] lg:left-auto"
                            />
                            <div className="absolute right-[13rem] bottom-[15%] z-[2]">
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
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div> */}
            <BannerStyleTwo
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Browse Podcasts"
            />
            <section className="mt:mt-16 relative mx-auto mt-8 max-w-7xl scroll-mt-28 px-4 py-8 lg:px-3" ref={sectionRef} id="target">
                <div
                    className="absolute -top-20 -left-36 -z-[1] w-[26rem] max-w-full overflow-hidden rounded-full opacity-20 mix-blend-multiply"
                    style={{ background: 'radial-gradient(50% 50%,#fff0 0,#fff 100%)' }}
                >
                    <img className="h-auto max-w-full text-transparent opacity-100 mix-blend-lighten" src="/images/dot-shape.gif" alt="" />
                </div>
                <h2 className="mb-8 font-wwf text-3xl md:text-4xl lg:text-5xl xl:text-center">Latest Finds</h2>
                <div className="custom-border-slate-200 mx-auto max-w-5xl rounded-2xl bg-white p-4 sm:p-6">
                    {/* <Slider {...settings} className="podcasts-slider">
                        {podcastlistDataContent?.slice(0, 2).map((item: any) => (
                            <div key={item.id}>
                                <div className="relative flex flex-col gap-6 sm:flex-row">
                                    <div className="custom-border-slate-200 w-full shrink-0 overflow-hidden rounded-xl sm:max-w-56">
                                        <img className="aspect-square w-full object-fill" referrerPolicy="no-referrer" src={item.img} alt="" />
                                    </div>
                                    <div className="flex w-full flex-1 flex-col items-start justify-center gap-2">
                                        <span className="hidden rounded-sm border border-[var(--wwf-secondry)] px-3 py-1 text-sm font-medium text-[var(--wwf-secondry)] sm:block">
                                            {item.sub_title}
                                        </span>
                                        <h3 className="text-lg font-semibold sm:text-xl md:text-2xl">{item.title}</h3>
                                        <p className="line-clamp-2 text-sm sm:text-base md:line-clamp-3">{item.introtext}</p>

                                        <div className="mt-2 flex w-full flex-col items-center justify-between gap-6 sm:flex-row">
                                            <div className="space-y-1">
                                                <div className="flex gap-2">
                                                    <Mic className="mt-1 size-5 shrink-0 text-[var(--wwf-secondry)]" />
                                                    <span className="text-md text-gray-800">WWF-India Education Head and Publisher</span>
                                                </div>
                                            </div>
                                            <Link
                                                href={`/resource/podcasts/${item.alias}`}
                                                className="group flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-[var(--wwf-primary)] px-2 py-1 pr-4 text-lg font-medium text-black transition-all duration-300 hover:bg-[var(--wwf-primary)] hover:text-white"
                                            >
                                                <span className="flex h-10 w-10 items-center justify-center rounded-full p-2">{MicIcon}</span>
                                                <div className="waveform">Play Now</div>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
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
                        <CarouselContent className="ml-0 w-full">
                            {podcastlistDataContent?.slice(0, 2).map((item: any) => (
                                <CarouselItem key={item.id} className="basis-full pl-0">
                                    <div className="relative flex flex-col gap-6 px-1 sm:flex-row">
                                        {/* Image Section */}
                                        <div className="custom-border-slate-200 w-full shrink-0 overflow-hidden rounded-xl sm:max-w-56">
                                            <img
                                                className="aspect-square w-full object-fill"
                                                referrerPolicy="no-referrer"
                                                src={item.img}
                                                alt={item.title}
                                            />
                                        </div>

                                        {/* Content Section */}
                                        <div className="flex w-full flex-1 flex-col items-start justify-center gap-2">
                                            <span className="hidden rounded-sm border border-[var(--wwf-secondry)] px-3 py-1 text-sm font-medium text-[var(--wwf-secondry)] sm:block">
                                                {item.sub_title}
                                            </span>
                                            <h3 className="text-lg font-semibold sm:text-xl md:text-2xl">{item.title}</h3>
                                            <p className="line-clamp-2 text-sm sm:text-base md:line-clamp-3">{item.introtext}</p>

                                            <div className="mt-2 flex w-full flex-col items-center justify-between gap-6 sm:flex-row">
                                                <div className="space-y-1">
                                                    <div className="flex gap-2">
                                                        <Mic className="mt-1 size-5 shrink-0 text-[var(--wwf-secondry)]" />
                                                        <span className="text-md text-gray-800">WWF-India Education Head and Publisher</span>
                                                    </div>
                                                </div>

                                                <Link
                                                    href={`/resource/podcasts/${item.alias}`}
                                                    className="group flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-[var(--wwf-primary)] px-2 py-1 pr-4 text-lg font-medium text-black transition-all duration-300 hover:bg-[var(--wwf-primary)] hover:text-white"
                                                >
                                                    <span className="flex h-10 w-10 items-center justify-center rounded-full p-2">
                                                        {/* Assuming MicIcon is a pre-defined component/SVG */}
                                                        {MicIcon}
                                                    </span>
                                                    <div className="waveform">Play Now</div>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>

                        {/* Navigation Arrows - Visible on all breakpoints per your settings */}
                        <div className="">
                            <CarouselPrevious className="-top-16 right-12 left-auto size-10 rounded-lg border border-dashed border-black transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600 sm:top-1/2 sm:-left-14 sm:size-12 sm:-translate-y-1/2" />
                            <CarouselNext className="-top-16 right-0 size-10 rounded-lg border border-dashed border-black transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600 sm:top-1/2 sm:-right-14 sm:size-12 sm:-translate-y-1/2" />
                        </div>
                    </Carousel>
                </div>
            </section>

            <section className="relative mx-auto max-w-7xl overflow-hidden px-4 pt-10 pb-16 lg:pt-16 lg:pb-28">
                <div
                    className="absolute top-1/2 -right-36 -z-[1] w-[26rem] max-w-full -translate-y-1/2 overflow-hidden rounded-full opacity-20 mix-blend-multiply"
                    style={{ background: 'radial-gradient(50% 50%,#fff0 0,#fff 100%)' }}
                >
                    <img className="h-auto max-w-full text-transparent opacity-100 mix-blend-lighten" src="/images/dot-shape.gif" alt="" />
                </div>
                <h2 className="mb-8 text-center font-wwf text-3xl md:text-4xl lg:text-5xl">Find Podcast by Categories</h2>
                <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
                    {podcastCategoriesContent?.map((category: any) => (
                        <div
                            key={category.id}
                            className="podcast-cat-border group relative cursor-pointer overflow-hidden bg-white md:h-42 md:rounded-2xl md:p-4"
                        >
                            <Link href={`/resource/podcast/${category.alias}`} className="block aspect-square md:hidden">
                                <img
                                    src={category?.imgdata ? `${VITE_APP_URL}/${category?.imgdata}` : '/images/podcast-cat.jpeg'}
                                    alt=""
                                    className="h-full w-full rounded-lg object-contain"
                                />
                            </Link>
                            <div className="relative flex h-full flex-col items-start justify-between">
                                <h4 className="mt-3 text-base leading-tight font-semibold transition-all duration-300 group-hover:text-[var(--wwf-primary)] sm:text-xl md:mt-0 md:max-w-1/2">
                                    {category.title}
                                </h4>
                                <Button
                                    variant="orgOutline"
                                    size="lg"
                                    className="hidden translate-y-10 pb-1 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:block"
                                >
                                    <Link href={`/resource/podcast/${category.alias}`}>Explore</Link>
                                </Button>
                            </div>
                            <img
                                className="absolute -right-5 -bottom-3 hidden h-auto max-w-30 rotate-[20deg] rounded-lg transition-all duration-300 group-hover:right-2 group-hover:bottom-2 group-hover:rotate-0 md:block"
                                src={category?.imgdata ? `${VITE_APP_URL}/${category?.imgdata}` : '/images/podcast-cat.jpeg'}
                                alt=""
                            />
                        </div>
                    ))}
                </div>
            </section>
            <section className="relative mx-auto max-w-7xl px-4 pb-28">
                <div className="flex w-full flex-col items-center justify-between gap-8 text-center md:flex-row md:gap-0 md:text-start">
                    <div className="flex shrink-0 flex-col items-center gap-4 md:flex-row md:gap-0">
                        <h2 className="font-wwf text-3xl md:text-4xl lg:text-5xl">Most Viewed Episodes</h2>
                        <img src="images/arrow.png" alt="" className="hidden h-16 rotate-[-9deg] md:block" />
                        <p className="md:ml-8 md:max-w-prose">
                            Listen to learn all about the environment issues the Earth is facing <br className="hidden md:block" />
                            and be inspired to raise your own voice for the planet!
                        </p>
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
                <ResourceFilterSearch filters={filters} setFilters={setFilters} openItem={openItem} setOpenItem={setOpenItem} />
                <div className="relative -mx-4 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
                    <div
                        className="absolute top-1/2 -left-36 -z-[1] w-[26rem] max-w-full -translate-y-1/2 overflow-hidden rounded-full opacity-20 mix-blend-multiply"
                        style={{ background: 'radial-gradient(50% 50%,#fff0 0,#fff 100%)' }}
                    >
                        <img className="h-auto max-w-full text-transparent opacity-100 mix-blend-lighten" src="/images/dot-shape.gif" alt="" />
                    </div>
                    {isLoading ? (
                        Array.from({ length: 8 }).map((_, i) => <PodcastSkeleton key={i} />)
                    ) : filteredData.length > 0 ? (
                        filteredData.map((item: any) => (
                            <PodcastCard
                                key={item.id}
                                id={String(item.id)}
                                title={item.title}
                                img={item.img}
                                alias={item.alias}
                                sub_title={item.sub_title}
                                type={type}
                                tags={item.tags}
                                userId={user?.id}
                                bookmarkedSet={bookmarkedSet}
                            />
                        ))
                    ) : (
                        <p className="col-span-full py-20 text-center text-gray-500">No resources found matching your criteria.</p>
                    )}
                </div>
                {/* <div className="flex justify-center mt-20">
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

interface PodcastCardProps {
    id: string;
    title: string;
    img: string;
    alias: string;
    type: string;
    className?: string;
    sub_title: string;
    tags?: string;
    userId?: number;
    bookmarkedSet: Set<string>;
}

export function PodcastCard({ id, title, img, alias, type, tags, className, sub_title, userId, bookmarkedSet }: PodcastCardProps) {
    const { saveBookmark, makeBookmarkKey } = useBookmarks(userId);

    const { likedSet, getLikeCount, saveLike, makeLikeKey } = useLikes(userId);

    const likeKey = makeLikeKey(type, alias);
    const isLiked = likedSet.has(likeKey);

    const { data: likes = 0 } = getLikeCount(id);

    const bookmarkKey = makeBookmarkKey(type, alias);

    const isBookmarked = bookmarkedSet.has(bookmarkKey);

    const handleBookmarkClick = ({ resourceId, thirdAlias }: SaveForLaterButtonProps) => {
        if (!userId) {
            toast.error('Please login to save resources');
            return;
        }

        saveBookmark.mutate({
            user_id: String(userId),
            resource_id: resourceId,
            second_alias: type,
            third_alias: thirdAlias,
        });
    };

    const handleLike = () => {
        if (!userId) {
            toast.error('Please login to like');
            return;
        }

        if (isLiked) return;

        saveLike.mutate({
            user_id: String(userId),
            resource_id: id,
            second_alias: type,
            third_alias: alias,
        });
    };

    return (
        <div className="group relative flex flex-col items-start gap-2 rounded-2xl p-4 transition-all duration-300 hover:bg-[#F7F8FA]">
            <div className="custom-border-slate-200 relative w-full overflow-hidden rounded-2xl bg-white">
                <Link href={`/resource/podcasts/${alias}`} className="h-full w-full">
                    <img
                        referrerPolicy="no-referrer"
                        className="aspect-square w-full rounded-2xl object-fill transition-all duration-300 group-hover:scale-105"
                        src={img}
                        alt=""
                    />
                </Link>
                <div className="pointer-events-none absolute inset-0 z-5 bg-white/20 opacity-0 transition-all duration-500 group-hover:opacity-100" />
                <Link
                    href={`/resource/podcasts/${alias}`}
                    className="absolute right-4 bottom-4 z-20 flex h-14 w-14 translate-y-8 items-center justify-center rounded-full bg-[var(--wwf-secondry)] p-3.5 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-[var(--wwf-primary)]"
                >
                    <svg
                        width="512"
                        height="512"
                        x="0"
                        y="0"
                        viewBox="0 0 682.667 682.667"
                        xmlSpace="preserve"
                        className="h-full w-full object-contain"
                    >
                        <g>
                            <defs>
                                <clipPath id="a" clipPathUnits="userSpaceOnUse">
                                    <path d="M0 512h512V0H0Z" fill="#ffffff" opacity="1" data-original="#ffffff"></path>
                                </clipPath>
                            </defs>
                            <g clip-path="url(#a)" transform="matrix(1.33333 0 0 -1.33333 0 682.667)">
                                <path
                                    d="M0 0h160"
                                    style={{
                                        strokeWidth: 40,
                                        strokeLinecap: 'round',
                                        strokeLinejoin: 'round',
                                        strokeMiterlimit: 10,
                                        strokeDasharray: 'none',
                                        strokeOpacity: 1,
                                    }}
                                    transform="translate(176 20.036)"
                                    fill="none"
                                    stroke="#ffffff"
                                    stroke-width="40"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-miterlimit="10"
                                    stroke-dasharray="none"
                                    stroke-opacity=""
                                    data-original="#ffffff"
                                    opacity="1"
                                    className=""
                                ></path>
                                <path
                                    d="M0 0v-72"
                                    style={{
                                        strokeWidth: 40,
                                        strokeLinecap: 'round',
                                        strokeLinejoin: 'round',
                                        strokeMiterlimit: 10,
                                        strokeDasharray: 'none',
                                        strokeOpacity: 1,
                                    }}
                                    transform="translate(256 92.036)"
                                    fill="none"
                                    stroke="#ffffff"
                                    stroke-width="40"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-miterlimit="10"
                                    stroke-dasharray="none"
                                    stroke-opacity=""
                                    data-original="#ffffff"
                                    opacity="1"
                                    className=""
                                ></path>
                                <path
                                    d="M0 0c0-88.223-71.777-160-160-160S-320-88.223-320 0"
                                    style={{
                                        strokeWidth: 40,
                                        strokeLinecap: 'round',
                                        strokeLinejoin: 'round',
                                        strokeMiterlimit: 10,
                                        strokeDasharray: 'none',
                                        strokeOpacity: 1,
                                    }}
                                    transform="translate(416 252.036)"
                                    fill="none"
                                    stroke="#ffffff"
                                    stroke-width="40"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-miterlimit="10"
                                    stroke-dasharray="none"
                                    stroke-opacity=""
                                    data-original="#ffffff"
                                    opacity="1"
                                    className=""
                                ></path>
                                <path
                                    d="M0 0c-44.183 0-80 35.817-80 80v160c0 44.183 35.817 80 80 80s80-35.817 80-80V80C80 35.817 44.183 0 0 0Z"
                                    style={{
                                        strokeWidth: 40,
                                        strokeLinecap: 'round',
                                        strokeLinejoin: 'round',
                                        strokeMiterlimit: 10,
                                        strokeDasharray: 'none',
                                        strokeOpacity: 1,
                                    }}
                                    transform="translate(256 172.036)"
                                    fill="none"
                                    stroke="#ffffff"
                                    stroke-width="40"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-miterlimit="10"
                                    stroke-dasharray="none"
                                    stroke-opacity=""
                                    data-original="#ffffff"
                                    opacity="1"
                                    className=""
                                ></path>
                                <path
                                    d="M0 0v40"
                                    style={{
                                        strokeWidth: 40,
                                        strokeLinecap: 'round',
                                        strokeLinejoin: 'round',
                                        strokeMiterlimit: 10,
                                        strokeDasharray: 'none',
                                        strokeOpacity: 1,
                                    }}
                                    transform="translate(96 332.036)"
                                    fill="none"
                                    stroke="#ffffff"
                                    stroke-width="40"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-miterlimit="10"
                                    stroke-dasharray="none"
                                    stroke-opacity=""
                                    data-original="#ffffff"
                                    opacity="1"
                                    className=""
                                ></path>
                                <path
                                    d="M0 0v120"
                                    style={{
                                        strokeWidth: 40,
                                        strokeLinecap: 'round',
                                        strokeLinejoin: 'round',
                                        strokeMiterlimit: 10,
                                        strokeDasharray: 'none',
                                        strokeOpacity: 1,
                                    }}
                                    transform="translate(20 292.036)"
                                    fill="none"
                                    stroke="#ffffff"
                                    stroke-width="40"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-miterlimit="10"
                                    stroke-dasharray="none"
                                    stroke-opacity=""
                                    data-original="#ffffff"
                                    opacity="1"
                                    className=""
                                ></path>
                                <path
                                    d="M0 0v40"
                                    style={{
                                        strokeWidth: 40,
                                        strokeLinecap: 'round',
                                        strokeLinejoin: 'round',
                                        strokeMiterlimit: 10,
                                        strokeDasharray: 'none',
                                        strokeOpacity: 1,
                                    }}
                                    transform="translate(416 332.036)"
                                    fill="none"
                                    stroke="#ffffff"
                                    stroke-width="40"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-miterlimit="10"
                                    stroke-dasharray="none"
                                    stroke-opacity=""
                                    data-original="#ffffff"
                                    opacity="1"
                                    className=""
                                ></path>
                                <path
                                    d="M0 0v120"
                                    style={{
                                        strokeWidth: 40,
                                        strokeLinecap: 'round',
                                        strokeLinejoin: 'round',
                                        strokeMiterlimit: 10,
                                        strokeDasharray: 'none',
                                        strokeOpacity: 1,
                                    }}
                                    transform="translate(492 292.036)"
                                    fill="none"
                                    stroke="#ffffff"
                                    stroke-width="40"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-miterlimit="10"
                                    stroke-dasharray="none"
                                    stroke-opacity=""
                                    data-original="#ffffff"
                                    opacity="1"
                                    className=""
                                ></path>
                            </g>
                        </g>
                    </svg>
                </Link>
                <BookmarkButton
                    isBookmarked={isBookmarked}
                    onBookmark={() => handleBookmarkClick({ resourceId: id, thirdAlias: alias })}
                    className="absolute top-2 right-2 z-10 shadow-md"
                />
            </div>
            <div className="w-full">
                <div className="flex w-full items-start justify-between">
                    <span className="text-md font-semibold text-gray-800">{sub_title}</span>
                    <LikeButton
                        isLiked={isLiked}
                        likes={likes}
                        onLike={handleLike}
                        className={isLiked || saveLike.isPending ? 'pointer-events-none' : ''}
                    />
                </div>
                <Link href={`/resource/podcasts/${alias}`}>
                    <h4 className="mt-2 text-xl font-semibold hover:text-[var(--wwf-secondry)]">{title}</h4>
                </Link>
            </div>
        </div>
    );
}

Podcast.layout = (page: React.ReactNode) => <AppLayout children={page} />;
