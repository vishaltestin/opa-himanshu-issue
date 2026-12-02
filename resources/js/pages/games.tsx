import { Button } from '@/components/ui/button';
import { Bookmark, Heart, ListFilter } from 'lucide-react';
import { useRef, useState } from 'react';

import Footer from '@/components/Footer';
import BannerStyleOne from '@/components/InsideBanner/BannerStyleOne';
import { ResourceFilterSearch } from '@/components/search/ResourceFilterSearch';
import { GameSkeleton } from '@/components/skeletons/GameSkeleton';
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
import { toast } from 'sonner';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';

type ListingPageProps = {
    type: string;
};

export default function Games() {
    const [openItem, setOpenItem] = useState<string | undefined>(undefined);
    const { user } = useAuthStore();
    const sectionRef = useRef<HTMLDivElement>(null);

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
            <Head title="Games | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />
            {/* <HeaderStudent /> */}
            {/* <div className='w-full border-b bg-[#EFf1FE] relative overflow-hidden'>

                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-200/30 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-indigo-200/30 rounded-full blur-3xl pointer-events-none"></div>

                <div className='max-w-full mx-auto relative'>
                    <div className="flex flex-col sm:flex-row items-center">
                        <div className="order-2 sm:order-1 sm:w-1/2 px-3 py-8 md:py-0 flex flex-col text-center sm:text-start items-center sm:items-start sm:pl-14 md:pl-28 relative z-4">
                            <span className='py-1 px-4 rounded-full bg-[var(--wwf-secondry)]/20 text-[var(--wwf-secondry)] font-semibold text-sm mb-1'>Our Resources</span>
                            <h1 className='font-wwf text-3xl md:text-5xl mb-4'>
                                {highlightText(content?.sub_title, content?.title)}
                            </h1>
                            <p className='md:text-xl mb-4 md:mb-8 md:pr-12'>{content?.introtext}</p>
                            <Button2 onClick={handleScroll} variant='secondary' className='md:pt-[0.6rem] md:pb-[0.6rem] md:px-6'>Browse Games</Button2>
                        </div>
                        <div className='order-1 sm:order-2 w-full sm:w-1/2'>
                            <div className="intro-banner-img w-full h-56 sm:h-64 md:max-h-108 md:h-108 overflow-hidden flex items-center">
                                <img
                                    height={475}
                                    src={content?.img1}
                                    loading='lazy'
                                    className='h-full w-full object-cover object-center'
                                />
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
                buttonText="Browse Games"
            />
            {/* <BannerStyleOne
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Browse Game"
            /> */}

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
                    <div className="relative grid grid-cols-2 gap-5 space-y-8 pt-4 sm:grid-cols-4 md:grid-cols-6">
                        <div
                            className="pointer-events-none absolute top-1/2 -left-36 w-[26rem] max-w-full -translate-y-1/2 overflow-hidden rounded-full opacity-20 mix-blend-multiply"
                            style={{ background: 'radial-gradient(50% 50%,#fff0 0,#fff 100%)' }}
                        >
                            <img className="h-auto max-w-full text-transparent opacity-100 mix-blend-lighten" src="/images/dot-shape.gif" alt="" />
                        </div>
                        {isLoading ? (
                            Array.from({ length: 10 }).map((_, i) => <GameSkeleton key={i} />)
                        ) : filteredData.length > 0 ? (
                            filteredData.map((game: any) => {
                                const bookmarkKey = makeBookmarkKey(type, game.alias);
                                const isBookmarked = bookmarkedSet.has(bookmarkKey);
                                return (
                                    <div key={game.id} className="group flex w-full cursor-pointer flex-col">
                                        <div className="custom-border-slate-100 relative h-57 w-full overflow-hidden rounded-lg md:h-73.5">
                                            <Link href={`/resource/${type}/${game.alias}`} className='w-full h-full' >
                                                <img referrerPolicy="no-referrer" className="h-full w-full object-cover" src={game.img} alt="" />
                                            </Link>
                                            <div className="pointer-events-none absolute inset-0 bg-white/20 opacity-0 transition-all duration-300 group-hover:opacity-100" />
                                            <Link
                                                href={`/resource/${type}/${game.alias}`}
                                                className="absolute bottom-4 left-1/2 w-[80%] -translate-x-1/2 translate-y-10 rounded-lg bg-[var(--wwf-secondry)] px-6 py-2 text-center text-lg font-semibold text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-[var(--wwf-secondry-lt)]"
                                            >
                                                Play
                                            </Link>
                                            <button
                                                onClick={() => handleBookmarkClick({ resourceId: game.id, thirdAlias: game.alias })}
                                                disabled={isBookmarked || saveBookmark.isPending}
                                                className={cn(
                                                    'custom-border-slate-200 absolute top-2 right-2 z-1 flex size-8 cursor-pointer items-center justify-center rounded-md bg-white shadow-md transition-all duration-300 hover:bg-[var(--wwf-secondry)] hover:text-white',
                                                    isBookmarked && 'bg-[var(--wwf-secondry)] text-white',
                                                )}
                                            >
                                                <Bookmark className={cn('size-4 transition-all', isBookmarked && 'fill-current text-white')} />
                                            </button>
                                        </div>
                                        {/* <span className="font-bold text-muted-foreground mt-3 block">Game</span> */}
                                        <div className="mt-3 flex justify-between gap-3">
                                            <Link href={`/resource/${type}/${game.alias}`} className="flex items-start gap-1">
                                                <h3 className="font-wwf text-lg transition-all duration-500 hover:text-[var(--wwf-secondry)] sm:text-xl md:text-2xl">
                                                    {game.title}
                                                </h3>
                                            </Link>
                                            <LikeButton item={game} type={type} userId={user?.id} />
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <p className="col-span-full py-20 text-center text-gray-500">No resources found matching your criteria.</p>
                        )}
                        <div
                            className="pointer-events-none absolute -right-36 -bottom-24 -z-[1] w-[26rem] max-w-full overflow-hidden rounded-full opacity-20 mix-blend-multiply"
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
                {hasNextPage && !isLoading && (
                    <div className="mt-14 flex justify-center sm:mt-20">
                        <Button onClick={() => fetchNextPage()} disabled={isFetchingNextPage} variant="orgOutline" size="lg2">
                            {isFetchingNextPage ? 'Loading...' : 'Load More'}
                        </Button>
                    </div>
                )}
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

Games.layout = (page: React.ReactNode) => <AppLayout children={page} />;
