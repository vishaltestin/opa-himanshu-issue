import Footer from '@/components/Footer';
import { HtmlContent } from '@/components/HtmlContent';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { ResourceFilterSearch } from '@/components/search/ResourceFilterSearch';
import { InteractiveSkeleton } from '@/components/skeletons/InteractiveSkeleton';
import { Button } from '@/components/ui/button';
import { makeBookmarkKey, useBookmarks } from '@/hooks/useBookmark';
import { useContentByAlias, useResource } from '@/hooks/useContent';
import { useLikes } from '@/hooks/useLikes';
import { useResourceFilters } from '@/hooks/useResourecFilters';
import AppLayout from '@/layout/AppLayout';
import { getTextFromHtml } from '@/lib/getTextFromHtml';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import { SaveForLaterButtonProps } from '@/types/bookmark';
import { Head, Link, usePage } from '@inertiajs/react';
import { Bookmark, Heart, ListFilter } from 'lucide-react';
import { useRef, useState } from 'react';
import { toast } from 'sonner';

type ListingPageProps = {
    type: string;
};

export default function Interactives() {
    const { user } = useAuthStore();
    const sectionRef = useRef<HTMLDivElement>(null);
    const [openItem, setOpenItem] = useState<string | undefined>(undefined);

    const { type } = usePage<ListingPageProps>().props;

    const { data } = useContentByAlias(type);

    const content = data?.ContentData;

    const { data: listData, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, status } = useResource(content?.id as string);

    // const listDataContent = listData?.ContentData;
    const listDataContent = listData?.pages ? listData.pages.flatMap((page) => page.ContentData || []) : [];

    const { filters, setFilters, filteredData } = useResourceFilters(listDataContent);

    const { bookmarkedSet, saveBookmark } = useBookmarks(user?.id);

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

    return (
        <>
            <Head title="Interactives | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />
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
                    <div className="grid grid-cols-1 gap-8 pt-4 sm:grid-cols-2 md:grid-cols-3">
                        {isLoading ? (
                            Array.from({ length: 8 }).map((_, i) => <InteractiveSkeleton key={i} />)
                        ) : filteredData.length > 0 ? (
                            filteredData.map((post: any) => {
                                const bookmarkKey = makeBookmarkKey(type, post.alias);
                                const isBookmarked = bookmarkedSet.has(bookmarkKey);
                                return (
                                    <div
                                        key={post.id}
                                        className="group mb-8 flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
                                    >
                                        {/* Image Container - With Floating Date Badge */}
                                        <div className="relative aspect-video overflow-hidden">
                                            {/* <div className="absolute inset-0 bg-[var(--wwf-primary)]/0 group-hover:bg-[var(--wwf-primary)]/10 transition-colors z-10 duration-500" /> */}
                                            {/* <Link href={`/resource/${type}/${post.alias}`} className="h-full w-full">
                                                <img
                                                    src={post.img}
                                                    alt={post.title}
                                                    referrerPolicy="no-referrer"
                                                    className="h-full w-full transform object-fill transition-transform duration-700 group-hover:scale-110"
                                                />
                                            </Link> */}
                                            {post.url ? (
                                                <a href={post.url} target="_blank" rel="noopener noreferrer" className="h-full w-full">
                                                    <img
                                                        src={post.img}
                                                        alt={post.title}
                                                        referrerPolicy="no-referrer"
                                                        className="h-full w-full transform object-fill transition-transform duration-700 group-hover:scale-110"
                                                    />
                                                </a>
                                            ) : (
                                                <Link href={`/resource/${type}/${post.alias}`} className="h-full w-full">
                                                    <img
                                                        src={post.img}
                                                        alt={post.title}
                                                        referrerPolicy="no-referrer"
                                                        className="h-full w-full transform object-fill transition-transform duration-700 group-hover:scale-110"
                                                    />
                                                </Link>
                                            )}
                                            <button
                                                onClick={() => handleBookmarkClick({ resourceId: post.id, thirdAlias: post.alias })}
                                                disabled={isBookmarked || saveBookmark.isPending}
                                                className={cn(
                                                    'custom-border-slate-200 absolute top-2 right-2 z-1 flex size-8 cursor-pointer items-center justify-center rounded-md bg-white shadow-md transition-all duration-300 hover:bg-[var(--wwf-secondry)] hover:text-white',
                                                    isBookmarked && 'bg-[var(--wwf-secondry)] text-white',
                                                )}
                                            >
                                                <Bookmark className={cn('size-4 transition-all', isBookmarked && 'fill-current text-white')} />
                                            </button>
                                        </div>

                                        <div className="relative flex flex-grow flex-col px-6 pt-6 pb-3">
                                            {/* <Link href={`/resource/${type}/${post.alias}`}>
                                                <h3 className="mb-3 text-xl font-semibold text-black transition-colors duration-300 group-hover:text-[var(--wwf-primary)]">
                                                    {post.title}
                                                </h3>
                                            </Link> */}
                                            {post.url ? (
                                                <a href={post.url} target="_blank" rel="noopener noreferrer">
                                                    <h3 className="mb-3 text-xl font-semibold text-black transition-colors duration-300 group-hover:text-[var(--wwf-primary)]">
                                                        {post.title}
                                                    </h3>
                                                </a>
                                            ) : (
                                                <Link href={`/resource/${type}/${post.alias}`}>
                                                    <h3 className="mb-3 text-xl font-semibold text-black transition-colors duration-300 group-hover:text-[var(--wwf-primary)]">
                                                        {post.title}
                                                    </h3>
                                                </Link>
                                            )}
                                            {/* <p className="mb-2 flex-grow">
                                                
                                            </p> */}
                                            <HtmlContent
                                                html={post.introtext}
                                                className="mb-2 flex-grow [&_a]:font-semibold [&_a]:text-[var(--wwf-secondry)]"
                                            />
                                            <div className="mt-auto flex items-center justify-between border-t border-stone-200 pt-2">
                                                <div className="flex items-center gap-2 text-xs font-medium text-stone-400">
                                                    <LikeButton item={post} type={type} userId={user?.id} />
                                                </div>
                                                {/* <Button variant="grn" className="cursor-pointer rounded-sm pb-4" asChild>
                                                    <Link href={`/resource/${type}/${post.alias}`}>Explore</Link>
                                                </Button> */}
                                                <Button variant="grn" className="cursor-pointer rounded-sm pb-4" asChild>
                                                    {post.url ? (
                                                        <a href={post.url} target="_blank" rel="noopener noreferrer">
                                                            Explore
                                                        </a>
                                                    ) : (
                                                        <Link href={`/resource/${type}/${post.alias}`}>Explore</Link>
                                                    )}
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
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
        <Button variant="ghost" size="sm" className="cursor-pointer gap-2 bg-white text-black transition-colors" onClick={handleLike}>
            <Heart className={cn('h-4 w-4 transition-all', isLiked ? 'scale-110 fill-red-500 stroke-red-500' : 'stroke-gray-700')} />
            <span className="text-sm font-medium">{likes}</span>
        </Button>
    );
}

Interactives.layout = (page: React.ReactNode) => <AppLayout children={page} />;
