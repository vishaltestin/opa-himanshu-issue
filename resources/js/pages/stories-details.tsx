import Footer from '@/components/Footer';

import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Head, Link, usePage } from '@inertiajs/react';
import { useRef } from 'react';

import { highlightText } from '@/components/HighlightText';
import { BookmarkButton } from '@/components/like-bookmark/BookmarkButton';
import { LikeButton } from '@/components/like-bookmark/LikeButton';
import { ShareButton } from '@/components/like-bookmark/ShareButton';
import { useBookmarks } from '@/hooks/useBookmark';
import { useContentByAlias, useResource, useResourceByAlias } from '@/hooks/useContent';
import { useLikes } from '@/hooks/useLikes';
import AppLayout from '@/layout/AppLayout';
import { VITE_APP_URL } from '@/lib/app-url';
import { useAuthStore } from '@/store/authStore';
import { SaveForLaterButtonProps } from '@/types/bookmark';
import { CircleArrowUp } from 'lucide-react';
import { toast } from 'sonner';

interface ResourceItem {
    id: number;
    title: string;
    img: string;
    alias: string;
    tags: string;
}

interface BookCardProps {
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
            <div className="relative w-full overflow-hidden border-b bg-[#F7F8FA] pt-14 pb-8">
                <div className="absolute top-0 left-0 h-full w-max">
                    <img className="h-full" src="/images/course-banner-bg-2.png" alt="" />
                </div>
                <div className="mx-auto max-w-7xl px-4">
                    <div className="flex flex-wrap items-center">
                        <div className="flex w-full flex-col items-center text-center md:w-6/12 md:items-start md:px-3 md:text-start">
                            <p className="mb-2 inline-flex items-center rounded-sm bg-[var(--wwf-secondry)] px-2 py-0.5 text-sm font-semibold tracking-[3px] text-white sm:text-[15px]">
                                Resource <CircleArrowUp strokeWidth={2} className="ms-1 size-4.5 rotate-45" />
                            </p>
                            <h1 className="mb-4 font-wwf text-3xl leading-14 md:max-w-[28ch] md:text-[54px]">
                                {highlightText(content?.sub_title, content?.title)}
                            </h1>

