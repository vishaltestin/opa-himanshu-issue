import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

import { cn } from '@/lib/utils';
import { Head, Link, usePage } from '@inertiajs/react';
import { Bookmark, Heart } from 'lucide-react';
import { useRef } from 'react';

import { HtmlContent } from '@/components/HtmlContent';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { BookmarkButton } from '@/components/like-bookmark/BookmarkButton';
import { LikeButton } from '@/components/like-bookmark/LikeButton';
import { ShareButton } from '@/components/like-bookmark/ShareButton';
import { useBookmarks } from '@/hooks/useBookmark';
import { useContentByAlias, useResource, useResourceByAlias } from '@/hooks/useContent';
import { useLikes } from '@/hooks/useLikes';
import AppLayout from '@/layout/AppLayout';
import { useAuthStore } from '@/store/authStore';
import { SaveForLaterButtonProps } from '@/types/bookmark';
import { toast } from 'sonner';

interface GameCardProps {
    id: string;
    title: string;
    img: string;
    alias: string;
    type: string;
    className?: string;
    tags?: string;
    userId?: number;
    bookmarkedSet: Set<string>;
}

export default function Stories() {
    const { user } = useAuthStore();

    const sectionRef = useRef<HTMLDivElement>(null);

    const { type, alias, preview_token } = usePage<any>().props;

    const { data } = useContentByAlias(type as string);

    const content = data?.ContentData;

    const { data: listData } = useResource(content?.id as string);

    const listDataContent = listData?.pages ? listData.pages.flatMap((page) => page.ContentData || []) : [];

    const relatedContent = listDataContent?.filter((item: any) => item.alias !== alias)?.slice(0, 4); // limit to 4

    // const urlParams = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
    // const previewToken = urlParams.get('preview_token');

    const { data: detail } = useResourceByAlias(alias as string, preview_token);

    const detailContent = detail?.ContentData;

    // bookmarks
    const { bookmarkedSet, saveBookmark, makeBookmarkKey } = useBookmarks(user?.id);

    // likes
    const { likedSet, getLikeCount, saveLike, makeLikeKey } = useLikes(user?.id);

    const bookmarkKey = makeBookmarkKey(type as string, alias as string);
    const isBookmarked = bookmarkedSet.has(bookmarkKey);

    const likeKey = makeLikeKey(type as string, alias as string);
    const isLiked = likedSet.has(likeKey);

    const { data: likes = 0 } = getLikeCount(String(detailContent?.id));

    const handleBookmark = () => {
        if (!user?.id || !detailContent?.id) {
            toast.error('Please login to save resources');
            return;
        }

        if (isBookmarked) return;

        saveBookmark.mutate({
            user_id: String(user.id),
            resource_id: String(detailContent.id),
            second_alias: type as string,
            third_alias: alias as string,
        });
    };

    const handleLike = () => {
        if (!user?.id || !detailContent?.id) {
            toast.error('Please login to like');
            return;
        }

        if (isLiked) return; // 🚫 no dislike

        saveLike.mutate({
            user_id: String(user.id),
            resource_id: String(detailContent.id),
            second_alias: type as string,
            third_alias: alias as string,
        });
    };

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    const shareUrl = `${window.location.origin}/resource/${type}/${alias}`;
    const pageTitle = `${detailContent?.metatitle ?? detailContent?.title} | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability`;

    return (
        <>
            {/* <Head title="Games | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" /> */}
            <Head title={pageTitle}>
                <meta name="description" content={detailContent?.metadescription ?? ''} />
                <meta name="keywords" content={detailContent?.metakeyword || ''} />
            </Head>

            {preview_token && (
                <Head>
                    <meta head-key="robots" name="robots" content="noindex, nofollow" />
                </Head>
            )}

            {/* <HeaderStudent /> */}

            {/* <BannerStyleOne
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Browse Games"
            /> */}

            <BannerStyleTwo
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Browse Game"
            />

            <section className="scroll-mt-28 pt-8 pb-16 lg:pb-28" ref={sectionRef} id="target">
                <div className="mx-auto max-w-7xl px-4 lg:px-3">
                    <div className="flex w-full items-center justify-between gap-6">
                        <div className="sm:md-8 mb-6 w-full md:mb-12">
                            <div className="flex w-full flex-col items-start justify-between sm:flex-row">
                                <h2 className="mb-2 flex-shrink-0 font-wwf text-3xl leading-snug font-normal md:mb-4 md:text-4xl md:leading-[1.3] lg:text-5xl">
                                    {detailContent?.title}
                                </h2>
                                <div className="mt-4 flex flex-wrap items-center gap-4 sm:mt-2 md:mt-4">
                                    <button
                                        onClick={handleBookmark}
                                        className={cn(
                                            'flex size-8 cursor-pointer items-center justify-center rounded-md transition-all',
                                            isBookmarked
                                                ? 'bg-[var(--wwf-secondry)] text-white'
                                                : 'bg-white hover:bg-[var(--wwf-secondry)] hover:text-white',
                                        )}
                                    >
                                        <Bookmark className={cn('size-4', isBookmarked && 'fill-current')} />
                                    </button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className={cn('cursor-pointer gap-2 text-black', isLiked && 'pointer-events-none')}
                                        onClick={handleLike}
                                        aria-disabled={isLiked}
                                    >
                                        <Heart
                                            className={cn(
                                                'h-5 w-5 transition-transform',
                                                isLiked ? 'scale-110 fill-red-500 stroke-red-500' : 'stroke-gray-700',
                                            )}
                                        />
                                        <span className="text-sm font-medium">{likes}</span>
                                    </Button>
                                    <ShareButton title={detailContent?.title} text={detailContent?.introtext} url={shareUrl} />
                                </div>
                            </div>
                        </div>
                    </div>
                    {detailContent?.article_description && (
                        <HtmlContent html={detailContent?.article_description} className="w-full space-y-4 [&_iframe]:mx-auto [&_iframe]:w-full" />
                    )}
                </div>
            </section>
            <section className="pb-16 md:pb-28">
                <div className="mx-auto max-w-7xl px-4 lg:px-3">
                    <div className="mb-8 flex flex-col md:flex-row md:items-center">
                        <h4 className="relative font-wwf text-3xl font-medium md:text-[2.4rem]">Related Games</h4>
                        <img src="/images/arrow.png" alt="" loading="lazy" className="hidden h-18 rotate-[-9deg] lg:block" />
                        <p className="mt-2 md:mt-0 md:ml-8 md:max-w-prose">
                            Discover courses on sustainability, climate change, and environmental management to build skills for a greener future.
                        </p>
                    </div>
                    <div className="relative grid grid-cols-2 gap-5 space-y-8 pt-4 sm:grid-cols-4 md:grid-cols-4">
                        {relatedContent?.map((game: any) => (
                            <GameCard
                                key={game.id}
                                id={String(game.id)}
                                title={game.title}
                                img={game.img}
                                alias={game.alias}
                                type={type}
                                tags={game.tags}
                                userId={user?.id}
                                bookmarkedSet={bookmarkedSet}
                            />
                        ))}
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}

export function GameCard({ id, title, img, alias, type, tags, className, userId, bookmarkedSet }: GameCardProps) {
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
        <div className="group flex w-full cursor-pointer flex-col">
            <div className="custom-border-slate-100 relative h-57 w-full overflow-hidden rounded-lg md:h-100">
                <Link href={`/resource/${type}/${alias}`} className="h-full w-full">
                    <img referrerPolicy="no-referrer" className="h-full w-full object-cover" src={img} alt="" />
                </Link>
                <div className="pointer-events-none absolute inset-0 bg-white/20 opacity-0 transition-all duration-300 group-hover:opacity-100" />
                <Link
                    href={`/resource/${type}/${alias}`}
                    className="absolute bottom-4 left-1/2 w-[80%] -translate-x-1/2 translate-y-10 rounded-lg bg-[var(--wwf-secondry)] px-6 py-2 text-center text-lg font-semibold text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-[var(--wwf-secondry-lt)]"
                >
                    Play
                </Link>
                <BookmarkButton
                    isBookmarked={isBookmarked}
                    onBookmark={() => handleBookmarkClick({ resourceId: id, thirdAlias: alias })}
                    className="absolute top-2 right-2 shadow-md"
                />
            </div>
            {/* <span className="font-bold text-muted-foreground mt-3 block">Game</span> */}
            <div className="mt-3 flex justify-between gap-3">
                <Link href={`/resource/${type}/${alias}`} className="flex items-start gap-1 text-center">
                    <h3 className="font-wwf text-lg transition-all duration-500 hover:text-[var(--wwf-secondry)] sm:text-xl md:text-2xl">{title}</h3>
                </Link>
                <LikeButton
                    isLiked={isLiked}
                    likes={likes}
                    onLike={handleLike}
                    className={isLiked || saveLike.isPending ? 'pointer-events-none' : ''}
                />
            </div>
        </div>
        // <>
        //   <Card
        //     className={cn(
        //       "group overflow-hidden border-border gap-2 bg-card transition-all duration-300 py-0",
        //       className
        //     )}
        //   >
        //     <div className="relative aspect-square overflow-hidden flex justify-center items-center bg-[#F7F8FA]">
        //       <div className="w-full h-72">
        //         <Link href={`/resource/${type}/${alias}`} className="w-full h-full block">
        //           <img
        //             src={img || "/placeholder.svg"}
        //             alt={title}
        //             referrerPolicy="no-referrer"
        //             className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105 rounded-lg"
        //           />
        //         </Link>
        //         <Link href={`/resource/${type}/${alias}`}
        //           className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white rounded-lg bg-[var(--wwf-secondry)] hover:bg-[var(--wwf-primary)] font-semibold text-lg px-6 py-2 w-[80%] text-center translate-y-10 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
        //         >
        //           Explore
        //         </Link>
        //         <BookmarkButton
        //           isBookmarked={isBookmarked}
        //           onBookmark={() =>
        //             handleBookmarkClick({ resourceId: id, thirdAlias: alias })
        //           }
        //           className="absolute top-2 right-2 shadow-md"
        //         />

        //       </div>
        //     </div>
        //     <div className="space-y-4 px-5 py-2 flex flex-1 flex-col justify-between">
        //       <div className="flex flex-col items-center gap-4">
        //         <Link href={`/resource/${type}/${alias}`} className="flex items-start text-center gap-1">
        //           <h3 className="hover:text-red-500 transition-all font-sans text-lg font-semibold leading-tight line-clamp-2">
        //             {title}
        //           </h3>
        //         </Link>

        //         <LikeButton
        //           isLiked={isLiked}
        //           likes={likes}
        //           onLike={handleLike}
        //           className={(isLiked || saveLike.isPending) ? "pointer-events-none" : ""}
        //         />

        //       </div>
        //     </div>
        //   </Card>
        // </>
    );
}

Stories.layout = (page: React.ReactNode) => <AppLayout children={page} />;
