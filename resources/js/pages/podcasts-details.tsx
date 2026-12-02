import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

import { cn } from '@/lib/utils';
import { Head, usePage } from '@inertiajs/react';
import { Bookmark, Heart } from 'lucide-react';
import { useRef } from 'react';

import { HtmlContent } from '@/components/HtmlContent';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { ShareButton } from '@/components/like-bookmark/ShareButton';
import { useBookmarks } from '@/hooks/useBookmark';
import { useContentByAlias, useResource, useResourceByAlias } from '@/hooks/useContent';
import { useLikes } from '@/hooks/useLikes';
import AppLayout from '@/layout/AppLayout';
import { useAuthStore } from '@/store/authStore';
import { toast } from 'sonner';

interface ResourceItem {
    id: number;
    title: string;
    img: string;
    alias: string;
}

interface BookCardProps {
    id: string;
    title: string;
    img: string;
    alias: string;
    likes?: number;
    isLiked?: boolean;
    className?: string;
}

export default function Stories() {
    const { user } = useAuthStore();

    const sectionRef = useRef<HTMLDivElement>(null);

    const { type, alias, preview_token } = usePage<any>().props;

    const { data } = useContentByAlias(type as string);

    const content = data?.ContentData;

    const { data: listData } = useResource(content?.id as string);

    const listDataContent = listData?.ContentData;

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
            <section className="scroll-mt-28 pt-8 pb-16 lg:pb-28" ref={sectionRef} id="target">
                <div className="mx-auto max-w-7xl px-4 lg:px-3">
                    <div className="flex w-full items-center justify-between gap-6">
                        <div className="mb-6 w-full">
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
            {/* <section className='pb-28'>
        <div className="mx-auto max-w-7xl px-4 lg:px-3">
          <div className="flex flex-col md:flex-row md:items-center mb-8">
            <h4 className="font-wwf text-[2.4rem] font-medium relative">
              Related Games
            </h4>
            <img src="/images/arrow.png" alt="" loading="lazy" className="hidden h-18 rotate-[-9deg] lg:block" />
            <p className="mt-2 max-w-prose md:mt-0 md:ml-8">
              Discover courses on sustainability, climate change, and environmental management to build skills for a greener future.
            </p>
          </div>
          <div className="grid grid-cols-5 gap-8 pt-4 space-y-8 relative">
            {listDataContent?.map((game, index) => (
              <div key={index} className="w-full group cursor-pointer">
                <div className="relative w-full rounded-lg overflow-hidden">
                  <img className="w-full object-cover" src={game.img} alt="" />
                  <div className="absolute inset-0 bg-white/20 opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-300" />
                  <Link href={`/resource/${type}/${game.alias}`} className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white rounded-lg bg-[var(--wwf-secondry)] hover:bg-[var(--wwf-secondry-lt)] font-semibold text-lg px-6 py-2 w-[80%] text-center translate-y-10 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">Play</Link>
                </div>
                <div className="flex justify-between gap-3 mt-3">
                  <h3 className="font-wwf text-2xl hover:text-[var(--wwf-secondry)] transition-all duration-500">{game.title}</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-2 transition-colors cursor-pointer text-black"
                    onClick={() => like(game.id)}
                  >
                    <Heart
                      className={cn(
                        "h-4 w-4 transition-all",
                        isLiked(game.id)
                          ? "fill-red-500 stroke-0 scale-110"
                          : "stroke-gray-700"
                      )}
                    />
                    <span className="text-sm font-medium"> {getDemoLikes(game.id)}</span>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}
            <Footer />
        </>
    );
}

Stories.layout = (page: React.ReactNode) => <AppLayout children={page} />;
