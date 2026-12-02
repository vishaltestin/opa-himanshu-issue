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

export default function Stories() {
    const { user } = useAuthStore();

    const sectionRef = useRef<HTMLDivElement>(null);

    const { type, alias } = usePage().props;

    const { data } = useContentByAlias(type as string);

    const content = data?.ContentData;

    const { data: listData } = useResource(content?.id as string);

    const listDataContent = listData?.pages ? listData.pages.flatMap((page) => page.ContentData || []) : [];

    const relatedContent = listDataContent?.filter((item: any) => item.alias !== alias)?.slice(0, 3);

    const { data: detail } = useResourceByAlias(alias as string);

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

    return (
        <>
            <Head>
                <title>{detailContent?.metatitle}</title>
                <meta name="description" content={detailContent?.metadescription} />
            </Head>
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
            <section className="scroll-mt-28 pt-8 pb-16 lg:pb-28" ref={sectionRef} id="target">
                <div className="mx-auto max-w-7xl px-4 lg:px-3">
                    <div className="flex w-full items-center justify-between gap-6">
                        <div className="mb-10 w-full md:mb-12">
                            <div className="flex w-full flex-col items-start justify-between sm:flex-row">
                                <div className="flex flex-col">
                                    <h2 className="mb-2 flex-shrink-0 font-wwf text-3xl leading-snug font-normal md:mb-4 md:text-4xl md:leading-[1.3] lg:text-5xl">
                                        {detailContent?.title}
                                    </h2>
                                    {/* <p>{detailContent?.introtext}</p> */}
                                </div>
                                <div className="mt-4 flex items-center gap-4 sm:mt-2 md:mt-4">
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
                    {detailContent?.article_description && <HtmlContent html={detailContent?.article_description} className="w-full space-y-4" />}
                </div>
            </section>
            <section className="pb-16 md:pb-28">
                <div className="mx-auto max-w-7xl px-4 lg:px-3">
                    <div className="mb-8 flex flex-col md:flex-row md:items-center">
                        <h4 className="relative font-wwf text-3xl font-medium md:text-[2.4rem]">Related Interactives</h4>
                        <img src="/images/arrow.png" alt="" loading="lazy" className="hidden h-18 rotate-[-9deg] lg:block" />
                        <p className="mt-2 md:mt-0 md:ml-8 md:max-w-prose">
                            Discover courses on sustainability, climate change, and environmental management to build skills for a greener future.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-8 pt-4 sm:grid-cols-2 md:grid-cols-3">
                        {relatedContent?.map((post: any) => (
                            <InteractiveCard
                                key={post.id}
                                id={String(post.id)}
                                title={post.title}
                                img={post.img}
                                alias={post.alias}
                                introtext={post.introtext}
                                type={type}
                                url={post.url}
                                tags={post.tags}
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

interface InteractiveCardProps {
    id: string;
    title: string;
    img: string;
    alias: string;
    type: string;
    url: string;
    className?: string;
    introtext: string;
    tags?: string;
    userId?: number;
    bookmarkedSet: Set<string>;
}

export function InteractiveCard({ id, title, img, alias, type, tags, className, introtext, userId, bookmarkedSet, url }: InteractiveCardProps) {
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
        // <div className='flex flex-col gap-4 group'>
        //   <div className="relative">
        //     <img className='h-56 w-full rounded-lg object-cover' src={img} alt={title} />
        //     <PulseButton buttonType="Link" link={`/resource/${type}/${alias}`} />

        //     <BookmarkButton
        //       isBookmarked={isBookmarked}
        //       onBookmark={() =>
        //         handleBookmarkClick({ resourceId: id, thirdAlias: alias })
        //       }
        //       className="absolute top-2 right-2 shadow-md"
        //     />
        //     <LikeButton
        //       isLiked={isLiked}
        //       likes={likes}
        //       onLike={handleLike}
        //       className={cn(
        //         "absolute right-3 bottom-3 z-1 bg-white/90",
        //         (isLiked || saveLike.isPending) && "pointer-events-none"
        //       )}
        //     />

        //   </div>
        //   <Link href={`/resource/${type}/${alias}`} className='text-2xl font-wwf hover:text-[var(--wwf-secondry)] transition-all'>
        //     {title}
        //   </Link>
        // </div>
        <div className="group mb-8 flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">
            {/* Image Container - With Floating Date Badge */}
            <div className="relative aspect-video overflow-hidden">
                {/* <div className="absolute inset-0 bg-[var(--wwf-primary)]/0 group-hover:bg-[var(--wwf-primary)]/10 transition-colors z-10 duration-500" /> */}
                {/* <Link href={`/resource/${type}/${alias}`} className="h-full w-full">
                    <img
                        src={img}
                        alt={title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full transform object-fill transition-transform duration-700 group-hover:scale-110"
                    />
                </Link> */}

                {url ? (
                    <a href={url} target="_blank" rel="noopener noreferrer" className="h-full w-full">
                        <img
                            src={img}
                            alt={title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full transform object-fill transition-transform duration-700 group-hover:scale-110"
                        />
                    </a>
                ) : (
                    <Link href={`/resource/${type}/${alias}`} className="h-full w-full">
                        <img
                            src={img}
                            alt={title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full transform object-fill transition-transform duration-700 group-hover:scale-110"
                        />
                    </Link>
                )}
                <BookmarkButton
                    isBookmarked={isBookmarked}
                    onBookmark={() => handleBookmarkClick({ resourceId: id, thirdAlias: alias })}
                    className="absolute top-2 right-2 shadow-md"
                />
            </div>

            <div className="relative flex flex-grow flex-col px-6 pt-6 pb-3">
                {/* <Link href={`/resource/${type}/${alias}`}>
                    <h3 className="mb-3 text-xl font-semibold text-black transition-colors duration-300 group-hover:text-[var(--wwf-primary)]">
                        {title}
                    </h3>
                </Link> */}
                {url ? (
                    <a href={url} target="_blank" rel="noopener noreferrer">
                        <h3 className="mb-3 text-xl font-semibold text-black transition-colors duration-300 group-hover:text-[var(--wwf-primary)]">
                            {title}
                        </h3>
                    </a>
                ) : (
                    <Link href={`/resource/${type}/${alias}`}>
                        <h3 className="mb-3 text-xl font-semibold text-black transition-colors duration-300 group-hover:text-[var(--wwf-primary)]">
                            {title}
                        </h3>
                    </Link>
                )}
                <HtmlContent html={introtext} className="mb-2 flex-grow [&_a]:font-semibold [&_a]:text-[var(--wwf-secondry)]" />
                <div className="mt-auto flex items-center justify-between border-t border-stone-200 pt-2">
                    <div className="flex items-center gap-2 text-xs font-medium text-stone-400">
                        <LikeButton
                            isLiked={isLiked}
                            likes={likes}
                            onLike={handleLike}
                            className={isLiked || saveLike.isPending ? 'pointer-events-none' : ''}
                        />
                    </div>
                    {/* <Button variant="grn" className="cursor-pointer rounded-sm pb-4" asChild>
                        <Link href={`/resource/${type}/${alias}`}>Explore</Link>
                    </Button> */}
                    <Button variant="grn" className="cursor-pointer rounded-sm pb-4" asChild>
                        {url ? (
                            <a href={url} target="_blank" rel="noopener noreferrer">
                                Explore
                            </a>
                        ) : (
                            <Link href={`/resource/${type}/${alias}`}>Explore</Link>
                        )}
                    </Button>
                </div>
            </div>
        </div>
    );
}

Stories.layout = (page: React.ReactNode) => <AppLayout children={page} />;
