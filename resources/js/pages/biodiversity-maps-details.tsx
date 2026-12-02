import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

import { cn } from '@/lib/utils';
import { Head, Link, usePage } from '@inertiajs/react';
import { Download, Map, MapPin } from 'lucide-react';
import { useCallback, useRef } from 'react';

import { HtmlContent } from '@/components/HtmlContent';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { BookmarkButton } from '@/components/like-bookmark/BookmarkButton';
import { LikeButton } from '@/components/like-bookmark/LikeButton';
import { ShareButton } from '@/components/like-bookmark/ShareButton';
import LoginModal from '@/components/LoginModal';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { useBookmarks } from '@/hooks/useBookmark';
import { useContentByAlias, useResource, useResourceByAlias } from '@/hooks/useContent';
import { useLikes } from '@/hooks/useLikes';
import AppLayout from '@/layout/AppLayout';
import axios from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import { SaveForLaterButtonProps } from '@/types/bookmark';
import { toast } from 'sonner';

export default function Stories() {
    const { user, isAuthenticated } = useAuthStore();
    const sectionRef = useRef<HTMLDivElement>(null);
    const { type, alias, preview_token } = usePage<any>().props;

    const { data } = useContentByAlias(type as string);

    const content = data?.ContentData;

    const { data: listData } = useResource(content?.id as string);

    const listDataContent = listData?.pages ? listData.pages.flatMap((page) => page.ContentData || []) : [];

    const relatedContent = listDataContent?.filter((item: any) => item.alias !== alias)?.slice(0, 4); // limit to 4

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
        e.preventDefault(); // 👈 prevent default anchor navigation
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    const mapImage = detailContent?.img1;

    const handleDownload = async () => {
        if (!isAuthenticated) {
            toast.error('Please login to download the map');
            return;
        }

        if (!mapImage) {
            toast.error('No image available for download');
            return;
        }

        try {
            // 1. Record the download in your backend (Works because it's your API)
            await axios.post('/download', {
                user_id: user?.id,
                type: type,
                title: detailContent?.title,
                topic_id: detailContent?.id,
            });

            // 2. Direct Download Link (No Fetch = No CORS Error)
            const link = document.createElement('a');
            link.href = mapImage;

            // Adding no-referrer to the link itself as you requested
            link.referrerPolicy = 'no-referrer';

            // Note: Browser will still open in new tab if the domain is different,
            // but this is the "safest" way to avoid console errors.
            link.setAttribute('download', `${detailContent?.alias || 'map'}.jpg`);
            link.setAttribute('target', '_blank');

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            toast.success('Download initiated');
        } catch (error) {
            console.error('Tracking error:', error);
            toast.error('Failed to process download');
        }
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
            {/* <HeaderStudent /> */}

            {/* <BannerStyleOne
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Browse Maps"
            /> */}

            <BannerStyleTwo
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Browse Map"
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
                                    <BookmarkButton isBookmarked={isBookmarked} onBookmark={handleBookmark} />

                                    <LikeButton isLiked={isLiked} likes={likes} onLike={handleLike} />

                                    <ShareButton title={detailContent?.title} text={detailContent?.introtext} url={shareUrl} />
                                    {mapImage && (
                                        <>
                                            {!isAuthenticated ? (
                                                /* If not logged in, show the Login Modal */
                                                <Dialog>
                                                    <DialogTrigger asChild>
                                                        <Button
                                                            variant="outline"
                                                            className="hidden items-center gap-2 border-[var(--wwf-secondry)] font-semibold text-[var(--wwf-secondry)] transition-all hover:bg-[var(--wwf-secondry)] hover:text-white md:flex"
                                                        >
                                                            <Download className="size-4" />
                                                            Download Map
                                                        </Button>
                                                    </DialogTrigger>
                                                    <LoginModal />
                                                </Dialog>
                                            ) : (
                                                /* If logged in, trigger the download directly */
                                                <Button
                                                    onClick={handleDownload}
                                                    variant="outline"
                                                    className="hidden items-center gap-2 border-[var(--wwf-secondry)] font-semibold text-[var(--wwf-secondry)] transition-all hover:bg-[var(--wwf-secondry)] hover:text-white md:flex"
                                                >
                                                    <Download className="size-4" />
                                                    Download Map
                                                </Button>
                                            )}
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                    {detailContent?.article_description && (
                        <HtmlContent html={detailContent?.article_description} className="space-y-4 [&_iframe]:w-full [&_img]:w-full" />
                    )}
                    {mapImage && (
                        <div className="mt-6 flex items-center justify-center md:hidden">
                            {!isAuthenticated ? (
                                /* If not logged in, show the Login Modal */
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className="flex items-center gap-2 border-[var(--wwf-secondry)] font-semibold text-[var(--wwf-secondry)] transition-all hover:bg-[var(--wwf-secondry)] hover:text-white"
                                        >
                                            <Download className="size-4" />
                                            Download Map
                                        </Button>
                                    </DialogTrigger>
                                    <LoginModal />
                                </Dialog>
                            ) : (
                                /* If logged in, trigger the download directly */
                                <Button
                                    onClick={handleDownload}
                                    variant="outline"
                                    className="flex items-center gap-2 border-[var(--wwf-secondry)] font-semibold text-[var(--wwf-secondry)] transition-all hover:bg-[var(--wwf-secondry)] hover:text-white"
                                >
                                    <Download className="size-4" />
                                    Download Map
                                </Button>
                            )}
                        </div>
                    )}
                </div>
            </section>
            <section className="pb-16 md:pb-28">
                <div className="mx-auto max-w-7xl px-4 lg:px-3">
                    <div className="mb-8 flex flex-col md:flex-row md:items-center">
                        <h4 className="relative font-wwf text-3xl font-medium md:text-[2.4rem]">Related Maps</h4>
                        <img src="/images/arrow.png" alt="" loading="lazy" className="hidden h-18 rotate-[-9deg] lg:block" />
                        <p className="mt-2 md:mt-0 md:ml-8 md:max-w-prose">
                            Discover courses on sustainability, climate change, and environmental management to build skills for a greener future.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
                        {relatedContent?.map((map: any) => (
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
                        ))}
                    </div>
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
    const containerRef = useRef<HTMLDivElement>(null);
    const innerRef = useRef<HTMLDivElement>(null);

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

    const handleEnter = useCallback(() => {
        const inner = innerRef.current;
        if (!inner) return;
        const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;
        inner.style.transform = `rotateX(${Math.abs(maxTilt)}deg) rotateY(0deg)`;
    }, [maxTilt]);

    const reset = useCallback(() => {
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
                {/* 🔥 Only this part tilts */}
                <Link href={`/resource/${type}/${alias}`} className="h-full w-full">
                    <div
                        ref={innerRef}
                        className="relative transform-gpu overflow-hidden rounded-lg transition-transform duration-500 ease-out group-hover:shadow-xl"
                        style={{ transformStyle: 'preserve-3d' }}
                    >
                        <img
                            src={imageSrc}
                            alt={imageAlt}
                            className="aspect-square w-full rounded-lg object-cover"
                            draggable={false}
                            referrerPolicy="no-referrer"
                        />
                        {/* <button
            onClick={() =>
              handleBookmarkClick({ resourceId: id, thirdAlias: alias })
            }
            disabled={isBookmarked || saveBookmark.isPending}
            className={cn("z-1 absolute top-2 right-2 cursor-pointer bg-white hover:bg-[var(--wwf-secondry)] hover:text-white transition-all duration-300 shadow-md custom-border-slate-200 size-8 rounded-md flex items-center justify-center", isBookmarked && "bg-[var(--wwf-secondry)] text-white")}
          >
            <Bookmark
              className={cn(
                "size-4 transition-all",
                isBookmarked && "fill-current text-white"
              )}
            />
          </button> */}
                        <BookmarkButton
                            isBookmarked={isBookmarked}
                            onBookmark={() => handleBookmarkClick({ resourceId: id, thirdAlias: alias })}
                            className="absolute top-2 right-2 z-1"
                        />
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
                            <MapPin className="mr-1 mb-1 inline size-4 md:size-5" />
                            {title}
                        </h3>
                    </Link>

                    {/* <Button
            variant="ghost"
            size="sm"
            className={cn(
              "gap-2 transition-colors cursor-pointer text-black",
              (isLiked || saveLike.isPending) && "pointer-events-none"
            )}
            onClick={handleLike}
            aria-disabled={isLiked || saveLike.isPending}
          >
            <Heart
              className={cn(
                "h-4 w-4 transition-transform duration-300",
                isLiked
                  ? "fill-red-500 stroke-red-500 scale-110"
                  : "stroke-gray-700"
              )}
            />
            <span className="text-sm font-medium">{likes}</span>
          </Button> */}
                    <LikeButton isLiked={isLiked} likes={likes} onLike={handleLike} />
                </div>
            </div>
        </div>
    );
}

Stories.layout = (page: React.ReactNode) => <AppLayout children={page} />;