                            <p className="mb-4 sm:text-lg md:mb-8 md:pr-12 md:text-xl">{content?.introtext}</p>
                            {/* <Button2 onClick={handleScroll} variant='secondary' className='md:pt-[0.6rem] md:pb-[0.6rem] md:px-6'>Browse Stories</Button2> */}
                        </div>
                        <div className="hidden px-3 py-2 md:block md:w-6/12">
                            <div className="banner">
                                <div className="slider" style={{ '--quantity': 16 } as React.CSSProperties}>
                                    <div className="item" style={{ '--position': 1 } as React.CSSProperties}>
                                        <img src="/images/story-1.png" alt="" />
                                    </div>
                                    <div className="item" style={{ '--position': 2 } as React.CSSProperties}>
                                        <img src="/images/story-2.png" alt="" />
                                    </div>
                                    <div className="item" style={{ '--position': 3 } as React.CSSProperties}>
                                        <img src="/images/story-3.png" alt="" />
                                    </div>
                                    <div className="item" style={{ '--position': 4 } as React.CSSProperties}>
                                        <img src="/images/story-4.png" alt="" />
                                    </div>
                                    <div className="item" style={{ '--position': 5 } as React.CSSProperties}>
                                        <img src="/images/story-5.png" alt="" />
                                    </div>
                                    <div className="item" style={{ '--position': 6 } as React.CSSProperties}>
                                        <img src="/images/story-6.png" alt="" />
                                    </div>
                                    <div className="item" style={{ '--position': 7 } as React.CSSProperties}>
                                        <img src="/images/story-7.png" alt="" />
                                    </div>
                                    <div className="item" style={{ '--position': 8 } as React.CSSProperties}>
                                        <img src="/images/story-8.png" alt="" />
                                    </div>
                                    <div className="item" style={{ '--position': 9 } as React.CSSProperties}>
                                        <img src="/images/story-9.png" alt="" />
                                    </div>
                                    <div className="item" style={{ '--position': 10 } as React.CSSProperties}>
                                        <img src="/images/story-10.png" alt="" />
                                    </div>
                                    <div className="item" style={{ '--position': 11 } as React.CSSProperties}>
                                        <img src="/images/story-11.png" alt="" />
                                    </div>
                                    <div className="item" style={{ '--position': 12 } as React.CSSProperties}>
                                        <img src="/images/story-12.png" alt="" />
                                    </div>
                                    <div className="item" style={{ '--position': 13 } as React.CSSProperties}>
                                        <img src="/images/story-13.png" alt="" />
                                    </div>
                                    <div className="item" style={{ '--position': 14 } as React.CSSProperties}>
                                        <img src="/images/story-14.png" alt="" />
                                    </div>
                                    <div className="item" style={{ '--position': 15 } as React.CSSProperties}>
                                        <img src="/images/story-15.png" alt="" />
                                    </div>
                                    <div className="item" style={{ '--position': 16 } as React.CSSProperties}>
                                        <img src="/images/story-16.png" alt="" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* <BannerStyleTwo
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage="/images/Resources-04.webp"
                buttonText="Browse Stories"
            /> */}

            <section className="scroll-mt-28 pt-8 pb-16 lg:pb-28" ref={sectionRef} id="target">
                <div className="mx-auto max-w-7xl px-4 lg:px-3">
                    <div className="flex w-full items-center justify-between gap-6">
                        <div className="mb-10 w-full md:mb-12">
                            <div className="flex w-full flex-col items-start justify-between sm:flex-row">
                                <div className="flex flex-col">
                                    <h2 className="mb-2 flex-shrink-0 font-wwf text-3xl leading-snug font-normal md:mb-4 md:text-4xl md:leading-[1.3] lg:text-5xl">
                                        {detailContent?.title}
                                    </h2>
                                    <p>{detailContent?.introtext}</p>
                                </div>
                                <div className="mt-4 flex items-center gap-4 sm:mt-2 md:mt-4">
                                    <BookmarkButton isBookmarked={isBookmarked} onBookmark={handleBookmark} />

                                    <LikeButton isLiked={isLiked} likes={likes} onLike={handleLike} />

                                    <ShareButton title={detailContent?.title} text={detailContent?.introtext} url={shareUrl} />
                                </div>
                            </div>
                            {/* <p>{detailContent?.introtext}</p> */}
                        </div>
                    </div>
                    <div>
                        {detailContent?.file && (
                            // <object
                            //     key={detailContent.file}
                            //     className="h-[400px] border sm:h-[600px] md:h-[800px]"
                            //     data={`${VITE_APP_URL}/${detailContent.file}`}
                            //     type="application/pdf"
                            //     width="100%"
                            // >
                            //     <p>
                            //         Your browser does not support PDFs.
                            //         <a href={`${VITE_APP_URL}/${detailContent.file}`}>Download the PDF</a>.
                            //     </p>
                            // </object>
                            <iframe
                                key={detailContent.file}
                                className="h-[400px] w-full border sm:h-[600px] md:h-[800px]"
                                src={`https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(`${VITE_APP_URL}/${detailContent.file}`)}`}
                                title="PDF Viewer"
                            />
                        )}
                    </div>
                </div>
            </section>
            <section className="pb-16 md:pb-28">
                <div className="mx-auto max-w-7xl px-4 lg:px-3">
                    <div className="mb-8 flex flex-col md:flex-row md:items-center">
                        <h4 className="relative font-wwf text-3xl font-medium md:text-[2.4rem]">Related Stories</h4>
                        {/* <p className="text-lg text-black text-center max-w-prose"></p> */}
                        <img src="/images/arrow.png" alt="" loading="lazy" className="hidden h-18 rotate-[-9deg] lg:block" />
                        <p className="mt-2 md:mt-0 md:ml-8 md:max-w-prose">
                            Discover courses on sustainability, climate change, and environmental management to build skills for a greener future.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4">
                        {/* {relatedContent?.map((book: any) => (
              <Card
                className="group overflow-hidden border-border gap-2 bg-card transition-all duration-300 py-0"
              >
                <div className="relative aspect-square overflow-hidden flex justify-center items-center bg-[#F7F8FA]">
                  <div className="w-full h-72">
                    <Link href={`/resource/${type}/${book.alias}`} className="w-full h-full block">
                      <img
                        src={book.img || "/placeholder.svg"}
                        alt={book.title}
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105 rounded-lg"
                      />
                    </Link>
                    <Link href={`/resource/${type}/${book.alias}`}
                      className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white rounded-lg bg-[var(--wwf-secondry)] hover:bg-[var(--wwf-primary)] font-semibold text-lg px-6 py-2 w-[80%] text-center translate-y-10 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      Explore
                    </Link>
                  </div>
                </div>

                <div className="space-y-4 px-5 py-2 flex flex-1 flex-col justify-between">
                  <div className="flex flex-col items-center gap-4">
                    <Link href={`/resource/${type}/${book.alias}`} className="flex items-start text-center gap-1">
                      <h3 className="hover:text-red-500 transition-all font-sans text-lg font-semibold leading-tight line-clamp-2">
                        {book.title}
                      </h3>
                    </Link>
                    {book.tags && (
                      <div className="flex flex-wrap gap-2">
                        {book.tags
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
                  </div>
                </div>
              </Card>
            ))} */}
                        {relatedContent?.map((book: any) => (
                            <BookCard
                                key={book.id}
                                id={String(book.id)}
                                title={book.title}
                                img={book.img}
                                alias={book.alias}
                                type={type as string}
                                tags={book.tags}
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

export function BookCard({ id, title, img, alias, type, tags, className, userId, bookmarkedSet }: BookCardProps) {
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
        <>
            <Card className={cn('group gap-2 overflow-hidden border-border bg-card py-0 transition-all duration-300', className)}>
                {/* Book Cover */}
                <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-[#F7F8FA]">
                    <div className="h-72 w-full py-5.5">
                        <Link href={`/resource/${type}/${alias}`} className="block h-full w-full">
                            <img
                                src={img || '/placeholder.svg'}
                                alt={title}
                                referrerPolicy="no-referrer"
                                className="h-full w-full rounded-lg object-contain transition-transform duration-500 group-hover:scale-105"
                            />
                        </Link>
                        <Link
                            href={`/resource/${type}/${alias}`}
                            className="absolute bottom-4 left-1/2 w-[80%] -translate-x-1/2 translate-y-10 rounded-lg bg-[var(--wwf-secondry)] px-6 py-2 text-center text-lg font-semibold text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-[var(--wwf-primary)]"
                        >
                            Explore
                        </Link>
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
                            className="absolute top-2 right-2 shadow-md"
                        />
                    </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between space-y-4 px-5 py-2">
                    <div className="flex flex-col items-center gap-4">
                        {/* Title & Author */}
                        <Link href={`/resource/${type}/${alias}`} className="flex items-start gap-1 text-center">
                            <h3 className="line-clamp-2 font-sans text-lg leading-tight font-semibold transition-all hover:text-red-500">{title}</h3>
                        </Link>

                        {/* Tags */}
                        {tags && tags.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {tags
                                    ?.split(',')
                                    .map((tag: string) => tag.trim())
                                    .map((tag: string) => (
                                        <Badge key={tag} variant="outline" className="rounded-md px-2.5 py-0.5 text-xs font-medium">
                                            {tag}
                                        </Badge>
                                    ))}
                            </div>
                        )}
                        {/* ✅ Like button */}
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
                        <LikeButton
                            isLiked={isLiked}
                            likes={likes}
                            onLike={handleLike}
                            className={isLiked || saveLike.isPending ? 'pointer-events-none' : ''}
                        />
                    </div>
                </div>
            </Card>
        </>
    );
}

Stories.layout = (page: React.ReactNode) => <AppLayout children={page} />;
