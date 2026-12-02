import Button2 from '@/components/Button';
import { AlertCircle, SearchX } from 'lucide-react';
import React, { useRef } from 'react';

import { Button } from '@/components/ui/button';
import { Head, Link } from '@inertiajs/react';

import Footer from '@/components/Footer';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { useContentByAlias } from '@/hooks/useContent';
import AppLayout from '@/layout/AppLayout';
import axios from '@/lib/api';
import { getTextFromHtml } from '@/lib/getTextFromHtml';
import { useQuery } from '@tanstack/react-query';

type PageProps = {
    query?: string;
};

type SearchItem = {
    id: number;
    title: string;
    introtext: string;
    img: string;
    img1: string;
    item_alias: string;
    menu_alias: string | null;
    parent_alias: string | null;
    source: 'content' | 'resource';
    has_external_url: number;
    external_url: string | null;
};

function buildSearchUrl(item: SearchItem) {
    if (item.has_external_url === 1 && item.external_url) {
        return item.external_url;
    }

    const { source, parent_alias, menu_alias, item_alias } = item;

    // ---------- CONTENT ----------
    if (source === 'content') {
        // course listing page
        if ((parent_alias === null || parent_alias === 'courses') && item_alias !== 'resources') {
            return `/${item_alias}`;
        }

        // course detail page
        if (parent_alias && parent_alias !== 'resources' && parent_alias !== 'podcasts') {
            return `/${parent_alias}/${menu_alias}`;
        }

        // resources root
        if (item_alias === 'resources' && parent_alias === null) {
            return `/resources`;
        }

        // resource listing
        if (parent_alias === 'resources') {
            return `/resource/${menu_alias}`;
        }

        // podcast category
        if (parent_alias === 'podcasts') {
            return `/resource/podcast/${menu_alias}`;
        }
    }

    // ---------- RESOURCE (detail) ----------
    if (source === 'resource') {
        // normal resource detail
        if (parent_alias === 'resources') {
            return `/resource/${menu_alias}/${item_alias}`;
        }

        // podcast episode
        if (parent_alias === 'podcasts') {
            return `/resource/podcasts/${item_alias}`;
        }
    }

    return `/${item_alias}`;
}

