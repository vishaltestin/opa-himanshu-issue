import { Button } from '@/components/ui/button';
import { Globe, Heart, ListFilter } from 'lucide-react';
import { Fragment, useRef, useState } from 'react';

import Button2 from '@/components/Button';
import Footer from '@/components/Footer';
import { ResourceFilterSearch } from '@/components/search/ResourceFilterSearch';
import { AcheiveNuggetSkeleton } from '@/components/skeletons/NuggetSkeleton';
import { useContentByAlias, useResource } from '@/hooks/useContent';
import { useLikes } from '@/hooks/useLikes';
import { useResourceFilters } from '@/hooks/useResourecFilters';
import AppLayout from '@/layout/AppLayout';
import { VITE_APP_URL } from '@/lib/app-url';
import { getTextFromHtml } from '@/lib/getTextFromHtml';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import { Head, usePage } from '@inertiajs/react';
import { toast } from 'sonner';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';

type ListingPageProps = {
    type: string;
};

export default function BioDiversityKit() {
    const { user } = useAuthStore();
    const [openItem, setOpenItem] = useState<string | undefined>(undefined);

    const { type } = usePage<ListingPageProps>().props;

    const { data } = useContentByAlias(type);

    const content = data?.ContentData;

    const { data: listData, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, status } = useResource(content?.id as string);

    // const listDataContent = listData?.ContentData;
    const listDataContent = listData?.pages ? listData.pages.flatMap((page) => page.ContentData || []) : [];

    const { filters, setFilters, filteredData } = useResourceFilters(listDataContent);

    const sectionRef = useRef<HTMLDivElement>(null);

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault(); // 👈 prevent default anchor navigation
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    return (
        <>
            <Head title="Biodiversity Explorer | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />
            {/* <HeaderStudent /> */}
            {/* <BannerStyleOne
                title={content?.title}
                tag="Our Resources"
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
                bannerImage={content?.img1}
                buttonText="Explore"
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
                    <ResourceFilterSearch filters={filters} setFilters={setFilters} openItem={openItem} setOpenItem={setOpenItem} />
                    <div className="mx-auto w-full max-w-7xl space-y-8 pt-4 sm:px-4">
                        {isLoading ? (
                            Array.from({ length: 2 }).map((_, i) => <AcheiveNuggetSkeleton key={i} />)
                        ) : filteredData.length > 0 ? (
                            filteredData.map((list: any) => (
                                <Fragment key={list?.id}>
                                    <div className="w-full">
                                        <div className="group flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-10">
                                            <div className="relative overflow-hidden rounded-lg sm:h-65">
                                                <a
                                                    href={`${VITE_APP_URL}/${list?.file}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="h-full w-full"
                                                >
                                                    <img
                                                        referrerPolicy="no-referrer"
                                                        className="h-full w-full object-contain transition-all duration-300 group-hover:scale-105"
                                                        src={list.img}
                                                        alt=""
                                                    />
                                                    <div className="pointer-events-none absolute inset-0 bg-white/20 opacity-0 transition-all duration-300 group-hover:opacity-100" />
                                                    <p className="absolute right-3 bottom-3 z-2 inline-block rounded-full bg-[#fdf0ec] px-3 py-1 text-sm font-semibold text-[var(--wwf-secondry)] sm:hidden">
                                                        <Globe className="mr-1 inline size-4" /> {list.introtext}
                                                    </p>
                                                </a>
                                            </div>
                                            <div className="flex-1 space-y-3 sm:mt-8">
                                                <p className="hidden rounded-full bg-[var(--wwf-secondry)]/10 px-3 py-1 text-sm font-semibold text-[var(--wwf-secondry)] sm:inline-block">
                                                    <Globe className="mr-1 inline size-4" /> {list.introtext}
                                                </p>
                                                <a href={`${VITE_APP_URL}/${list?.file}`} target="_blank" rel="noopener noreferrer">
                                                    <h3 className="cursor-pointer text-lg font-semibold transition-all duration-300 hover:text-[var(--wwf-secondry)] sm:text-xl">
                                                        {list.title}
                                                    </h3>
                                                </a>
                                                <p className="text-gray-900 sm:max-w-[100ch]">{getTextFromHtml(list.article_description)}</p>
                                                <div className="flex w-full items-start justify-between">
                                                    <div className="flex flex-1 flex-col items-start gap-2">
                                                        {/* <p className='text-gray-900'>The skies darken and a cool breeze picks up. As the first raindrops hit the earth, suddenly, everything feels different. We reach for umbrellas, sip ...</p> */}

                                                        <LikeButton item={list} type={type} userId={user?.id} />
                                                    </div>
                                                    {/* <a href={list.link} className='text-[var(--wwf-secondry)] font-bold flex items-center gap-1 hover:text-[var(--wwf-primary)] duration-500 mt-2'>Learn More <ArrowRight className='size-4' /></a> */}
                                                    <Button2
                                                        variant="secondary"
                                                        href={`${VITE_APP_URL}/${list?.file}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-xl lg:px-5 lg:py-2"
                                                    >
                                                        Download
                                                    </Button2>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="h-[1px] w-full bg-gray-200" />
                                </Fragment>
                            ))
                        ) : (
                            <p className="col-span-full py-20 text-center text-gray-500">No resources found matching your criteria.</p>
                        )}
                    </div>
                    {hasNextPage && !isLoading && (
                        <div className="mt-14 flex justify-center sm:mt-20">
                            <Button onClick={() => fetchNextPage()} disabled={isFetchingNextPage} variant="orgOutline" size="lg2">
                                {isFetchingNextPage ? 'Loading...' : 'Load More'}
                            </Button>
                        </div>
                    )}
                </div>
            </section>
            <Footer />
        </>
    );
}

type LikeButtonProps = {
    item: any;
    type: string;
    userId?: number;
};

function LikeButton({ item, type, userId }: LikeButtonProps) {
    const { likedSet, getLikeCount, saveLike, makeLikeKey } = useLikes(userId);

    const likeKey = makeLikeKey(type, item.alias);
    const isLiked = likedSet.has(likeKey);

    const { data: likes = 0 } = getLikeCount(String(item.id));

    const handleLike = () => {
        if (!userId) {
            toast.error('Please login to like');
            return;
        }

        if (isLiked || saveLike.isPending) return; // 🚫 no dislike

        saveLike.mutate({
            user_id: String(userId),
            resource_id: String(item.id),
            second_alias: type,
            third_alias: item.alias,
        });
    };

    return (
        <Button variant="ghost" size="sm" className="cursor-pointer gap-2 text-black transition-colors" onClick={handleLike}>
            <Heart className={cn('h-4 w-4 transition-all', isLiked ? 'scale-110 fill-red-500 stroke-red-500' : 'stroke-gray-700')} />
            <span className="text-sm font-medium">{likes}</span>
        </Button>
    );
}

BioDiversityKit.layout = (page: React.ReactNode) => <AppLayout children={page} />;
