import Footer from '@/components/Footer';
import { Bookmark, Heart, ListFilter, Map, MapPin } from 'lucide-react';
import React, { useRef, useState } from 'react';

import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { ResourceFilterSearch } from '@/components/search/ResourceFilterSearch';
import { MapSkeleton } from '@/components/skeletons/MapSkeleton';
import { Button } from '@/components/ui/button';
import { useBookmarks } from '@/hooks/useBookmark';
import { useContentByAlias, useResource } from '@/hooks/useContent';
import { useLikes } from '@/hooks/useLikes';
import { useResourceFilters } from '@/hooks/useResourecFilters';
import AppLayout from '@/layout/AppLayout';
import { getTextFromHtml } from '@/lib/getTextFromHtml';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import { SaveForLaterButtonProps } from '@/types/bookmark';
import { Head, Link, usePage } from '@inertiajs/react';
import { toast } from 'sonner';

type ListingPageProps = {
    type: string;
};

export default function Maps() {
    const [openItem, setOpenItem] = useState<string | undefined>(undefined);
    const { user } = useAuthStore();
    const { type } = usePage<ListingPageProps>().props;

    const { data } = useContentByAlias(type);

    const content = data?.ContentData;

    const { data: listData, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, status } = useResource(content?.id as string);

    // const listDataContent = listData?.ContentData;
    const listDataContent = listData?.pages ? listData.pages.flatMap((page) => page.ContentData || []) : [];

    const { filters, setFilters, filteredData } = useResourceFilters(listDataContent);

    const { bookmarkedSet } = useBookmarks(user?.id);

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
            {/* <HeaderStudent /> */}
            <Head title="Biodiversity Maps | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />
            {/* <HeaderStudent /> */}

            {/* <BannerStyleOne
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Browse Map"
            /> */}

            <BannerStyleTwo
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Browse Maps"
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
                    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
                        {isLoading ? (
                            Array.from({ length: 8 }).map((_, i) => <MapSkeleton key={i} />)
                        ) : filteredData.length > 0 ? (
                            filteredData.map((map: any) => (
                                <TiltCard
                                    key={map.id}
                                    id={map.id}
                                    imageSrc={map.img}
                                    imageAlt={map.title}
                                    title={map.title}
                                    link={map.alias}
                                    alias={map.alias}
                                    type={type}
                                    userId={user?.id}
                                    bookmarkedSet={bookmarkedSet}
                                />
                            ))
                        ) : (
                            <p className="col-span-full py-20 text-center text-gray-500">No resources found matching your criteria.</p>
                        )}
                    </div>
                    {/* Load More Button */}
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

type TiltCardProps = {
    id: string;
    imageSrc: string;
    imageAlt: string;
    title: string;
    link: string;
    alias: string;
    type: string;
    className?: string;
    maxTilt?: number;
    userId?: number;
    bookmarkedSet: Set<string>;
};

export function TiltCard({ id, imageSrc, imageAlt, title, className, link, type, alias, maxTilt = 12, userId, bookmarkedSet }: TiltCardProps) {
    const containerRef = React.useRef<HTMLDivElement>(null);
    const innerRef = React.useRef<HTMLDivElement>(null);

    // use initialBookmarked as the real "liked" state
    // const [isLiked, setIsLiked] = useState(true);
    // const [likes, setLikes] = useState(initialLikes);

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

    // ✅ Like/unlike logic fixed
    const handleLike = () => {
        if (!userId) {
            toast.error('Please login to like');
            return;
        }

        if (isLiked) return; // 🚫 NO DISLIKE

        saveLike.mutate({
            user_id: String(userId),
            resource_id: id,
            second_alias: type,
            third_alias: alias,
        });
    };

    const handleEnter = React.useCallback(() => {
        const inner = innerRef.current;
        if (!inner) return;
        const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;
        inner.style.transform = `rotateX(${Math.abs(maxTilt)}deg) rotateY(0deg)`;
    }, [maxTilt]);

    const reset = React.useCallback(() => {
        const inner = innerRef.current;
        if (!inner) return;
        inner.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }, []);

    return (
        <div
            ref={containerRef}
            onMouseEnter={handleEnter}
            onMouseLeave={reset}
            className={cn('group threed-hover-card relative w-full perspective-[1000px]', className)}
            aria-label={title}
        >
            <div className="custom-border-slate-200 h-full rounded-sm bg-card p-1 text-card-foreground sm:rounded-lg sm:p-2">
                <Link href={`/resource/${type}/${alias}`} className="h-full w-full">
                    {/* 🔥 Only this part tilts */}
                    <div
                        ref={innerRef}
                        className="relative transform-gpu overflow-hidden rounded-lg transition-transform duration-500 ease-out group-hover:shadow-xl"
                        style={{ transformStyle: 'preserve-3d' }}
                    >
                        <img
                            src={imageSrc}
                            alt={imageAlt}
                            className="aspect-square w-full rounded-sm object-cover sm:rounded-lg"
                            draggable={false}
                            referrerPolicy="no-referrer"
                        />
                        <button
                            onClick={() => handleBookmarkClick({ resourceId: id, thirdAlias: alias })}
                            disabled={isBookmarked || saveBookmark.isPending}
                            className={cn(
                                'custom-border-slate-200 absolute top-2 right-2 z-1 flex size-8 cursor-pointer items-center justify-center rounded-md bg-white shadow-md transition-all duration-300 hover:bg-[var(--wwf-secondry)] hover:text-white',
                                isBookmarked && 'bg-[var(--wwf-secondry)] text-white',
                            )}
                        >
                            <Bookmark className={cn('size-4 transition-all', isBookmarked && 'fill-current text-white')} />
                        </button>
                        {/* 🔥 Button stays fixed now (not tilted) */}
                        <Link
                            href={`/resource/${type}/${alias}`}
                            className="absolute bottom-4 left-1/2 z-20 hidden w-[80%] -translate-x-1/2 translate-y-10 rounded-lg bg-[var(--wwf-secondry)] px-6 py-2 text-center text-lg font-semibold text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-[var(--wwf-primary)] md:inline-block"
                        >
                            <Map className="mr-1 mb-1 inline size-5" /> View Map
                        </Link>
                    </div>
                </Link>

                {/* Static (no tilt) */}
                <div className="ms:px-2 flex w-full justify-between py-1 md:items-center md:pt-4">
                    <Link href={`/resource/${type}/${alias}`}>
                        <h3 className="font-wwf text-lg transition-all duration-300 hover:text-[var(--wwf-secondry)] sm:text-xl md:text-2xl">
                            <MapPin className="mr-1 mb-1 hidden size-4 sm:inline md:size-5" />
                            {title}
                        </h3>
                    </Link>

                    <Button
                        variant="ghost"
                        size="sm"
                        className={cn('cursor-pointer gap-2 text-black transition-colors', (isLiked || saveLike.isPending) && 'pointer-events-none')}
                        onClick={handleLike}
                        aria-disabled={isLiked || saveLike.isPending}
                    >
                        <Heart
                            className={cn(
                                'h-4 w-4 transition-transform duration-300',
                                isLiked ? 'scale-110 fill-red-500 stroke-red-500' : 'stroke-gray-700',
                            )}
                        />
                        <span className="text-sm font-medium">{likes}</span>
                    </Button>
                </div>
            </div>
        </div>
    );
}

Maps.layout = (page: React.ReactNode) => <AppLayout children={page} />;
