import { Button } from '@/components/ui/button';
import { Bookmark, Heart } from 'lucide-react';
import { useRef, useState } from 'react';

import Footer from '@/components/Footer';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { useBookmarks } from '@/hooks/useBookmark';
import { useContentByAlias, useResource } from '@/hooks/useContent';
import { useResourceFilters } from '@/hooks/useResourecFilters';
import AppLayout from '@/layout/AppLayout';
import { getTextFromHtml } from '@/lib/getTextFromHtml';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import { SaveForLaterButtonProps } from '@/types/bookmark';
import { Head, usePage } from '@inertiajs/react';
import { toast } from 'sonner';
import { HtmlContent } from '@/components/HtmlContent';

type ListingPageProps = {
    type: string;
};

export default function Games() {
    const [openItem, setOpenItem] = useState<string | undefined>(undefined);
    const { user } = useAuthStore();
    const sectionRef = useRef<HTMLDivElement>(null);

    const { type } = usePage<ListingPageProps>().props;

    const { data } = useContentByAlias(type);

    const content = data?.ContentData;

    const { data: listData, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, status } = useResource(content?.id as string);

    // const listDataContent = listData?.ContentData;
    const listDataContent = listData?.pages ? listData.pages.flatMap((page) => page.ContentData || []) : [];

    const { filters, setFilters, filteredData } = useResourceFilters(listDataContent);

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

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault(); // 👈 prevent default anchor navigation
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    return (
        <>
            <Head title="Build Your Own Lepi Garden | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />

            <BannerStyleTwo
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Browse Games"
            />

            <section className="w-full scroll-mt-28 overflow-hidden pt-8 pb-16 md:pb-28" ref={sectionRef} id="target">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="flex w-full flex-col items-center justify-between gap-8 text-center md:flex-row md:gap-12 md:text-start">
                        <div className="flex">
                            <p className="md:text-lg">{getTextFromHtml(content?.article_description)}</p>
                        </div>
                    </div>
                </div>
                <div className="mx-auto max-w-7xl px-4 lg:px-3 pt-10 lg:pt-16">
                    {content?.article_description && (
                        <HtmlContent html={content?.article_description} className="w-full space-y-4 [&_iframe]:mx-auto [&_iframe]:w-full" />
                    )}
                </div>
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

Games.layout = (page: React.ReactNode) => <AppLayout children={page} />;
