import Button2 from '@/components/Button';
import useFancybox from '@/components/FancyBoxWrapper';
import Footer from '@/components/Footer';
import { HtmlContent } from '@/components/HtmlContent';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { useContentByAlias, useEventDetail } from '@/hooks/useContent';
import AppLayout from '@/layout/AppLayout';
import { VITE_APP_URL } from '@/lib/app-url';
import { Head, usePage } from '@inertiajs/react';
import { useRef } from 'react';

export default function EventsDetail() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [fancyboxRef] = useFancybox();

    const { id } = usePage().props;

    const { data } = useContentByAlias('events');

    const content = data?.ContentData;

    const { data: eventDetail, isLoading } = useEventDetail(id as string);

    const eventDetailContent = eventDetail?.Data ?? [];
    const eventDetailGallery = eventDetail?.img ?? [];

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault(); // 👈 prevent default anchor navigation
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    return (
        <>
            <Head title="Events | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />
            {/* <HeaderStudent /> */}
            {/* <div className='w-full border-b bg-[#EFf1FE] relative overflow-hidden'>

                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-200/30 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-indigo-200/30 rounded-full blur-3xl pointer-events-none"></div>

                <div className='max-w-full mx-auto relative'>
                    <div className="flex flex-col sm:flex-row items-center">
                        <div className="order-2 sm:order-1 sm:w-1/2 px-3 py-8 md:py-0 flex flex-col text-center sm:text-start items-center sm:items-start sm:pl-14 md:pl-28 relative z-4">
                            <span className='py-1 px-4 rounded-full bg-[var(--wwf-secondry)]/20 text-[var(--wwf-secondry)] font-semibold text-sm mb-1'>Our Resources</span>
                            <h1 className='font-wwf text-3xl md:text-5xl mb-4'>
                                {highlightText(content?.sub_title, content?.title)}
                            </h1>
                            <p className='md:text-xl mb-4 md:mb-8 md:pr-12'>{content?.introtext}</p>
                            <Button2 onClick={handleScroll} variant='secondary' className='md:pt-[0.6rem] md:pb-[0.6rem] md:px-6'>Browse the Event</Button2>
                        </div>
                        <div className='order-1 sm:order-2 w-full sm:w-1/2'>
                            <div className="intro-banner-img w-full h-56 sm:h-64 md:max-h-108 md:h-108 overflow-hidden flex items-center">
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
                title={content?.title}
                tag="Our Events"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Browse the Event"
            /> */}

            <BannerStyleTwo
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Browse Event"
            />

            {eventDetailContent && (
                <section className="px-4 pt-10 pb-16 md:pt-16 md:pb-28">
                    <div className="mx-auto max-w-7xl">
                        <div className="mt-5 flex flex-col gap-10 md:flex-row md:gap-0">
                            <div className="md:w-5/12">
                                <div className="z-10 w-full overflow-hidden rounded-xl md:sticky md:top-30">
                                    <div className="event-detail_img custom-border-slate-200 overflow-hidden">
                                        <img src={eventDetailContent?.img} alt="" />
                                    </div>
                                </div>
                            </div>
                            <div className="md:w-7/12 md:pl-8">
                                <div className="mb-2 flex items-center justify-between">
                                    <div className="flex flex-shrink-0 items-center">
                                        <h2 className="mb-2 flex-shrink-0 font-wwf text-3xl leading-snug font-normal md:mb-4 md:text-4xl md:leading-[1.3] lg:text-5xl">
                                            {eventDetailContent?.title}
                                        </h2>
                                    </div>
                                </div>
                                <HtmlContent html={eventDetailContent?.article_description} className="html-content event-detail-page space-y-4" />
                                {/* {eventDetailContent?.from_date && eventDetailContent?.timing && eventDetailContent?.location && (
                                        <div className="flex flex-col items-start gap-3">
                                            <div className="flex items-start gap-2">
                                                <CalendarDays className="text-[var(--wwf-secondry)] size-5 shrink-0 mt-0.5" />
                                                <span className="font-medium"><strong>Date:-</strong> {format(eventDetailContent?.from_date, "dd MMM yyyy")}
                                                    {eventDetailContent?.to_date && ` - ${format(eventDetailContent?.to_date, "dd MMM yyyy")}`}</span>
                                            </div>

                                            <div className="flex items-start gap-2">
                                                <Clock3 className="text-[var(--wwf-secondry)] size-5 shrink-0 mt-0.5" />
                                                <span className="font-medium"><strong>Time:-</strong> {eventDetailContent?.timing}</span>
                                            </div>
                                            <div className="flex items-start gap-2">
                                                <MapPin className="text-[var(--wwf-secondry)] size-5 shrink-0 mt-0.5" />
                                                <span className="font-medium"><strong>Location:-</strong> {eventDetailContent?.location}</span>
                                            </div>
                                        </div>
                                    )} */}
                                {eventDetailContent?.register_url && (
                                    <div className="mt-6 flex flex-col items-start">
                                        <Button2 variant="secondary" href={eventDetailContent?.register_url} target="_blank" className="px-5 py-2">
                                            Register
                                        </Button2>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </section>
            )}
            {eventDetailGallery && eventDetailGallery.length > 0 && (
                <section className="overflow-hidden pb-28">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-2 flex items-center justify-between">
                            <div className="flex flex-shrink-0 items-center">
                                <h4 className="relative font-wwf text-5xl font-medium">Image Gallery</h4>
                                <img src="/images/arrow.png" alt="" className="h-20 rotate-[-9deg]" />
                            </div>
                        </div>
                        <div className="pins-container" ref={fancyboxRef}>
                            {eventDetailGallery.map((item: any) => (
                                <a href={`${VITE_APP_URL}/${item.filename}`} key={item.id} data-fancybox="gallery" className="pin">
                                    <img src={`${VITE_APP_URL}/${item.filename}`} alt={item.alt} />
                                </a>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <Footer />
        </>
    );
}

EventsDetail.layout = (page: React.ReactNode) => <AppLayout children={page} />;
