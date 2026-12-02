import Button2 from '@/components/Button';
import { Bookmark, Calendar, CalendarDays, Heart, ListFilter } from 'lucide-react';
import React, { Fragment, useMemo, useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Head, Link, usePage } from '@inertiajs/react';

import Footer from '@/components/Footer';
import { ResourceFilterSearch } from '@/components/search/ResourceFilterSearch';
import { AcheiveNuggetSkeleton, LatestNuggetSkeleton } from '@/components/skeletons/NuggetSkeleton';
import { Badge } from '@/components/ui/badge';
import { makeBookmarkKey, useBookmarks } from '@/hooks/useBookmark';
import { useContentByAlias, useResource } from '@/hooks/useContent';
import { useLikes } from '@/hooks/useLikes';
import { useResourceFilters } from '@/hooks/useResourecFilters';
import AppLayout from '@/layout/AppLayout';
import { getTextFromHtml } from '@/lib/getTextFromHtml';
import { useAuthStore } from '@/store/authStore';
import { toast } from 'sonner';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';

type ListingPageProps = {
    type: string;
};

type SaveForLaterButtonProps = {
    resourceId: string;
    thirdAlias: string;
};

export default function NatureNuggets() {
    const [openItem, setOpenItem] = useState<string | undefined>(undefined);
    const { user } = useAuthStore();
    const sectionRef = useRef<HTMLDivElement>(null);

    const { type } = usePage<ListingPageProps>().props;

    const { data } = useContentByAlias(type);

    const content = data?.ContentData;

    const { data: listData, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, status } = useResource(content?.id as string);

    // const listDataContent = listData?.ContentData;
    const listDataContent = listData?.pages ? listData.pages.flatMap((page) => page.ContentData || []) : [];

    const { bookmarkedSet, saveBookmark } = useBookmarks(user?.id);

    const sortedNuggets = useMemo(() => {
        if (!listDataContent) return [];

        return [...listDataContent].sort((a, b) => new Date(b.dates).getTime() - new Date(a.dates).getTime());
    }, [listDataContent]);

    const latestThree = sortedNuggets.slice(0, 3);
    // const otherNuggets = sortedNuggets.slice(3);
    const otherNuggets = sortedNuggets;

    const { filters, setFilters, filteredData } = useResourceFilters(otherNuggets);

    const handleBookmarkClick = ({ resourceId, thirdAlias }: SaveForLaterButtonProps) => {
        if (!user?.id) {
            toast.error('Please login to save resources');
            return;
        }

        saveBookmark.mutate({
            user_id: String(user?.id),
            resource_id: resourceId,
            second_alias: type,
            third_alias: thirdAlias,
        });
    };

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault(); // 👈 prevent default anchor navigation
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric',
        });
    };

    return (
        <>
            <Head title="Nature Nuggets | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />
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

            <section className="scroll-mt-28 pt-10 pb-16 lg:pt-16 lg:pb-28" ref={sectionRef} id="target">
                <div className="mx-auto max-w-7xl px-4 lg:px-3">
                    <h2 className="mb-8 font-wwf text-3xl md:text-4xl lg:text-5xl">Latest Nuggets</h2>
                    {isLoading ? (
                        <LatestNuggetSkeleton />
                    ) : (
                        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 md:h-[450px] md:grid-cols-3">
                            {/* --- LARGE FEATURE CARD --- */}
                            {latestThree[0] && (
                                <div className="group relative col-span-1 flex min-h-[220px] flex-col items-start justify-end overflow-hidden rounded-xl px-5 py-5 shadow-xl sm:col-span-2 sm:min-h-[450px] sm:px-6 sm:py-8 md:col-span-2 md:px-10">
                                    <div className="absolute top-4 right-4 z-20 flex items-center gap-2 rounded-lg bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-sm">
                                        <Calendar size={14} className="text-[var(--wwf-secondry)]" />
                                        {formatDate(latestThree[0].dates)}
                                    </div>

                                    {/* Image with object-cover to prevent distortion */}
                                    <img
                                        className="absolute top-0 left-0 h-full w-full transition-transform duration-700 group-hover:scale-105"
                                        referrerPolicy="no-referrer"
                                        src={latestThree[0].img}
                                        alt="Monsoon Rain"
                                    />

                                    {/* Gradient Overlay */}
                                    <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                                    {/* Content Wrapper */}
                                    <div className="relative z-10 transform transition-all duration-500 group-hover:translate-y-0 md:translate-y-32">
                                        <span className="mb-4 inline-block rounded-sm bg-white/40 px-3 py-1 font-semibold text-white shadow-md backdrop-blur-sm">
                                            Latest
                                        </span>

                                        <h3 className="mb-3 text-base leading-tight font-medium text-white sm:text-2xl md:text-3xl">
                                            {latestThree[0].title}
                                        </h3>

                                        <p className="mb-6 line-clamp-2 hidden pr-0 text-base text-gray-200 transition-all duration-500 group-hover:opacity-100 sm:block md:pr-12 md:text-lg md:opacity-0">
                                            {latestThree[0].introtext}
                                        </p>
                                    </div>

                                    {/* Button - Static on mobile, fades in on Desktop hover */}
                                    <div className="relative z-10 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:translate-y-32 md:opacity-0">
                                        <Button2
                                            linkType="Link"
                                            href={`/resource/${type}/${latestThree[0].alias}`}
                                            variant="secondary-white"
                                            className="text-xl lg:px-5 lg:py-2"
                                        >
                                            Learn More
                                        </Button2>
                                    </div>
                                </div>
                            )}

                            {/* --- SIDE COLUMN --- */}
                            <div className="grid grid-cols-1 gap-6 sm:col-span-2 sm:grid-cols-2 sm:grid-rows-1 md:col-auto md:grid-cols-1 md:grid-rows-2">
                                {/* Small Card 1 */}
                                {latestThree?.slice(1).map((item) => (
                                    <div className="group relative flex min-h-[220px] flex-col items-start justify-end overflow-hidden rounded-xl px-5 py-5 shadow-lg sm:min-h-[250px] md:min-h-0">
                                        <div className="absolute top-4 right-4 z-20 flex items-center gap-2 rounded-lg bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-sm">
                                            <Calendar size={14} className="text-[var(--wwf-secondry)]" />
                                            {formatDate(item.dates)}
                                        </div>
                                        <img
                                            className="absolute top-0 left-0 h-full w-full transition-transform duration-700 group-hover:scale-105"
                                            src={item?.img}
                                            referrerPolicy="no-referrer"
                                            alt="Nature"
                                        />
                                        <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-t from-[rgba(0,0,0,0.5)] to-[rgba(0,0,0,0)]"></div>

                                        <div className="relative z-10 flex w-full flex-col items-start gap-2">
                                            <h3 className="mb-2 text-base leading-snug font-medium text-white transition-all duration-500 sm:text-lg md:translate-y-16 md:group-hover:translate-y-0">
                                                {item?.title}
                                            </h3>

                                            <div className="transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:translate-y-16 md:opacity-0">
                                                <Button2
                                                    linkType="Link"
                                                    href={`/resource/${type}/${item.alias}`}
                                                    variant="secondary-white"
                                                    className="text-xl lg:px-5 lg:py-2"
                                                >
                                                    Learn More
                                                </Button2>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>
            <div className="pb-16 lg:pb-28">
                <div className="mx-auto max-w-7xl px-4 lg:px-3">
                    <div className="flex w-full flex-col items-center justify-between gap-8 text-center md:flex-row md:gap-0 md:text-start">
                        <div className="flex flex-col gap-4 md:shrink-0 md:flex-row md:items-center md:gap-0">
                            <h2 className="font-wwf text-3xl md:text-4xl lg:text-5xl">Other Nuggets</h2>
                            <img src="/images/arrow.png" alt="" className="hidden h-16 rotate-[-9deg] md:block" />
                            <p className="md:ml-8 md:max-w-prose">{getTextFromHtml(content?.article_description)}</p>
                        </div>

                        {/* <div className='flex items-center shrink-0 gap-3 p-1 custom-border-primary border rounded-full border-[var(--wwf-primary)] group cursor-pointer select-none' onClick={() => setOpenItem(openItem === "item-1" ? undefined : "item-1")}>
                            <Button variant="grn" className='pb-0 rounded-full py-4 px-4 h-12 w-12 group-hover:bg-[var(--wwf-primary)]/80'>
                                <ListFilter />
                            </Button>
                            <span className='font-medium text-gray-800 pr-3 hidden md:inline'>Refine by Filter</span>
                        </div> */}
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
                    {isLoading ? (
                        Array.from({ length: 2 }).map((_, i) => <AcheiveNuggetSkeleton key={i} />)
                    ) : filteredData.length > 0 ? (
                        <div className="grid grid-cols-1 gap-0 space-y-8 pt-4 sm:grid-cols-2 sm:gap-x-8 md:grid-cols-1 md:gap-0">
                            {filteredData?.map((list, index) => {
                                const bookmarkKey = makeBookmarkKey(type, list.alias);
                                const isBookmarked = bookmarkedSet.has(bookmarkKey);
                                return (
                                    <Fragment key={index}>
                                        <div className="w-full">
                                            <div className="group flex flex-col gap-4 md:flex-row md:gap-10">
                                                <div className="relative aspect-video overflow-hidden rounded-lg md:h-50">
                                                    <Link href={`/resource/${type}/${list.alias}`} className="h-full w-full">
                                                        <img
                                                            referrerPolicy="no-referrer"
                                                            className="h-full w-full object-fill transition-all duration-300 group-hover:scale-105"
                                                            src={list.img}
                                                            alt=""
                                                        />
                                                    </Link>
                                                    <div className="pointer-events-none absolute inset-0 bg-white/20 opacity-0 transition-all duration-300 group-hover:opacity-100" />
                                                    <button
                                                        onClick={() => handleBookmarkClick({ resourceId: list.id, thirdAlias: list.alias })}
                                                        disabled={isBookmarked || saveBookmark.isPending}
                                                        className={cn(
                                                            'custom-border-slate-200 absolute top-2 right-2 z-1 flex size-8 cursor-pointer items-center justify-center rounded-md bg-white shadow-md transition-all duration-300 hover:bg-[var(--wwf-secondry)] hover:text-white',
                                                            isBookmarked && 'bg-[var(--wwf-secondry)] text-white',
                                                        )}
                                                    >
                                                        <Bookmark
                                                            className={cn('size-4 transition-all', isBookmarked && 'fill-current text-white')}
                                                        />
                                                    </button>
                                                </div>
                                                <div className="flex-1 space-y-3">
                                                    <div className="flex w-full items-center justify-between">
                                                        <p className="text-sm font-semibold text-[var(--wwf-secondry)]">
                                                            <CalendarDays className="mr-1 inline size-4" /> {formatDate(list.dates)}
                                                        </p>
                                                        <div className="block md:hidden">
                                                            <LikeButton item={list} type={type} userId={user?.id} />
                                                        </div>
                                                    </div>
                                                    <Link href={`/resource/${type}/${list.alias}`}>
                                                        <h3 className="cursor-pointer text-lg font-semibold transition-all duration-300 hover:text-[var(--wwf-secondry)] sm:text-xl">
                                                            {list.title}
                                                        </h3>
                                                    </Link>
                                                    <p className="line-clamp-2 text-gray-800">{list.introtext}...</p>
                                                    <div className="flex w-full flex-col items-start justify-between gap-8 md:flex-row md:items-center md:gap-0">
                                                        <div className="hidden flex-1 flex-col items-start gap-3 sm:flex">
                                                            {list.tags && (
                                                                <div className="flex flex-wrap gap-2">
                                                                    {list.tags
                                                                        ?.split(',')
                                                                        .map((tag: string) => tag.trim())
                                                                        .map((tag: string) => (
                                                                            <Badge
                                                                                key={tag}
                                                                                variant="outline"
                                                                                className="rounded-md px-2.5 py-0.5 text-xs font-medium"
                                                                            >
                                                                                {tag}
                                                                            </Badge>
                                                                        ))}
                                                                </div>
                                                            )}
                                                            <div className="hidden items-center gap-4 md:flex">
                                                                <div className="hidden md:block">
                                                                    <LikeButton item={list} type={type} userId={user?.id} />
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <Button2
                                                            linkType="Link"
                                                            href={`/resource/${type}/${list.alias}`}
                                                            variant="secondary"
                                                            className="mt-2 text-xl sm:mt-0 md:px-5 md:py-2"
                                                        >
                                                            Learn More
                                                        </Button2>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="block h-[1px] w-full bg-gray-200 sm:hidden md:block" />
                                    </Fragment>
                                );
                            })}
                        </div>
                    ) : (
                        <p className="col-span-full py-20 text-center text-gray-500">No resources found matching your criteria.</p>
                    )}
                    {hasNextPage && !isLoading && (
                        <div className="mt-14 flex justify-center sm:mt-20">
                            <Button onClick={() => fetchNextPage()} disabled={isFetchingNextPage} variant="orgOutline" size="lg2">
                                {isFetchingNextPage ? 'Loading...' : 'Load More'}
                            </Button>
                        </div>
                    )}
                </div>
            </div>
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

        if (isLiked || saveLike.isPending) return;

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

NatureNuggets.layout = (page: React.ReactNode) => <AppLayout children={page} />;