export default function NatureNuggets() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const { data } = useContentByAlias('nature-nuggets');
    const params = new URLSearchParams(window.location.search);
    const query = params.get('query') || '';

    const content = data?.ContentData;

    // const {
    //     data: searchData,
    //     isLoading,
    //     isError,
    //     refetch,
    //     isFetching
    // } = useQuery({
    //     queryKey: ["search", query],
    //     queryFn: async () => {
    //         const res = await axios.post("/search", {
    //             search: query,
    //         });

    //         return res.data;
    //     },
    //     enabled: Boolean(query),
    //     placeholderData: (previousData) => previousData,
    // });
    const {
        data: searchData,
        isLoading,
        isError,
        refetch,
        isFetching,
    } = useQuery({
        queryKey: ['search', query],
        queryFn: async () => {
            const res = await axios.post('/search', { search: query });
            return res.data;
        },
        enabled: Boolean(query),
    });

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    // if (!query) return <div className="p-6">Type something to search</div>;
    // if (isLoading) return <div className="p-6">Loading...</div>;
    // if (isError) return <div className="p-6">Error loading results</div>;

    const results = searchData?.Data ?? searchData;

    // console.log('results', results);

    return (
        <>
            <Head title="Search | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />
            {/* <HeaderStudent /> */}
            {/* <div className='w-full border-b bg-[#EFf1FE] relative overflow-hidden'>

                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-200/30 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-indigo-200/30 rounded-full blur-3xl pointer-events-none"></div>

                <div className='max-w-full mx-auto relative'>
                    <div className="flex flex-wrap items-center">
                        <div className="order-2 md:order-1 lg:w-1/2 px-3 py-8 md:py-0 flex flex-col text-center md:text-start items-center md:items-start md:pl-28 relative z-4">
                            <span className='py-1 px-4 rounded-full bg-[var(--wwf-secondry)]/20 text-[var(--wwf-secondry)] font-semibold text-sm mb-1'>Our Search</span>
                            <h1 className='font-wwf text-3xl md:text-5xl mb-4'>
                               Search for <span className='text-[var(--wwf-primary)]'>Nature</span>
                            </h1>
                            <p className='md:text-xl mb-4 md:mb-8 md:pr-12'>Search our platform to quickly access the information you need.</p>
                            <Button2 onClick={handleScroll} variant='secondary' className='md:pt-[0.6rem] md:pb-[0.6rem] md:px-6'>Explore</Button2>
                        </div>
                        <div className='order-1 md:order-2 w-full lg:w-1/2'>
                            <div className="intro-banner-img w-full h-56 md:max-h-108 md:h-108 overflow-hidden flex items-center">
                                <img
                                    height={475}
                                    src={content?.img1}
                                    loading='lazy'
                                    className='h-full w-full object-cover object-center'
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div> */}

            {/* <BannerStyleOne
                title="Search for Nature"
                tag="Our Search"
                subTitle="Search for Nature"
                introtext="Search our platform to quickly access the information you need."
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Explore"
            /> */}

            <BannerStyleTwo
                title="Search for Nature"
                tag="Our Resources"
                subTitle="Search for Nature"
                introtext="Search our platform to quickly access the information you need."
                handleScroll={handleScroll}
                bannerImage="/images/Resources-04.webp"
                buttonText="Explore"
            />

            <div className="scroll-mt-28 pt-8 pb-16 lg:pb-28" ref={sectionRef} id="target">
                <div className="mx-auto max-w-7xl px-4 lg:px-3">
                    <div className="flex w-full items-start justify-between md:items-center">
                        <div className="flex flex-col gap-2 md:shrink-0 md:flex-row md:items-center lg:gap-0">
                            <h2 className="font-wwf text-3xl sm:text-4xl lg:text-5xl">Search Results</h2>
                            <img src="images/arrow.png" alt="" className="hidden h-16 rotate-[-9deg] lg:block" />
                            <p className="max-w-prose md:ml-8">Results that match what you’re looking for.</p>
                        </div>

                        {/* <div className='flex items-center shrink-0 gap-3 p-1 custom-border-primary border rounded-full border-[var(--wwf-primary)] group cursor-pointer select-none' onClick={() => setOpenItem(openItem === "item-1" ? undefined : "item-1")}>
                            <Button variant="grn" className='pb-0 rounded-full py-4 px-4 h-12 w-12 group-hover:bg-[var(--wwf-primary)]/80'>
                                <ListFilter />
                            </Button>
                            <span className='font-medium text-gray-800 pr-3 hidden md:inline'>Refine by Filter</span>
                        </div> */}
                    </div>
                    {/* <ResourceFilterSearch openItem={openItem} setOpenItem={setOpenItem} /> */}
                    <div className="pt-4">
                        {!query && <div className="py-20 text-center text-xl text-gray-500">Please enter a keyword to start searching.</div>}

                        {isLoading && query && <SearchSkeleton />}

                        {isError && <ErrorState retry={() => (refetch as any)()} />}

                        {!isLoading && !isError && query && results.length === 0 && (
                            <EmptyState message="We couldn’t find a match—please try another search or check your spelling." />
                        )}
                        {!isLoading && !isError && results.length > 0 && (
                            <div className="space-y-8 pt-4">
                                {results.map((item: SearchItem) => {
                                    const url = buildSearchUrl(item);

                                    const isExternal = item.has_external_url === 1;

                                    // Dynamically choose between standard <a> or Inertia <Link>
                                    const LinkWrapper = isExternal ? 'a' : Link;
                                    const linkProps = isExternal ? { href: url, target: '_blank', rel: 'noopener noreferrer' } : { href: url };

                                    return (
                                        <div
                                            key={item.id}
                                            className="relative w-full pb-8 after:absolute after:right-0 after:bottom-0 after:left-0 after:h-px after:w-full after:bg-slate-200 after:content-['']"
                                        >
                                            <div className="group flex flex-col items-center gap-4 md:flex-row md:gap-10">
                                                <div className="relative aspect-video h-full w-full overflow-hidden rounded-lg md:h-50 ring ring-gray-200">
                                                    <LinkWrapper {...linkProps} className="block h-full w-full">
                                                        <img
                                                            referrerPolicy="no-referrer"
                                                            className="h-full w-full object-cover transition-all duration-300 group-hover:scale-105"
                                                            src={item.img || item.img1 || '/images/placeholder.png'}
                                                            alt={item.title}
                                                        />
                                                        <div className="pointer-events-none absolute inset-0 bg-white/20 opacity-0 transition-all duration-300 group-hover:opacity-100" />
                                                    </LinkWrapper>
                                                </div>
                                                <div className="flex-1 space-y-3 flex flex-col items-start w-full">
                                                    <LinkWrapper {...linkProps}>
                                                        <h3 className="cursor-pointer text-xl font-semibold capitalize transition-all duration-300 hover:text-[var(--wwf-secondry)]">
                                                            {item.title}
                                                        </h3>
                                                    </LinkWrapper>
                                                    {item.introtext !== '' && item.introtext !== null && (
                                                        <p className="line-clamp-2 text-gray-800">{getTextFromHtml(item.introtext)}</p>
                                                    )}
                                                    <div className="flex w-full flex-col items-start justify-between gap-8 md:flex-row md:items-center md:gap-0">
                                                        <Button2
                                                            linkType={isExternal ? 'a' : 'Link'}
                                                            href={url}
                                                            target={isExternal ? '_blank' : undefined}
                                                            variant="secondary"
                                                            className="text-xl lg:px-5 lg:py-2"
                                                        >
                                                            Explore
                                                        </Button2>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}

const SearchSkeleton = () => (
    <div className="animate-pulse space-y-8 pt-4">
        {[1, 2, 3].map((i) => (
            <div key={i} className="flex w-full flex-col gap-4 border-b border-slate-200 pb-8 md:flex-row md:gap-10">
                <div className="aspect-video w-full rounded-lg bg-slate-200 md:h-50 md:w-80" />
                <div className="flex-1 space-y-4">
                    <div className="h-6 w-3/4 rounded bg-slate-200" />
                    <div className="h-4 w-full rounded bg-slate-200" />
                    <div className="h-4 w-5/6 rounded bg-slate-200" />
                    <div className="mt-4 h-10 w-32 rounded bg-slate-200" />
                </div>
            </div>
        ))}
    </div>
);

const EmptyState = ({ message }: { message: string }) => (
    <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="mb-4 rounded-full bg-slate-100 p-6">
            <SearchX className="h-12 w-12 text-slate-400" />
        </div>
        <h3 className="mb-2 font-wwf text-2xl">No Results Found</h3>
        <p className="max-w-sm text-gray-600">{message}</p>
        <Button2 variant="secondary" className="mt-6" onClick={() => window.history.back()}>
            Go Back
        </Button2>
    </div>
);

const ErrorState = ({ retry }: { retry: () => void }) => (
    <div className="flex flex-col items-center justify-center py-20 text-center">
        <AlertCircle className="mb-4 h-12 w-12 text-red-500" />
        <h3 className="mb-2 font-wwf text-2xl">Something went wrong</h3>
        <p className="text-gray-600">We had trouble fetching the results.</p>
        <Button onClick={() => retry()} variant="outline" className="mt-4 border-[var(--wwf-primary)]">
            Retry Search
        </Button>
    </div>
);

NatureNuggets.layout = (page: React.ReactNode) => <AppLayout children={page} />;
