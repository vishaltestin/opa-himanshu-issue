import Footer from '@/components/Footer';

import Button2 from '@/components/Button';
import { Badge } from '@/components/ui/badge';
import { Head, Link, usePage } from '@inertiajs/react';
import { CalendarDays } from 'lucide-react';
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
import { format } from 'date-fns';
import { toast } from 'sonner';

export default function NatureNuggetsDetail() {
    const { user } = useAuthStore();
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
                            <div className="flex w-full flex-col items-start justify-between gap-8 sm:flex-row">
                                <h2 className="mb-2 font-wwf text-3xl leading-snug font-normal md:mb-4 md:text-4xl md:leading-[1.3] lg:text-5xl">
                                    {detailContent?.title}
                                </h2>
                                <div className="mt-4 flex items-center gap-4 sm:mt-2 md:mt-4">
                                    <BookmarkButton isBookmarked={isBookmarked} onBookmark={handleBookmark} />

                                    <LikeButton isLiked={isLiked} likes={likes} onLike={handleLike} />

                                    <ShareButton title={detailContent?.title} text={detailContent?.introtext} url={shareUrl} />
                                </div>
                            </div>
                        </div>
                    </div>
                    {detailContent?.article_description && (
                        <HtmlContent
                            html={detailContent?.article_description}
                            className="html-content mx-auto max-w-5xl space-y-4 [&_img]:mx-auto [&_img]:mb-6 [&_img]:rounded-lg [&_table]:table-fixed"
                        />
                    )}
                </div>
            </section>
            <section className="pb-16 md:pb-28">
                <div className="mx-auto max-w-7xl px-4 lg:px-3">
                    <div className="mb-8 flex flex-col md:flex-row md:items-center">
                        <h4 className="relative font-wwf text-3xl font-medium md:text-[2.4rem]">Related Nuggets</h4>
                        <img src="/images/arrow.png" alt="" loading="lazy" className="hidden h-18 rotate-[-9deg] lg:block" />
                        <p className="mt-2 md:mt-0 md:ml-8 md:max-w-prose">
                            Discover courses on sustainability, climate change, and environmental management to build skills for a greener future.
                        </p>
                    </div>
                    <div className="space-y-8">
                        {relatedContent?.map((item: any) => (
                            <RelatedNuggetItem
                                key={item.id}
                                id={String(item.id)}
                                title={item.title}
                                img={item.img}
                                date={item.dates}
                                introtext={item.introtext}
                                alias={item.alias}
                                type={type as string}
                                tags={item.tags}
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

type RelatedNuggetItemProps = {
    id: string;
    title: string;
    img: string;
    alias: string;
    type: string;
    className?: string;
    date?: string;
    introtext?: string;
    tags?: string;
    userId?: number;
    bookmarkedSet: Set<string>;
};

function RelatedNuggetItem({ id, title, img, alias, type, tags, className, date, introtext, userId, bookmarkedSet }: RelatedNuggetItemProps) {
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
        <div className="w-full">
            <div className="group flex flex-col gap-4 md:flex-row md:gap-10">
                {/* Image */}
                <div className="relative aspect-video overflow-hidden rounded-lg md:h-50">
                    <Link href={`/resource/${type}/${alias}`} className="h-full w-full">
                        <img
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-fill transition-all duration-300 group-hover:scale-105"
                            src={img}
                            alt={title}
                        />
                    </Link>

                    <BookmarkButton
                        isBookmarked={isBookmarked}
                        onBookmark={() => handleBookmarkClick({ resourceId: id, thirdAlias: alias })}
                        className="absolute top-2 right-2 z-10"
                    />
                </div>

                {/* Content */}
                <div className="flex-1 space-y-3">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-[var(--wwf-secondry)]">
                            <CalendarDays className="mr-1 inline size-4" /> {format(date, 'dd MMMM yyyy')}
                        </p>

                        <div className="block md:hidden">
                            <LikeButton isLiked={isLiked} likes={likes} onLike={handleLike} />
                        </div>
                    </div>
                    <Link href={`/resource/${type}/${alias}`}>
                        <h3 className="text-xl font-semibold transition hover:text-[var(--wwf-secondry)]">{title}</h3>
                    </Link>

                    <p className="line-clamp-2 text-gray-800">{introtext}</p>

                    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                        <div className="hidden space-y-3 sm:block">
                            {tags && (
                                <div className="flex flex-wrap gap-2">
                                    {tags.split(',').map((tag: string) => (
                                        <Badge key={tag} variant="outline" className="text-xs">
                                            {tag.trim()}
                                        </Badge>
                                    ))}
                                </div>
                            )}

                            <div className="hidden md:block">
                                <LikeButton isLiked={isLiked} likes={likes} onLike={handleLike} />
                            </div>
                        </div>

                        <Button2 linkType="Link" href={`/resource/${type}/${alias}`} variant="secondary" className="mt-2 text-lg sm:mt-0">
                            Learn More
                        </Button2>
                    </div>
                </div>
            </div>

            <div className="mt-6 h-[1px] w-full bg-gray-200" />
        </div>
    );
}

NatureNuggetsDetail.layout = (page: React.ReactNode) => <AppLayout children={page} />;
