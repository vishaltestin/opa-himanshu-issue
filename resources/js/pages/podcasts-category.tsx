import Footer from '@/components/Footer';

import { Head, Link, usePage } from '@inertiajs/react';
import { useRef } from 'react';

import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { BookmarkButton } from '@/components/like-bookmark/BookmarkButton';
import { LikeButton } from '@/components/like-bookmark/LikeButton';
import { PodcastSkeleton } from '@/components/skeletons/PodcastSkeleton';
import { Button } from '@/components/ui/button';
import { useBookmarks } from '@/hooks/useBookmark';
import { useContent, useResource } from '@/hooks/useContent';
import { useLikes } from '@/hooks/useLikes';
import AppLayout from '@/layout/AppLayout';
import { useAuthStore } from '@/store/authStore';
import { SaveForLaterButtonProps } from '@/types/bookmark';
import { toast } from 'sonner';

export default function Stories() {
    const { user } = useAuthStore();
    const sectionRef = useRef<HTMLDivElement>(null);

    const { category } = usePage().props;

    const { data } = useContent(category as string);

    const content = data?.ContentData;

    // const { data: listData } = useResource(content?.mid as string);
    const { data: listData, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, status } = useResource(content?.mid as string);

    const listDataContent = listData?.pages ? listData.pages.flatMap((page) => page.ContentData || []) : [];

    const { bookmarkedSet, saveBookmark, makeBookmarkKey } = useBookmarks(user?.id);

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault(); // 👈 prevent default anchor navigation
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    return (
        <>
            <Head>
                <title>{content?.metatitle}</title>
                <meta name="description" content={content?.metadescription} />
            </Head>
            {/* <HeaderStudent /> */}
            {/* <div className='w-full pt-14 border-b pb-8 bg-[#F7F8FA] relative overflow-hidden'>
        <div className="absolute h-full w-max top-0 left-0">
          <img className="h-full" src="/images/course-banner-bg-2.png" alt="" />
        </div>
        <div className='max-w-7xl mx-auto px-4'>
          <div className="flex flex-wrap items-center">
            <div className="w-full md:w-6/12 md:px-3 flex flex-col text-center md:text-start items-center md:items-start">
              <p className="mb-2 inline-flex items-center rounded-sm bg-[var(--wwf-secondry)] px-2 py-0.5 text-sm font-semibold tracking-[3px] text-white sm:text-[15px]">
                Resource <CircleArrowUp strokeWidth={2} className="ms-1 size-4.5 rotate-45" />
              </p>
              <h1 className='font-wwf text-3xl md:text-5xl mb-4'>
                {highlightText(content?.sub_title, content?.title)}
              </h1>

              <p className='sm:text-lg md:text-xl mb-4 md:mb-8 md:pr-12'>{content?.introtext}</p>
              <Button2 onClick={handleScroll} variant='secondary' className='md:pt-[0.6rem] md:pb-[0.6rem] md:px-6'>Browse Podcasts</Button2>
            </div>
            <div className='hidden md:block md::w-5/12 px-3 py-2 mt-8 md:mt-0'>
              <div className="w-full flex items-center justify-center lg:justify-end lg:relative z-[1]">
                <img className='h-60 lg:h-84' src="/images/p-bg.png" alt="" />
              </div>
              <img src="/images/globe.gif" alt="" className="absolute top-1/2 -translate-y-1/2 pointer-events-none -right-40 lg:-translate-y-0 lg:-top-10 lg:right-24 opacity-15 text-transparent mix-blend-plus-lighter lg:w-[40%] scale-75" />
              <img src="/images/p-bg-4.png" alt="" className="absolute top-[60%] lg:top-[42%] right-[3%] pointer-events-none w-10 duration-1000 z-[2] zoom-in-out" />
              <img src="/images/p-bg-5.png" alt="" className="absolute top-[40%] right-auto left-6 lg:left-auto pointer-events-none lg:top-[15%] lg:right-[22%] w-12 animate-bounce duration-1000 z-[2]" />
              <div className="absolute bottom-[15%] right-[13rem] z-[2]">
                <div className="audio-control">
                  <div className="waveform">
                    {Array.from({ length: 50 }).map((_, i) => {
                      const height = Math.floor(Math.random() * 35) + 10;
                      const delay = (i % 7) * 0.1;
                      return (
                        <div
                          key={i}
                          className="wave-bar"
                          style={{
                            height: `${height}px`,
                            animationDelay: `${delay}s`,
                          }}
                        ></div>
                      );
                    })}
                  </div>
                </div>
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
                buttonText="Browse Podcasts"
            />
            <section className="px-4 pt-8 pb-16 md:pb-28">
                <div className="mx-auto max-w-7xl">
                    <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
                        <div
                            className="absolute top-1/2 -left-36 -z-[1] w-[26rem] max-w-full -translate-y-1/2 overflow-hidden rounded-full opacity-20 mix-blend-multiply"
                            style={{ background: 'radial-gradient(50% 50%,#fff0 0,#fff 100%)' }}
                        >
                            <img className="h-auto max-w-full text-transparent opacity-100 mix-blend-lighten" src="/images/dot-shape.gif" alt="" />
                        </div>
                        {isLoading ? (
                            Array.from({ length: 8 }).map((_, i) => <PodcastSkeleton key={i} />)
                        ) : (
                            <>
                                {listDataContent?.map((item: any) => (
                                    <PodcastCard
                                        key={item.id}
                                        id={String(item.id)}
                                        title={item.title}
                                        img={item.img}
                                        alias={item.alias}
                                        sub_title={item.sub_title}
                                        type="podcasts"
                                        tags={item.tags}
                                        userId={user?.id}
                                        bookmarkedSet={bookmarkedSet}
                                    />
                                ))}
                            </>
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

interface PodcastCardProps {
    id: string;
    title: string;
    img: string;
    alias: string;
    type: string;
    className?: string;
    sub_title: string;
    tags?: string;
    userId?: number;
    bookmarkedSet: Set<string>;
}

export function PodcastCard({ id, title, img, alias, type, tags, className, sub_title, userId, bookmarkedSet }: PodcastCardProps) {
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
        <div className="group relative flex flex-col items-start gap-2 rounded-2xl p-4 transition-all duration-300 hover:bg-[#F7F8FA]">
            <div className="custom-border-slate-200 relative w-full overflow-hidden rounded-2xl bg-white">
                <Link href={`/resource/podcasts/${alias}`} className="h-full w-full">
                    <img
                        referrerPolicy="no-referrer"
                        className="aspect-square w-full rounded-2xl object-fill transition-all duration-300 group-hover:scale-105"
                        src={img}
                        alt=""
                    />
                </Link>
                <div className="pointer-events-none absolute inset-0 z-5 bg-white/20 opacity-0 transition-all duration-500 group-hover:opacity-100" />
                <Link
                    href={`/resource/podcasts/${alias}`}
                    className="absolute right-4 bottom-4 z-20 flex h-14 w-14 translate-y-8 items-center justify-center rounded-full bg-[var(--wwf-secondry)] p-3.5 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-[var(--wwf-primary)]"
                >
                    <svg
                        width="512"
                        height="512"
                        x="0"
                        y="0"
                        viewBox="0 0 682.667 682.667"
                        xmlSpace="preserve"
                        className="h-full w-full object-contain"
                    >
                        <g>
                            <defs>
                                <clipPath id="a" clipPathUnits="userSpaceOnUse">
                                    <path d="M0 512h512V0H0Z" fill="#ffffff" opacity="1" data-original="#ffffff"></path>
                                </clipPath>
                            </defs>
                            <g clip-path="url(#a)" transform="matrix(1.33333 0 0 -1.33333 0 682.667)">
                                <path
                                    d="M0 0h160"
                                    style={{
                                        strokeWidth: 40,
                                        strokeLinecap: 'round',
                                        strokeLinejoin: 'round',
                                        strokeMiterlimit: 10,
                                        strokeDasharray: 'none',
                                        strokeOpacity: 1,
                                    }}
                                    transform="translate(176 20.036)"
                                    fill="none"
                                    stroke="#ffffff"
                                    stroke-width="40"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-miterlimit="10"
                                    stroke-dasharray="none"
                                    stroke-opacity=""
                                    data-original="#ffffff"
                                    opacity="1"
                                    className=""
                                ></path>
                                <path
                                    d="M0 0v-72"
                                    style={{
                                        strokeWidth: 40,
                                        strokeLinecap: 'round',
                                        strokeLinejoin: 'round',
                                        strokeMiterlimit: 10,
                                        strokeDasharray: 'none',
                                        strokeOpacity: 1,
                                    }}
                                    transform="translate(256 92.036)"
                                    fill="none"
                                    stroke="#ffffff"
                                    stroke-width="40"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-miterlimit="10"
                                    stroke-dasharray="none"
                                    stroke-opacity=""
                                    data-original="#ffffff"
                                    opacity="1"
                                    className=""
                                ></path>
                                <path
                                    d="M0 0c0-88.223-71.777-160-160-160S-320-88.223-320 0"
                                    style={{
                                        strokeWidth: 40,
                                        strokeLinecap: 'round',
                                        strokeLinejoin: 'round',
                                        strokeMiterlimit: 10,
                                        strokeDasharray: 'none',
                                        strokeOpacity: 1,
                                    }}
                                    transform="translate(416 252.036)"
                                    fill="none"
                                    stroke="#ffffff"
                                    stroke-width="40"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-miterlimit="10"
                                    stroke-dasharray="none"
                                    stroke-opacity=""
                                    data-original="#ffffff"
                                    opacity="1"
                                    className=""
                                ></path>
                                <path
                                    d="M0 0c-44.183 0-80 35.817-80 80v160c0 44.183 35.817 80 80 80s80-35.817 80-80V80C80 35.817 44.183 0 0 0Z"
                                    style={{
                                        strokeWidth: 40,
                                        strokeLinecap: 'round',
                                        strokeLinejoin: 'round',
                                        strokeMiterlimit: 10,
                                        strokeDasharray: 'none',
                                        strokeOpacity: 1,
                                    }}
                                    transform="translate(256 172.036)"
                                    fill="none"
                                    stroke="#ffffff"
                                    stroke-width="40"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-miterlimit="10"
                                    stroke-dasharray="none"
                                    stroke-opacity=""
                                    data-original="#ffffff"
                                    opacity="1"
                                    className=""
                                ></path>
                                <path
                                    d="M0 0v40"
                                    style={{
                                        strokeWidth: 40,
                                        strokeLinecap: 'round',
                                        strokeLinejoin: 'round',
                                        strokeMiterlimit: 10,
                                        strokeDasharray: 'none',
                                        strokeOpacity: 1,
                                    }}
                                    transform="translate(96 332.036)"
                                    fill="none"
                                    stroke="#ffffff"
                                    stroke-width="40"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-miterlimit="10"
                                    stroke-dasharray="none"
                                    stroke-opacity=""
                                    data-original="#ffffff"
                                    opacity="1"
                                    className=""
                                ></path>
                                <path
                                    d="M0 0v120"
                                    style={{
                                        strokeWidth: 40,
                                        strokeLinecap: 'round',
                                        strokeLinejoin: 'round',
                                        strokeMiterlimit: 10,
                                        strokeDasharray: 'none',
                                        strokeOpacity: 1,
                                    }}
                                    transform="translate(20 292.036)"
                                    fill="none"
                                    stroke="#ffffff"
                                    stroke-width="40"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-miterlimit="10"
                                    stroke-dasharray="none"
                                    stroke-opacity=""
                                    data-original="#ffffff"
                                    opacity="1"
                                    className=""
                                ></path>
                                <path
                                    d="M0 0v40"
                                    style={{
                                        strokeWidth: 40,
                                        strokeLinecap: 'round',
                                        strokeLinejoin: 'round',
                                        strokeMiterlimit: 10,
                                        strokeDasharray: 'none',
                                        strokeOpacity: 1,
                                    }}
                                    transform="translate(416 332.036)"
                                    fill="none"
                                    stroke="#ffffff"
                                    stroke-width="40"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-miterlimit="10"
                                    stroke-dasharray="none"
                                    stroke-opacity=""
                                    data-original="#ffffff"
                                    opacity="1"
                                    className=""
                                ></path>
                                <path
                                    d="M0 0v120"
                                    style={{
                                        strokeWidth: 40,
                                        strokeLinecap: 'round',
                                        strokeLinejoin: 'round',
                                        strokeMiterlimit: 10,
                                        strokeDasharray: 'none',
                                        strokeOpacity: 1,
                                    }}
                                    transform="translate(492 292.036)"
                                    fill="none"
                                    stroke="#ffffff"
                                    stroke-width="40"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-miterlimit="10"
                                    stroke-dasharray="none"
                                    stroke-opacity=""
                                    data-original="#ffffff"
                                    opacity="1"
                                    className=""
                                ></path>
                            </g>
                        </g>
                    </svg>
                </Link>
                <BookmarkButton
                    isBookmarked={isBookmarked}
                    onBookmark={() => handleBookmarkClick({ resourceId: id, thirdAlias: alias })}
                    className="absolute top-2 right-2 z-10 shadow-md"
                />
            </div>
            <div className="w-full">
                <div className="flex w-full items-start justify-between">
                    <span className="text-md font-semibold text-gray-800">{sub_title}</span>
                    <LikeButton
                        isLiked={isLiked}
                        likes={likes}
                        onLike={handleLike}
                        className={isLiked || saveLike.isPending ? 'pointer-events-none' : ''}
                    />
                </div>
                <Link href={`/resource/podcasts/${alias}`}>
                    <h4 className="mt-2 text-xl font-semibold hover:text-[var(--wwf-secondry)]">{title}</h4>
                </Link>
            </div>
        </div>
    );
}

Stories.layout = (page: React.ReactNode) => <AppLayout children={page} />;
