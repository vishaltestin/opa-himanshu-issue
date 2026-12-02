import { Button } from '@/components/ui/button';
import { Download, Heart } from 'lucide-react';
import { useRef } from 'react';

import Footer from '@/components/Footer';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { Skeleton } from '@/components/ui/skeleton';
import { useContentByAlias, useResource } from '@/hooks/useContent';
import { useLikes } from '@/hooks/useLikes';
import AppLayout from '@/layout/AppLayout';
import { VITE_APP_URL } from '@/lib/app-url';
import { getTextFromHtml } from '@/lib/getTextFromHtml';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import { Head, usePage } from '@inertiajs/react';
import { toast } from 'sonner';

type ListingPageProps = {
    type: string;
};

export default function Resources() {
    const { user } = useAuthStore();
    const sectionRef = useRef<HTMLDivElement>(null);

    const { type } = usePage<ListingPageProps>().props;

    const { data } = useContentByAlias(type);

    const content = data?.ContentData;

    const { data: listData, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, status } = useResource(content?.id as string);

    // const listDataContent = listData?.ContentData;
    const listDataContent = listData?.pages ? listData.pages.flatMap((page) => page.ContentData || []) : [];

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault(); // 👈 prevent default anchor navigation
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };
    return (
        <>
            <Head title="Green Day Guides | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />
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

            <section className="scroll-mt-28 px-4 pt-8 pb-16 md:pb-28" ref={sectionRef} id="target">
                <div className="mx-auto max-w-7xl">
                    <div className="flex w-full items-start justify-between gap-6">
                        <div className="flex justify-center text-center md:flex-row md:items-center md:text-start">
                            <p className="md:text-lg">{getTextFromHtml(content?.article_description)}</p>
                        </div>
                    </div>
                    <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 md:grid-cols-4">
                        {isLoading ? (
                            Array.from({ length: 8 }).map((_, i) => (
                                <div className="group relative flex h-full flex-col rounded-xl border border-slate-300 bg-white p-2 transition-all duration-300">
                                    {/* Image Area Skeleton (Aspect 1:1) */}
                                    <div className="relative mb-4 aspect-square overflow-hidden rounded-t-lg border border-gray-300">
                                        <Skeleton className="h-full w-full rounded-none" />

                                        {/* Floating Download Button Placeholder (Bottom-right) */}
                                        <div className="absolute right-4 bottom-4">
                                            <Skeleton className="h-14 w-14 rounded-full" />
                                        </div>
                                    </div>

                                    {/* Title & Action Area */}
                                    <div className="flex w-full flex-grow items-start justify-between gap-4 px-2 pb-2">
                                        {/* Resource Title Placeholder */}
                                        <div className="flex-grow space-y-2">
                                            <Skeleton className="h-5 w-full" />
                                            <Skeleton className="h-5 w-2/3" />
                                        </div>

                                        {/* Like Button Placeholder */}
                                        <div className="flex-shrink-0">
                                            <Skeleton className="h-8 w-14 rounded-full" />
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <>
                                {listDataContent?.map((resource: any) => {
                                    return (
                                        <div
                                            key={resource.id}
                                            className="group relative flex h-full flex-col rounded-xl border border-slate-300 bg-white p-2 shadow-lg transition-all duration-300 hover:bg-gray-50 hover:shadow-xl"
                                        >
                                            {/* Image Aspect 1:1 */}
                                            <a
                                                href={`${VITE_APP_URL}/${resource?.file}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="h-full w-full"
                                            >
                                                <div className="relative mb-4 aspect-square overflow-hidden rounded-t-lg border border-gray-300 transition-colors duration-300">
                                                    <img
                                                        src={resource.img}
                                                        alt={resource.title}
                                                        referrerPolicy="no-referrer"
                                                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                                    />
                                                    <span className="pointer-events-none absolute right-4 bottom-4 z-20 flex h-14 w-14 translate-y-8 items-center justify-center rounded-full bg-[var(--wwf-secondry)] p-3.5 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-[var(--wwf-primary)]">
                                                        <Download className="h-8 w-8" />
                                                    </span>
                                                </div>
                                            </a>

                                            {/* Title Area */}
                                            <div className="flex w-full flex-grow justify-between px-2 pb-2">
                                                <a href={`${VITE_APP_URL}/${resource?.file}`} target="_blank" rel="noopener noreferrer">
                                                    <p className="text-xl leading-none font-semibold tracking-tight transition-colors group-hover:text-[var(--wwf-primary)]">
                                                        {resource.title}
                                                    </p>
                                                </a>
                                                <LikeButton item={resource} type={type} userId={user?.id} />
                                            </div>
                                        </div>
                                    );
                                })}
                            </>
                        )}
                    </div>
                </div>
                {/* <div className="flex justify-center mt-12">
                    <Button
                        variant='orgOutline'
                        size='lg2'
                        className='rounded-lg'
                    >
                        <Loader className='size-5 mt-1' /> Load More
                    </Button>
                </div> */}
                {hasNextPage && !isLoading && (
                    <div className="mt-14 flex justify-center sm:mt-20">
                        <Button onClick={() => fetchNextPage()} disabled={isFetchingNextPage} variant="orgOutline" size="lg2">
                            {isFetchingNextPage ? 'Loading...' : 'Load More'}
                        </Button>
                    </div>
                )}
            </section>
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

Resources.layout = (page: React.ReactNode) => <AppLayout children={page} />;
