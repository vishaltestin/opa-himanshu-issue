import Footer from '@/components/Footer';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { BookmarkButton } from '@/components/like-bookmark/BookmarkButton';
import { LikeButton } from '@/components/like-bookmark/LikeButton';
import { ShareButton } from '@/components/like-bookmark/ShareButton';
import PulseButton from '@/components/PlayButton';
import { useBookmarks } from '@/hooks/useBookmark';
import { useContentByAlias, useResource, useResourceByAlias } from '@/hooks/useContent';
import { useLikes } from '@/hooks/useLikes';
import AppLayout from '@/layout/AppLayout';
import { getTextFromHtml } from '@/lib/getTextFromHtml';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import { SaveForLaterButtonProps } from '@/types/bookmark';
import { Head, Link, usePage } from '@inertiajs/react';
import React, { useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';

const getYoutubeVideoId = (url: string) => {
    if (!url) return null;

    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;

    const match = url.match(regExp);

    return match && match[2].length === 11 ? match[2] : null;
};

const getYoutubeThumbnailSmall = (url: string) => {
    const videoId = getYoutubeVideoId(url);

    if (videoId) {
        return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
    }

    return '/dummy-thumbnail.jpg';
};

export default function VideoDetailPage() {
    const { user } = useAuthStore();
    const { type, alias, preview_token } = usePage<any>().props;
    const sectionRef = useRef<HTMLDivElement>(null);
    const { data: contentData } = useContentByAlias(type as string);
    const content = contentData?.ContentData;
    const { data: listData } = useResource(content?.id as string);
    const listDataContent = listData?.pages ? listData.pages.flatMap((page) => page.ContentData || []) : [];
    const otherVideos = useMemo(() => listDataContent ?? [], [listData]);
    const relatedContent = otherVideos?.filter((item: any) => item.alias !== alias)?.slice(0, 3); // limit to 3
    const { data: detail } = useResourceByAlias(alias as string, preview_token);
    const detailContent = detail?.ContentData;

    const [isDescriptionOpen, setIsDescriptionOpen] = useState(false);

    const { bookmarkedSet, saveBookmark, makeBookmarkKey } = useBookmarks(user?.id);
    const { likedSet, getLikeCount, saveLike, makeLikeKey } = useLikes(user?.id);

    const isBookmarked = bookmarkedSet.has(makeBookmarkKey(type, alias));
    const isLiked = likedSet.has(makeLikeKey(type, alias));
    const { data: likes = 0 } = getLikeCount(String(detailContent?.id));

    const handleBookmark = () => {
        if (!user?.id || !detailContent?.id) return toast.error('Please login to save');
        if (isBookmarked) return;
        saveBookmark.mutate({ user_id: String(user.id), resource_id: String(detailContent.id), second_alias: type, third_alias: alias });
    };

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    const handleLike = () => {
        if (!user?.id || !detailContent?.id) return toast.error('Please login to like');
        if (isLiked) return;
        saveLike.mutate({ user_id: String(user.id), resource_id: String(detailContent.id), second_alias: type, third_alias: alias });
    };

    const getEmbedUrl = (url: string) => {
        if (!url) return '';

        // Regular expression to extract the 11-character YouTube video ID
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        const videoId = match && match[2].length === 11 ? match[2] : null;

        if (videoId) {
            // Construct the correct embed URL with autoplay and related videos disabled
            return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
        }

        // Fallback in case the URL is already an embed link or something else
        return url;
    };

    const shareUrl = `${window.location.origin}/resource/${type}/${alias}`;
    const pageTitle = `${detailContent?.metatitle ?? detailContent?.title} | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability`;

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

            {/* <BannerStyleOne
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Browse Videos"
            /> */}

            <BannerStyleTwo
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Browse Video"
            />

            <div className="mx-auto max-w-7xl scroll-mt-16 pt-8 pb-16 lg:pb-28" ref={sectionRef} id="target">
                {detailContent && (
                    <div className="mx-auto max-w-5xl px-4 py-6">
                        <div className="relative aspect-video overflow-hidden rounded-lg bg-black">
                            <iframe
                                width="100%"
                                height="100%"
                                // src={`https://www.youtube.com/embed/${alias}?rel=0`}
                                src={getEmbedUrl(detailContent.video)}
                                frameBorder="0"
                                allowFullScreen
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                                referrerPolicy="strict-origin-when-cross-origin"
                            ></iframe>
                        </div>
                        <div className="mt-6 flex flex-col justify-between gap-4 border-b pb-4 sm:flex-row md:items-center">
                            <h1 className="text-xl font-bold sm:text-2xl">{detailContent.title}</h1>
                            <div className="flex items-center gap-2">
                                <BookmarkButton isBookmarked={isBookmarked} onBookmark={handleBookmark} />
                                <LikeButton isLiked={isLiked} likes={likes} onLike={handleLike} />
                                <ShareButton title={detailContent?.title} text={detailContent?.introtext} url={shareUrl} />
                            </div>
                        </div>
                        {/* <div className="mt-4 rounded-lg bg-card py-4">
                            <p>{getTextFromHtml(detailContent.article_description)}</p>
                        </div> */}
                        <div className="mt-4 rounded-xl bg-gray-50 p-4 transition-colors hover:bg-gray-100 dark:bg-gray-800/50 dark:hover:bg-gray-800">
                            <button
                                onClick={() => setIsDescriptionOpen(!isDescriptionOpen)}
                                className="flex w-full items-center justify-between rounded-md text-left text-sm font-semibold text-gray-900 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-gray-100"
                            >
                                <span>{isDescriptionOpen ? 'Hide description' : 'View description'}</span>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className={`h-5 w-5 transform text-gray-500 transition-transform duration-300 dark:text-gray-400 ${
                                        isDescriptionOpen ? 'rotate-180' : 'rotate-0'
                                    }`}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {/* CSS Grid is used here for a smooth height transition */}
                            <div
                                className={`grid transition-all duration-300 ease-in-out ${
                                    isDescriptionOpen ? 'mt-3 grid-rows-[1fr] opacity-100' : 'mt-0 grid-rows-[0fr] opacity-0'
                                }`}
                            >
                                <div className="overflow-hidden">
                                    <p className="text-sm leading-relaxed whitespace-pre-line text-gray-700 dark:text-gray-300">
                                        {getTextFromHtml(detailContent.article_description)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <div className="pt-10 pb-16 md:pt-16 md:pb-28">
                    <div className="mx-auto max-w-7xl px-4 lg:px-3">
                        <div className="mb-8 flex flex-col md:flex-row md:items-center">
                            <h4 className="relative font-wwf text-3xl font-medium md:text-[2.4rem]">Related Videos</h4>
                            <img src="/images/arrow.png" alt="" loading="lazy" className="hidden h-18 rotate-[-9deg] lg:block" />
                            <p className="mt-2 md:mt-0 md:ml-8 md:max-w-prose">
                                Discover courses on sustainability, climate change, and environmental management to build skills for a greener future.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 gap-6 gap-y-10 sm:grid-cols-2 md:grid-cols-3">
                            {relatedContent?.map((video: any) => (
                                <VideoCard
                                    key={video.id}
                                    id={String(video.id)}
                                    title={video.title}
                                    img={video.img}
                                    alias={video.alias}
                                    type={type}
                                    tags={video.tags}
                                    video={video.video}
                                    userId={user?.id}
                                    bookmarkedSet={bookmarkedSet}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

interface VideoCardProps {
    id: string;
    title: string;
    img: string;
    alias: string;
    type: string;
    className?: string;
    tags?: string;
    userId?: number;
    video?: string | undefined;
    bookmarkedSet: Set<string>;
}

export function VideoCard({ id, title, img, alias, type, tags, className, userId, bookmarkedSet, video }: VideoCardProps) {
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
        <div className="group flex flex-col gap-4">
            <div className="relative">
                <Link href={`/resource/${type}/${alias}`} className="h-full w-full">
                    <img
                        className="aspect-video w-full rounded-lg object-cover md:aspect-auto md:h-56"
                        referrerPolicy="no-referrer"
                        // src={img}
                        src={img || getYoutubeThumbnailSmall(video)}
                        alt={title}
                    />
                    <PulseButton buttonType="Button" />
                </Link>

                <BookmarkButton
                    isBookmarked={isBookmarked}
                    onBookmark={() => handleBookmarkClick({ resourceId: id, thirdAlias: alias })}
                    className="absolute top-2 right-2 shadow-md"
                />
                <LikeButton
                    isLiked={isLiked}
                    likes={likes}
                    onLike={handleLike}
                    className={cn('absolute right-3 bottom-3 z-1 bg-white/90', (isLiked || saveLike.isPending) && 'pointer-events-none')}
                />
            </div>
            {/* <Link href={`/resource/${type}/${alias}`} className='text-2xl font-wwf hover:text-[var(--wwf-secondry)] transition-all'>
                {title}
            </Link> */}
            <div className="flex w-full gap-3">
                <div className="size-9 flex-shrink-0 overflow-hidden rounded-full border md:size-10">
                    <img src="/images/WWF_Logo.jpg" alt="" />
                </div>
                <Link
                    href={`/resource/${type}/${alias}`}
                    className="cursor-pointer font-wwf text-xl transition-all hover:text-[var(--wwf-secondry)] md:text-2xl"
                >
                    {title}
                </Link>
            </div>
        </div>
    );
}

VideoDetailPage.layout = (page: React.ReactNode) => <AppLayout children={page} />;
