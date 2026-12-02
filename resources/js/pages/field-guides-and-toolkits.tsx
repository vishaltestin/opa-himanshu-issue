import Footer from '@/components/Footer';

import { Head, Link, usePage } from '@inertiajs/react';
import { useRef } from 'react';

import Button from '@/components/Button';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { useContentByAlias } from '@/hooks/useContent';
import AppLayout from '@/layout/AppLayout';
import { getTextFromHtml } from '@/lib/getTextFromHtml';

type ListingPageProps = {
    type: string;
};

export default function Stories() {
    const sectionRef = useRef<HTMLDivElement>(null);

    const { type } = usePage<ListingPageProps>().props;

    const { data } = useContentByAlias(type);

    const content = data?.ContentData;

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    return (
        <>
            <Head title="Field Guides & Toolkits | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />
            {/* <HeaderStudent /> */}
            <BannerStyleTwo
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Explore"
            />

            <section className="w-full scroll-mt-28 overflow-hidden pt-8 pb-16 md:pb-28" ref={sectionRef} id="target">
                <div className="mx-auto max-w-6xl px-4">
                    {/* <h2 className="mb-4 text-center font-wwf text-2xl md:text-3xl leading-snug font-normal sm:text-4xl lg:text-6xl lg:leading-[1.3]">
                        Select Your Reality
                    </h2> */}
                    <p className="mb-12 text-center text-black sm:text-lg md:text-start md:text-xl">
                        {getTextFromHtml(content?.article_description)}
                    </p>
                    <div className="grid grid-cols-1 gap-8 md:gap-16 md:grid-cols-2 lg:grid-cols-2">
                        <div className="group flex flex-col items-start gap-4 rounded-2xl bg-white p-4 shadow-sm ring ring-border transition-all duration-300 hover:-translate-y-3 hover:shadow-md hover:ring-primary/50">
                            <Link
                                href="/resource/biodiversity-explorer"
                                className="relative aspect-video w-full flex-shrink-0 overflow-hidden rounded-xl bg-[var(--wwf-primary)]/10"
                            >
                                <img
                                    src="https://academy.wwfindia.org/photos/360-vr/BGG01.png"
                                    alt=""
                                    className="h-full w-full object-cover transition-all duration-300 group-hover:scale-105"
                                />
                            </Link>
                            <h2 className="font-wwf text-2xl md:text-3xl">Biodiversity Explorer Kit</h2>
                            <p>Guides And Activities For Home, School, And Field.</p>
                            <Button
                                variant="tertiary"
                                className="lg:px-3 lg:py-3 lg:pl-4"
                                linkType="Link"
                                href="/resource/biodiversity-explorer"
                                target="_blank"
                            >
                                Explore
                            </Button>
                        </div>
                        <div className="group flex flex-col items-start gap-4 rounded-2xl bg-white p-4 shadow-sm ring ring-border transition-all duration-300 hover:-translate-y-3 hover:shadow-md hover:ring-primary/50">
                            <Link
                                href="/resource/build-your-own-lepi-garden"
                                className="relative aspect-video w-full flex-shrink-0 overflow-hidden rounded-xl bg-[var(--wwf-primary)]/10"
                            >
                                <img
                                    src="https://academy.wwfindia.org/photos/360-vr/BGG02.png"
                                    alt=""
                                    className="h-full w-full object-cover transition-all duration-300 group-hover:scale-105"
                                />
                            </Link>
                            <h2 className="font-wwf text-2xl md:text-3xl">Build Your Own Lepi Garden</h2>
                            <p>A step-by-step guide to gardening for butterflies and moths</p>
                            <Button
                                variant="tertiary"
                                className="lg:px-3 lg:py-3 lg:pl-4"
                                linkType="Link"
                                href="/resource/build-your-own-lepi-garden"
                                target="_blank"
                            >
                                Explore
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}

Stories.layout = (page: React.ReactNode) => <AppLayout children={page} />;
