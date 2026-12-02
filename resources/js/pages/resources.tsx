import PortalLibrary from '@/components/CircleOrbit';
import Footer from '@/components/Footer';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { useContent } from '@/hooks/useContent';
import AppLayout from '@/layout/AppLayout';
import { Head } from '@inertiajs/react';
import { useRef } from 'react';

export default function ELibrary() {
    const { data } = useContent('resources');
    const content = data?.ContentData;
    const banner = data?.BannerData[0];

    const sectionRef = useRef<HTMLDivElement>(null);

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault(); // 👈 prevent default anchor navigation
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    return (
        <>
            <Head title={content?.metatitle}>
                <meta name="description" content={content?.metadescription} />
            </Head>
            {/* <div className="relative w-full overflow-hidden border-b bg-[#EFf1FE]">
                <div className="pointer-events-none absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-purple-200/30 blur-3xl"></div>
                <div className="pointer-events-none absolute right-[-10%] bottom-[-10%] h-[600px] w-[600px] rounded-full bg-indigo-200/30 blur-3xl"></div>

                <div className="relative mx-auto max-w-full">
                    <div className="flex flex-wrap items-center">
                        <div className="relative z-4 order-2 flex flex-col items-center px-3 py-8 text-center md:order-1 md:items-start md:py-0 md:pl-28 md:text-start lg:w-1/2">
                            <p className="mb-2 hidden items-center rounded-sm bg-[var(--wwf-secondry)] px-2 py-0.5 text-sm font-semibold tracking-[3px] text-white sm:inline-flex sm:text-[15px]">
                                Our Resources <CircleArrowUp strokeWidth={2} className="ms-1 size-4.5 rotate-45" />
                            </p>
                            <h1 className="mb-4 hidden font-wwf text-3xl sm:block md:text-5xl">
                                {highlightText(content?.sub_title, content?.title)}
                            </h1>
                            <p className="mb-0 sm:mb-4 md:mb-8 md:pr-12 md:text-xl">{content?.introtext}</p>
                            <Button2 onClick={handleScroll} variant="secondary" className="hidden sm:flex md:px-6 md:pt-[0.6rem] md:pb-[0.6rem]">
                                Browse the Resources
                            </Button2>
                        </div>
                        <div className="relative order-1 w-full md:order-2 lg:w-1/2">
                            <div className="intro-banner-img flex h-50 w-full items-center overflow-hidden md:h-108 md:max-h-108">
                                {banner ? (
                                    <video
                                        autoPlay
                                        muted
                                        loop
                                        autoFocus={false}
                                        width="100%"
                                        height="100%"
                                        className="h-full w-full object-cover object-left"
                                    >
                                        <source src={`${VITE_APP_URL}/${banner?.video}`} type="video/mp4" />
                                    </video>
                                ) : (
                                    <img height={475} src={content?.img1} loading="lazy" className="h-full w-full object-cover object-center" />
                                )}
                            </div>
                            <div className="absolute top-1/2 left-1/2 flex h-full w-full -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center sm:hidden">
                                <span className="mb-1 rounded-full bg-[#e6cdc4] px-4 py-1 text-sm font-semibold text-[var(--wwf-secondry)]">
                                    Our Resources
                                </span>
                                <h1 className="mb-4 font-wwf text-3xl md:text-5xl">{highlightText(content?.sub_title, content?.title)}</h1>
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
                buttonText="Browse the Resources"
            />

            <section className="scroll-mt-28 py-16 lg:py-28" ref={sectionRef} id="target">
                <div className="mx-auto max-w-7xl px-4">
                    <PortalLibrary />
                </div>
            </section>
            <Footer />
        </>
    );
}

ELibrary.layout = (page: React.ReactNode) => <AppLayout children={page} />;
