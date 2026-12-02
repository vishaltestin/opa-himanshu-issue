import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Head, Link, usePage } from '@inertiajs/react';
import { CircleArrowUp, ListFilter } from 'lucide-react';
import { useRef, useState } from 'react';

import { BookmarkButton } from '@/components/like-bookmark/BookmarkButton';
import { LikeButton } from '@/components/like-bookmark/LikeButton';
import { ResourceFilterSearch } from '@/components/search/ResourceFilterSearch';
import { BookCardSkeleton } from '@/components/skeletons/BookSkeleton';
import { useBookmarks } from '@/hooks/useBookmark';
import { useContentByAlias, useResource } from '@/hooks/useContent';
import { useLikes } from '@/hooks/useLikes';
import { useResourceFilters } from '@/hooks/useResourecFilters';
import AppLayout from '@/layout/AppLayout';
import { getTextFromHtml } from '@/lib/getTextFromHtml';
import { useAuthStore } from '@/store/authStore';
import { toast } from 'sonner';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import Button2 from '@/components/Button';
import { highlightText } from '@/components/HighlightText';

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

type ListingPageProps = {
    type: string;
};

export default function Stories() {
    const [openItem, setOpenItem] = useState<string | undefined>(undefined);
    const { user } = useAuthStore();
    const sectionRef = useRef<HTMLDivElement>(null);

    const { type } = usePage<ListingPageProps>().props;

    const { data } = useContentByAlias(type);

    const content = data?.ContentData;

    const { data: listData, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, status } = useResource(content?.id as string);

    // const listDataContent = listData?.ContentData;
    const listDataContent = listData?.pages ? listData.pages.flatMap((page) => page.ContentData || []) : [];

    // console.log("list", listDataContent)

    const { filters, setFilters, filteredData } = useResourceFilters(listDataContent);

    const { bookmarkedSet } = useBookmarks(user?.id);

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault(); // 👈 prevent default anchor navigation
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    return (
        <>
            <Head title="Stories | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />
            {/* <HeaderStudent /> */}
            <div className='w-full pt-14 border-b pb-8 bg-[#F7F8FA] relative overflow-hidden'>
        <div className="absolute h-full w-max top-0 left-0">
          <img className="h-full" src="/images/course-banner-bg-2.png" alt="" />
        </div>
        <div className='max-w-7xl mx-auto px-4'>
          <div className="flex flex-wrap items-center">
            <div className="w-full md:w-6/12 md:px-3 flex flex-col text-center md:text-start items-center md:items-start">
              <p className="mb-2 inline-flex items-center rounded-sm bg-[var(--wwf-secondry)] px-2 py-0.5 text-sm font-semibold tracking-[3px] text-white sm:text-[15px]">
                Resource <CircleArrowUp strokeWidth={2} className="ms-1 size-4.5 rotate-45" />
              </p>
              <h1 className='font-wwf text-3xl md:max-w-[28ch] md:text-[54px] leading-14 mb-4'>
                {highlightText(content?.sub_title, content?.title)}
              </h1>

              <p className='sm:text-lg md:text-xl mb-4 md:mb-8 md:pr-12'>{content?.introtext}</p>
              {/* <Button2 onClick={handleScroll} variant='secondary' className='md:pt-[0.6rem] md:pb-[0.6rem] md:px-6'>Browse Stories</Button2> */}
            </div>
            <div className='hidden md:block md:w-6/12 px-3 py-2'>
              <div className="banner">
                <div className="slider" style={{ "--quantity": 16 } as React.CSSProperties}>
                  <div className="item" style={{ "--position": 1 } as React.CSSProperties}><img src="/images/story-1.png" alt="" /></div>
                  <div className="item" style={{ "--position": 2 } as React.CSSProperties}><img src="/images/story-2.png" alt="" /></div>
                  <div className="item" style={{ "--position": 3 } as React.CSSProperties}><img src="/images/story-3.png" alt="" /></div>
                  <div className="item" style={{ "--position": 4 } as React.CSSProperties}><img src="/images/story-4.png" alt="" /></div>
                  <div className="item" style={{ "--position": 5 } as React.CSSProperties}><img src="/images/story-5.png" alt="" /></div>
                  <div className="item" style={{ "--position": 6 } as React.CSSProperties}><img src="/images/story-6.png" alt="" /></div>
                  <div className="item" style={{ "--position": 7 } as React.CSSProperties}><img src="/images/story-7.png" alt="" /></div>
                  <div className="item" style={{ "--position": 8 } as React.CSSProperties}><img src="/images/story-8.png" alt="" /></div>
                  <div className="item" style={{ "--position": 9 } as React.CSSProperties}><img src="/images/story-9.png" alt="" /></div>
                  <div className="item" style={{ "--position": 10 } as React.CSSProperties}><img src="/images/story-10.png" alt="" /></div>
                  <div className="item" style={{ "--position": 11 } as React.CSSProperties}><img src="/images/story-11.png" alt="" /></div>
                  <div className="item" style={{ "--position": 12 } as React.CSSProperties}><img src="/images/story-12.png" alt="" /></div>
                  <div className="item" style={{ "--position": 13 } as React.CSSProperties}><img src="/images/story-13.png" alt="" /></div>
                  <div className="item" style={{ "--position": 14 } as React.CSSProperties}><img src="/images/story-14.png" alt="" /></div>
                  <div className="item" style={{ "--position": 15 } as React.CSSProperties}><img src="/images/story-15.png" alt="" /></div>
                  <div className="item" style={{ "--position": 16 } as React.CSSProperties}><img src="/images/story-16.png" alt="" /></div>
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

            <section className="w-full scroll-mt-28 overflow-hidden pt-8 pb-16 md:pb-28" ref={sectionRef} id="target">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="flex w-full flex-col items-center justify-between gap-8 text-center sm:flex-row sm:gap-12 sm:text-start">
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
                    {/* <ResourceFilterSearch openItem={openItem} setOpenItem={setOpenItem} /> */}
                    <ResourceFilterSearch filters={filters} setFilters={setFilters} openItem={openItem} setOpenItem={setOpenItem} />
                    <section aria-label="Book grid" className="pt-4">
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                            {isLoading ? (
                                Array.from({ length: 8 }).map((_, i) => <BookCardSkeleton key={i} />)
                            ) : filteredData.length > 0 ? (
                                filteredData.map((book: any) => (
                                    <BookCard
                                        key={book.id}
                                        id={String(book.id)}
                                        title={book.title}
                                        img={book.img}
                                        alias={book.alias}
                                        type={type}
                                        tags={book.tags}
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
                    </section>
                </div>
            </section>
            <Footer />
        </>
    );
}

type SaveForLaterButtonProps = {
    resourceId: string;
    thirdAlias: string;
};

export function BookCard({ id, title, img, alias, type, tags, className, userId, bookmarkedSet }: BookCardProps) {
    // const [likes, setLikes] = useState(initialLikes ?? 0);

    // const [isLiked, setIsLiked] = useState(initialLiked);
    // const [feedbackDialogOpen, setFeedbackDialogOpen] = useState(false);
    // const [feedback, setFeedback] = useState("");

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
                            <div className="flex flex-wrap justify-center gap-2">
                                {tags
                                    ?.split(',')
                                    .map((tag: string) => tag.trim())
                                    .slice(0, 3)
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
