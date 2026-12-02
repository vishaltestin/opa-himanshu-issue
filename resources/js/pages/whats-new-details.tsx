import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

import { cn } from '@/lib/utils';
import { Head, Link, usePage } from '@inertiajs/react';
import { Bookmark, Calendar, Heart } from 'lucide-react';
import { useRef } from 'react';

import { HtmlContent } from '@/components/HtmlContent';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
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

    const { type, alias, preview_token } = usePage<any>().props;

    const { data } = useContentByAlias(type as string);

    const content = data?.ContentData;

    const { data: listData } = useResource(content?.id as string);

    const listDataContent = listData?.pages ? listData.pages.flatMap((page) => page.ContentData || []) : [];

    const relatedContent = listDataContent?.filter((item: any) => item.alias !== alias)?.slice(0, 3);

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

    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric',
        });
    };

    return (
        <>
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
                buttonText="Explore"
            /> */}
            <BannerStyleTwo
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage="/images/Resources-04.webp"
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
                    {/* {detailContent?.article_description && (
                        <HtmlContent
                            html={detailContent?.article_description}
                            className="space-y-4 [&_img]:mx-auto [&_img]:mb-6 [&_img]:rounded-lg"
                        />
                    )} */}
                    {detailContent?.article_description && (
                        <HtmlContent
                            html={detailContent?.article_description}
                            className="html-content mx-auto max-w-5xl space-y-4 [&_img]:mx-auto [&_img]:mb-6 [&_img]:rounded-lg [&_table]:table-fixed"
                        />
                    )}
                </div>
            </section>
            {relatedContent && relatedContent?.length > 0 && (
                <section className="pb-16 md:pb-28">
                    <div className="mx-auto max-w-7xl px-4 lg:px-3">
                        <div className="mb-8 flex flex-col md:flex-row md:items-center">
                            <h4 className="relative font-wwf text-3xl font-medium md:text-[2.4rem]">Related News</h4>
                            <img src="/images/arrow.png" alt="" loading="lazy" className="hidden h-18 rotate-[-9deg] lg:block" />
                            <p className="mt-2 md:mt-0 md:ml-8 md:max-w-prose">
                                Discover courses on sustainability, climate change, and environmental management to build skills for a greener future.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2 md:grid-cols-3">
                            {relatedContent?.map((post: any) => (
                                <GreenCard
                                    key={post.id}
                                    user={user}
                                    id={String(post.id)}
                                    title={post.title}
                                    img={post.img}
                                    alias={post.alias}
                                    introtext={post.introtext}
                                    type={type}
                                    tags={post.tags}
                                    dates={post.dates}
                                    userId={user?.id}
                                    bookmarkedSet={bookmarkedSet}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            )}
            <Footer />
        </>
    );
}

interface GreenCardProps {
    id: string;
    title: string;
    dates: string;
    user: string;
    img: string;
    alias: string;
    type: string;
    className?: string;
    introtext: string;
    tags?: string;
    userId?: number;
    bookmarkedSet: Set<string>;
}

export function GreenCard({ id, title, img, dates, user, alias, type, tags, className, introtext, userId, bookmarkedSet }: GreenCardProps) {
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
    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric',
        });
    };

    return (
        <div className="group flex cursor-pointer flex-col items-start gap-4 rounded-xl border p-3 transition-all duration-500 hover:-translate-y-3">
            <div className="relative flex w-full items-center justify-center overflow-hidden rounded-lg">
                <Link href={`/resource/${type}/${alias}`} className="h-full w-full">
                    <img referrerPolicy="no-referrer" className="h-46 transition-all duration-300 group-hover:scale-105 md:h-56" src={img} alt="" />
                </Link>
                <div className="pointer-events-none absolute inset-0 bg-white/20 opacity-0 transition-all duration-500 group-hover:opacity-100" />
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2 rounded-lg bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-sm">
                    <Calendar size={14} className="text-[var(--wwf-primary)]" />
                    {formatDate(dates)}
                </div>
                <button
                    onClick={() => handleBookmarkClick({ resourceId: id, thirdAlias: alias })}
                    disabled={isBookmarked || saveBookmark.isPending}
                    className={cn(
                        'custom-border-slate-200 absolute top-2 right-2 z-5 flex size-8 cursor-pointer items-center justify-center rounded-md bg-white shadow-md transition-all duration-300 hover:bg-[var(--wwf-secondry)] hover:text-white',
                        isBookmarked && 'bg-[var(--wwf-secondry)] text-white',
                    )}
                >
                    <Bookmark className={cn('size-4 transition-all', isBookmarked && 'fill-current text-white')} />
                </button>
            </div>
            <div className="space-y-3">
                {/* <div className='flex items-center justify-between w-full gap-3'> */}
                {/* <span className='px-2 text-sm rounded-sm outline text-gray-900'>Bio</span> */}
                {/* <p className='text-sm font-semibold text-[var(--wwf-secondry)]'><CalendarDays className="inline size-4 mr-1" /> {date}</p> */}

                {/* </div> */}
                <Link href={`/resource/${type}/${alias}`}>
                    <h3 className="cursor-pointer font-semibold transition-all duration-500 hover:text-[var(--wwf-secondry)] sm:text-lg md:text-xl">
                        {title}
                    </h3>
                </Link>
                {/* <div className="flex flex-wrap gap-2">
                                                {(tags).map((tag, index) => (
                                                    <span
                                                        key={index}
                                                        className="inline-flex items-center rounded-md bg-secondary text-secondary-foreground px-2 py-1 text-xs"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div> */}
                {/* <p className='text-gray-900'>The skies darken and a cool breeze picks up. As the first raindrops hit the earth, suddenly, everything feels different. We reach for umbrellas, sip ...</p> */}
                {/* <a href={link} className='text-[var(--wwf-secondry)] font-bold flex items-center gap-1 hover:text-gray-800 duration-500 mt-2'>Learn More <ArrowRight className='size-4' /></a> */}
                <div className="mt-auto flex items-center justify-between border-t border-stone-200 pt-2">
                    <LikeButton
                        isLiked={isLiked}
                        likes={likes}
                        onLike={handleLike}
                        className={isLiked || saveLike.isPending ? 'pointer-events-none' : ''}
                    />
                    <Button variant="org" className="cursor-pointer rounded-sm pb-4" asChild>
                        <Link href={`/resource/${type}/${alias}`}>Explore</Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}

Stories.layout = (page: React.ReactNode) => <AppLayout children={page} />;
