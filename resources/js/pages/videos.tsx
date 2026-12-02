import { Bookmark, Heart, ListFilter, Pause, Play, PlayIcon } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import PulseButton from '@/components/PlayButton';
import { Button } from '@/components/ui/button';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { motion } from 'motion/react';

import Footer from '@/components/Footer';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { VideoFilterSearch } from '@/components/search/VideoFilterSearch';
import { VideoListSkeleton, VideoTabSkeleton } from '@/components/skeletons/VideoSkeleton';
import { makeBookmarkKey, useBookmarks } from '@/hooks/useBookmark';
import { useContentByAlias, useResource } from '@/hooks/useContent';
import { useLikes } from '@/hooks/useLikes';
import { useVideoFilters } from '@/hooks/useResourecFilters';
import AppLayout from '@/layout/AppLayout';
import { getTextFromHtml } from '@/lib/getTextFromHtml';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import { SaveForLaterButtonProps } from '@/types/bookmark';
import { Head, Link, usePage } from '@inertiajs/react';
import { toast } from 'sonner';

const TAB_DURATION = 6000;

type ListingPageProps = {
    type: string;
};

export default function Video() {
    const [activeTab, setActiveTab] = useState<string | null>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const [progress, setProgress] = useState(0);
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);
    const [currentPlayingTab, setCurrentPlayingTab] = useState<string | null>(null);

    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const tabsListRef = useRef<HTMLDivElement>(null);
    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const startTimeRef = useRef<number>(Date.now());
    const remainingTimeRef = useRef<number>(TAB_DURATION);

    const [openItem, setOpenItem] = useState<string | undefined>(undefined);
    const sectionRef = useRef<HTMLDivElement>(null);
    const [feedbackDialogOpen, setFeedbackDialogOpen] = useState(false);
    const [feedback, setFeedback] = useState('');
    const { user } = useAuthStore();
    const { type } = usePage<ListingPageProps>().props;

    const { data } = useContentByAlias(type);
    const content = data?.ContentData;
    const { data: listData, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, status } = useResource(content?.id as string);

    // const listDataContent = listData?.ContentData;
    const listDataContent = listData?.pages ? listData.pages.flatMap((page) => page.ContentData || []) : [];

    const topVideos = listDataContent?.slice(0, 6) ?? [];
    const otherVideos = listDataContent ?? [];

    const { filters, setFilters, filteredData } = useVideoFilters(otherVideos);

    const { bookmarkedSet, saveBookmark } = useBookmarks(user?.id);

    const handleBookmarkClick = ({ resourceId, thirdAlias }: SaveForLaterButtonProps) => {
        if (!user?.id) {
            toast.error('Please login to save resources');
            return;
        }

        saveBookmark.mutate({
            user_id: String(user?.id),
            resource_id: resourceId,
            second_alias: type,
            third_alias: thirdAlias,
        });
    };

    // --- FIX 1: Normalize Initial Tab Setup ---
    useEffect(() => {
        if (topVideos.length && !activeTab) {
            setActiveTab(String(topVideos[0].id));
        }
    }, [topVideos, activeTab]);

    const handleSubmitFeedback = () => {
        setFeedbackDialogOpen(false);
        setFeedback('');
    };

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    const checkScrollButtons = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            setCanScrollLeft(scrollLeft > 0);
            setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
        }
    };

    const getNextTab = useCallback(() => {
        if (!topVideos.length || !activeTab) return null;
        const currentIndex = topVideos.findIndex((v: any) => String(v.id) === activeTab);
        const nextIndex = (currentIndex + 1) % topVideos.length;
        return String(topVideos[nextIndex].id);
    }, [activeTab, topVideos]);

    // --- FIX 2: Optimized Timer Logic ---
    const startTimer = useCallback(() => {
        if (isVideoPlaying) return;

        if (timerRef.current) clearInterval(timerRef.current);

        startTimeRef.current = Date.now() - (progress / 100) * TAB_DURATION;

        timerRef.current = setInterval(() => {
            const elapsed = Date.now() - startTimeRef.current;
            const newProgress = (elapsed / TAB_DURATION) * 100;

            if (newProgress >= 100) {
                setProgress(0);
                const nextTab = getNextTab();
                if (nextTab) setActiveTab(nextTab);
                startTimeRef.current = Date.now();
            } else {
                setProgress(newProgress);
            }
        }, 50);
    }, [isVideoPlaying, getNextTab, progress]);

    const resetTimer = useCallback(() => {
        if (timerRef.current) clearInterval(timerRef.current);
        setProgress(0);
    }, []);

    const handleTabChange = (value: string) => {
        resetTimer();
        setIsVideoPlaying(false);
        setCurrentPlayingTab(null);
        setActiveTab(value);
    };

    // --- FIX 3: Robust Video Handlers ---
    const handlePlayVideo = (tabId: string) => {
        resetTimer();
        setActiveTab(tabId); // Ensure active tab matches what's playing
        setIsVideoPlaying(true);
        setCurrentPlayingTab(tabId);
    };

    const handleCloseVideo = () => {
        setIsVideoPlaying(false);
        setCurrentPlayingTab(null);
    };

    const togglePlayPause = () => {
        setIsVideoPlaying(!isVideoPlaying);
    };

    const getYoutubeVideoId = (url: string) => {
        if (!url) return null;

        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;

        const match = url.match(regExp);

        return match && match[2].length === 11 ? match[2] : null;
    };

    // --- FIX 4: Correct URL Formatting for YouTube ---
    const getEmbedUrl = (url: string) => {
        if (!url) return '';

        // Regular expression to extract the 11-character YouTube video ID
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        const videoId = match && match[2].length === 11 ? match[2] : null;

        if (videoId) {
            // Construct the correct embed URL with autoplay and related videos disabled
            return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&mute=1`;
        }

        // Fallback in case the URL is already an embed link or something else
        return url;
    };

    const getYoutubeThumbnail = (url: string) => {
        const videoId = getYoutubeVideoId(url);

        if (videoId) {
            return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
        }

        return '/dummy-thumbnail.jpg';
    };
    const getYoutubeThumbnailSmall = (url: string) => {
        const videoId = getYoutubeVideoId(url);

        if (videoId) {
            return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
        }

        return '/dummy-thumbnail.jpg';
    };

    useEffect(() => {
        const container = scrollContainerRef.current;
        if (container) {
            checkScrollButtons();
            container.addEventListener('scroll', checkScrollButtons);
            return () => container.removeEventListener('scroll', checkScrollButtons);
        }
    }, []);

    useEffect(() => {
        if (!activeTab || isVideoPlaying) {
            if (timerRef.current) clearInterval(timerRef.current);
            return;
        }
        startTimer();
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [activeTab, isVideoPlaying, startTimer]);

    return (
        <>
            <Head title="Videos | One Planet Academy | WWF-India" />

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
                buttonText="Browse Videos"
            />

            <div className="mx-auto max-w-7xl scroll-mt-16" ref={sectionRef} id="target">
                <div className="relative bg-white px-4 pt-8 pb-16 md:pt-16 md:pb-28">
                    <div className="mb-4 flex items-center justify-between md:mb-2">
                        <div className="flex flex-shrink-0 items-center">
                            <h2 className="font-wwf text-3xl md:mb-8 md:text-4xl lg:text-5xl">Latest Videos</h2>
                        </div>
                        <button
                            className="flex size-10 flex-shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--wwf-primary)] text-[var(--wwf-primary)] transition-all duration-300 hover:bg-[var(--wwf-primary)] hover:text-white sm:size-12 md:size-14"
                            onClick={togglePlayPause}
                        >
                            {isVideoPlaying ? <Pause className="size-5 md:size-6" /> : <PlayIcon className="size-5 md:size-6" />}
                        </button>
                    </div>
                    {isLoading ? (
                        <VideoTabSkeleton />
                    ) : (
                        <Tabs value={activeTab ?? undefined} onValueChange={handleTabChange} className="grid w-full gap-4 md:grid-cols-4">
                            <div className="md:col-span-3">
                                {topVideos?.map((tab: any) => (
                                    <TabsContent key={tab.id} value={String(tab.id)} className="mt-0 w-full">
                                        <motion.div
                                            initial={{ x: 20 }}
                                            animate={{ x: 0 }}
                                            transition={{ duration: 0.8 }}
                                            className="relative z-10 overflow-hidden rounded-xl"
                                        >
                                            <div className="relative w-full">
                                                {isVideoPlaying && currentPlayingTab === String(tab.id) ? (
                                                    <>
                                                        <iframe
                                                            width="100%"
                                                            src={getEmbedUrl(tab.video)}
                                                            className="aspect-video h-auto w-full object-cover"
                                                            title={`Trailer: ${tab.title}`}
                                                            frameBorder="0"
                                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                            allowFullScreen
                                                            referrerPolicy="strict-origin-when-cross-origin"
                                                        ></iframe>
                                                        <button
                                                            onClick={handleCloseVideo}
                                                            className="absolute top-4 right-4 z-20 flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/80 text-black transition-all hover:scale-110 sm:size-10 md:size-12"
                                                        >
                                                            <Pause className="h-7 w-7" />
                                                        </button>
                                                    </>
                                                ) : (
                                                    <div className="group relative">
                                                        <img
                                                            referrerPolicy="no-referrer"
                                                            src={tab.img || getYoutubeThumbnail(tab.video)}
                                                            alt={tab.title}
                                                            className="aspect-video h-auto w-full rounded-xl object-cover"
                                                        />
                                                        <div className="absolute inset-0 rounded-xl bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                                        <button
                                                            onClick={() => handlePlayVideo(String(tab.id))}
                                                            className="group absolute right-8 bottom-8 flex cursor-pointer items-center justify-center"
                                                        >
                                                            <div className="flex size-10 items-center justify-center rounded-full bg-white/90 transition-all duration-300 group-hover:scale-110 hover:bg-white sm:size-12 md:size-16">
                                                                <Play className="size-4 text-black sm:size-6" />
                                                            </div>
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </motion.div>
                                    </TabsContent>
                                ))}
                            </div>

                            <div className="flex items-center md:col-span-1">
                                <div ref={scrollContainerRef} className="w-full" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                                    <TabsList
                                        ref={tabsListRef}
                                        className="grid h-full w-full items-center justify-start gap-2 rounded-none bg-transparent p-0 sm:grid-cols-2 sm:gap-4 md:grid-cols-1 md:gap-0"
                                    >
                                        {topVideos?.map((tab: any) => {
                                            const tabIdStr = String(tab.id);
                                            const isActive = activeTab === tabIdStr;
                                            const isPlaying = isVideoPlaying && currentPlayingTab === tabIdStr;

                                            return (
                                                <div key={tab.id} className="relative w-full">
                                                    <TabsTrigger
                                                        value={tabIdStr}
                                                        className="text-md relative z-10 mx-1 inline-flex w-full cursor-pointer items-center justify-start gap-3 overflow-hidden rounded-xl p-1.5 font-semibold whitespace-normal transition-all data-[state=active]:bg-gray-100 md:p-2.5"
                                                    >
                                                        <div className="relative aspect-video h-12 flex-shrink-0 sm:h-16">
                                                            <img
                                                                referrerPolicy="no-referrer"
                                                                src={tab.img || getYoutubeThumbnail(tab.video)}
                                                                className="h-full w-full rounded-sm object-cover"
                                                                alt=""
                                                            />
                                                            <span className="absolute top-1/2 left-1/2 flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--wwf-secondry)]">
                                                                <Play className="size-3 text-white" />
                                                            </span>
                                                        </div>
                                                        <span className="line-clamp-2 text-start text-sm leading-4 sm:text-[15px]">{tab.title}</span>

                                                        {isActive && !isPlaying && (
                                                            <div
                                                                className="absolute inset-0 -z-10 h-full bg-gray-200 transition-all duration-75 ease-initial"
                                                                style={{ width: `${progress}%` }}
                                                            />
                                                        )}
                                                        {isPlaying && <div className="absolute inset-0 -z-10 h-full bg-green-50" />}
                                                    </TabsTrigger>
                                                </div>
                                            );
                                        })}
                                    </TabsList>
                                </div>
                            </div>
                        </Tabs>
                    )}
                </div>
            </div>

            {/* <div className="pb-28">
                <div className="max-w-7xl mx-auto">
                    <div className="flex w-full gap-6 justify-between items-center">
                        <div className="flex flex-col md:flex-row md:items-center">
                            <h2 className="text-5xl font-wwf">Other Videos</h2>
                            <img src="/images/arrow.png" alt="" className="hidden h-16 rotate-[-9deg] lg:block" />
                            <p className="max-w-prose md:mt-0 md:ml-8">{getTextFromHtml(content?.article_description)}</p>
                        </div>
                        <div className='flex items-center gap-3 p-1 border rounded-full custom-border-primary border-[var(--wwf-primary)] group cursor-pointer' onClick={() => setOpenItem(openItem === "item-1" ? undefined : "item-1")}>
                            <Button variant="grn" className='pb-0 rounded-full py-4 px-4 h-12 w-12 group-hover:bg-[var(--wwf-primary)]/80'><ListFilter /></Button>
                            <span className='font-medium text-gray-800 pr-3'>Refine by Filter</span>
                        </div>
                    </div> */}
            <div className="pb-16 lg:pb-28">
                <div className="mx-auto max-w-7xl px-4 lg:px-3">
                    <div className="flex w-full flex-col items-center justify-between gap-8 text-center md:flex-row md:gap-0 md:text-start">
                        <div className="flex flex-col gap-4 md:shrink-0 md:flex-row md:items-center md:gap-0">
                            <h2 className="font-wwf text-3xl md:text-4xl lg:text-5xl">Other Videos</h2>
                            <img src="/images/arrow.png" alt="" className="hidden h-16 rotate-[-9deg] md:block" />
                            <p className="md:ml-8 md:max-w-prose">{getTextFromHtml(content?.article_description)}</p>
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

                    <VideoFilterSearch filters={filters} setFilters={setFilters} openItem={openItem} setOpenItem={setOpenItem} />

                    <div className="grid grid-cols-1 gap-6 gap-y-10 pt-4 sm:grid-cols-2 md:grid-cols-3 md:gap-0 md:space-y-12 md:gap-y-0">
                        {isLoading ? (
                            Array.from({ length: 8 }).map((_, i) => <VideoListSkeleton key={i} />)
                        ) : filteredData.length > 0 ? (
                            filteredData.map((video: any) => {
                                const bookmarkKey = makeBookmarkKey(type, video.alias);
                                const isBookmarked = bookmarkedSet.has(bookmarkKey);
                                return (
                                    <div key={video.id} className="w-full md:px-4">
                                        <div className="group flex flex-col items-start gap-4">
                                            <div className="relative flex w-full items-center justify-center">
                                                <Link href={`/resource/${type}/${video.alias}`} className="h-full w-full">
                                                    <img
                                                        referrerPolicy="no-referrer"
                                                        className="aspect-video w-full rounded-lg object-cover md:aspect-auto md:h-56"
                                                        src={video.img || getYoutubeThumbnailSmall(video.video)}
                                                        alt=""
                                                    />
                                                    <PulseButton buttonType="Button" />
                                                </Link>
                                                <button
                                                    onClick={() => handleBookmarkClick({ resourceId: video.id, thirdAlias: video.alias })}
                                                    disabled={isBookmarked || saveBookmark.isPending}
                                                    className={cn(
                                                        'custom-border-slate-200 absolute top-2 right-2 z-1 flex size-8 cursor-pointer items-center justify-center rounded-md bg-white shadow-md transition-all duration-300 hover:bg-[var(--wwf-secondry)] hover:text-white',
                                                        isBookmarked && 'bg-[var(--wwf-secondry)] text-white',
                                                    )}
                                                >
                                                    <Bookmark className={cn('size-4 transition-all', isBookmarked && 'fill-current text-white')} />
                                                </button>
                                                <span className="absolute right-3 bottom-3">
                                                    <LikeButton item={video} type={type} userId={user?.id} />
                                                </span>
                                            </div>
                                            <div className="flex w-full gap-3">
                                                <div className="size-9 flex-shrink-0 overflow-hidden rounded-full border md:size-10">
                                                    <img src="/images/WWF_Logo.jpg" alt="" />
                                                </div>
                                                <Link
                                                    href={`/resource/${type}/${video.alias}`}
                                                    className="cursor-pointer font-wwf text-xl transition-all hover:text-[var(--wwf-secondry)] md:text-2xl"
                                                >
                                                    {video.title}
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <p className="col-span-full py-20 text-center text-gray-500">No resources found matching your criteria.</p>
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
                {/* <div className="flex justify-center mt-10">
                    <Button variant='orgOutline' size='lg2' className='rounded-lg'><Loader className='size-5 mt-1' /> Load More</Button>
                </div> */}
            </div>
            <Footer />
        </>
    );
}

type LikeButtonProps = {
    item: any;
    type: string;
    userId?: number;
};

function LikeButton({ item, type, userId }: LikeButtonProps) {
    const { likedSet, getLikeCount, saveLike, makeLikeKey } = useLikes(userId);

    const likeKey = makeLikeKey(type, item.alias);
    const isLiked = likedSet.has(likeKey);

    const { data: likes = 0 } = getLikeCount(String(item.id));

    const handleLike = () => {
        if (!userId) {
            toast.error('Please login to like');
            return;
        }

        if (isLiked || saveLike.isPending) return; // 🚫 no dislike

        saveLike.mutate({
            user_id: String(userId),
            resource_id: String(item.id),
            second_alias: type,
            third_alias: item.alias,
        });
    };

    return (
        <Button variant="ghost" size="sm" className="cursor-pointer gap-2 bg-white text-black transition-colors" onClick={handleLike}>
            <Heart className={cn('h-4 w-4 transition-all', isLiked ? 'scale-110 fill-red-500 stroke-red-500' : 'stroke-gray-700')} />
            <span className="text-sm font-medium">{likes}</span>
        </Button>
    );
}

Video.layout = (page: React.ReactNode) => <AppLayout children={page} />;
