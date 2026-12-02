import Button2 from '@/components/Button';
import Footer from '@/components/Footer';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { useContentByAlias, useEvent } from '@/hooks/useContent';
import AppLayout from '@/layout/AppLayout';
import { getTextFromHtml } from '@/lib/getTextFromHtml';
import { Head, Link } from '@inertiajs/react';
import { format } from 'date-fns';
import Autoplay from 'embla-carousel-autoplay';
import { CalendarDays, Clock3, MapPin } from 'lucide-react';
import { useRef, useState } from 'react';

export default function Events() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [openItem, setOpenItem] = useState<string | undefined>(undefined);
    const autoplay = useRef(Autoplay({ delay: 4000, stopOnInteraction: false }));

    const { data } = useContentByAlias('events');

    const content = data?.ContentData;

    const { data: allEvents } = useEvent();

    // console.log("events", events);

    const getEventDate = (event: any) => {
        // Priority: to_date → from_date → validity
        return new Date(event.to_date || event.from_date);
        // return new Date(event.to_date || event.from_date || event.validity);
    };

    const events = allEvents?.Data;

    const today = new Date();
    today.setHours(0, 0, 0, 0); // normalize

    const upcomingEvents = events?.filter((event: any) => {
        if (event.show_on_event_page === 'No') return false;

        const eventDate = getEventDate(event);
        return eventDate >= today;
    });

    const archiveEvents = events?.filter((event: any) => {
        if (event.show_on_event_page === 'No') return false;

        const eventDate = getEventDate(event);
        return eventDate < today;
    });

    // console.log('archiveEvents', archiveEvents);

    // const getEventDateParts = (from_date?: string) => {
    //     if (!from_date) {
    //         return { month: '--', day: '--', year: '----' };
    //     }

    //     const date = new Date(from_date);

    //     return {
    //         month: date.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
    //         day: date.getDate().toString().padStart(2, '0'),
    //         year: date.getFullYear().toString(),
    //     };
    // };

    const getEventStartTime = (timing?: string) => {
        if (!timing) return '--:--';

        // Handles: "10:00 AM - 12:00 PM"
        const [startTime] = timing.split('-');

        return startTime.trim();
    };

    // const settings = {
    //     dots: false,
    //     infinite: true,
    //     speed: 500,
    //     slidesToShow: 1,
    //     slidesToScroll: 1,
    //     autoplay: true,
    //     autoplaySpeed: 4000,
    //     arrows: true,
    // };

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

            {/* <BannerStyleOne
                title={content?.title}
                tag="Our Events"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Browse Events"
            /> */}

            <BannerStyleTwo
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Browse Events"
            />

            {upcomingEvents && upcomingEvents.length > 0 ? (
                <section className="relative w-full scroll-mt-28 px-4 pt-8 pb-8 md:mt-8 md:pb-14" ref={sectionRef} id="target">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-2 flex flex-col justify-between md:flex-row md:items-center">
                            <div className="mb-4 flex flex-shrink-0 flex-col gap-4 md:mb-8 md:flex-row md:items-center md:gap-0">
                                <h2 className="font-wwf text-3xl font-normal md:text-5xl">Upcoming Events</h2>
                                <img src="images/arrow.png" alt="" className="hidden h-20 rotate-[-9deg] md:block" />
                                <p className="md:ml-8 md:max-w-prose">Explore events you can join and be a part of.</p>
                            </div>
                        </div>
                    </div>
                    <div className="custom-border-slate-200 event-slider mx-auto max-w-7xl rounded-2xl p-2 md:rounded-4xl md:p-6">
                        {/* <Slider {...settings}>

                            {upcomingEvents?.map((event) => (
                                <div key={event.id}>
                                    <div className="flex flex-col items-start gap-3 md:flex-row md:gap-6">
                                        <div className="relative w-full shrink-0 overflow-hidden rounded-xl border md:w-2/5 md:rounded-3xl">
                                            <img className="aspect-square w-full object-cover" src={event.img1 || event.img} alt="" />
                                        </div>
                                        <div className="w-full rounded-2xl bg-gray-100 md:w-2/3">
                                            <div className="p-2 px-3 md:p-4 md:px-6">
                                                <h2 className="mb-4 font-wwf text-2xl uppercase md:text-4xl">{event.title}</h2>
                                                <p className="line-clamp-3 text-gray-800 md:line-clamp-4 md:text-lg">{event.introtext}</p>
                                                <div className="relative mt-4 overflow-hidden rounded-3xl bg-blue-50 p-2 md:mt-8 md:px-10 md:py-6">
                                                    <div className="flex flex-col gap-4">
                                                        <div className="w-full">
                                                            <p className="mb-3 text-base font-semibold md:text-xl">What are you waiting for?</p>
                                                            <div className="flex flex-col items-start gap-3 rounded-lg border bg-white p-3">
                                                                <div className="flex items-start gap-2">
                                                                    <CalendarDays className="mt-0.5 size-4 shrink-0 text-[var(--wwf-secondry)] md:size-5" />
                                                                    <span className="font-medium">
                                                                        {format(event.from_date, 'dd MMM yyyy')}
                                                                        {event.to_date && ` - ${format(event.to_date, 'dd MMM yyyy')}`}
                                                                    </span>
                                                                </div>
                                                                <div className="flex items-start gap-2">
                                                                    <Clock3 className="mt-0.5 size-4 shrink-0 text-[var(--wwf-secondry)] md:size-5" />
                                                                    <span className="font-medium">{event.timing}</span>
                                                                </div>
                                                                {event.location && (
                                                                    <div className="flex items-start gap-2">
                                                                        <MapPin className="mt-0.5 size-4 shrink-0 text-[var(--wwf-secondry)] md:size-5" />
                                                                        <span className="font-medium">{event.location}</span>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                        <div className="mt-2 flex items-center gap-2">
                                                            {event.url ? (
                                                                <Button2
                                                                    variant="tertiary"
                                                                    href={event.url}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="z-10 md:py-3"
                                                                >
                                                                    Explore
                                                                </Button2>
                                                            ) : (
                                                                <Button2
                                                                    variant="tertiary"
                                                                    linkType="Link"
                                                                    className="z-10 md:py-3"
                                                                    href={`/events/${event.alias}/${event.id}`}
                                                                >
                                                                    Explore
                                                                </Button2>
                                                            )}
                                                            {event?.register_url && (
                                                                <Button2
                                                                    variant="secondary"
                                                                    href={event?.register_url}
                                                                    target="_blank"
                                                                    className="py-1.5 md:px-5 md:py-2"
                                                                >
                                                                    Register
                                                                </Button2>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </Slider> */}
                        <Carousel
                            plugins={[autoplay.current]}
                            opts={{
                                align: 'start',
                                loop: true, // matches infinite: true
                            }}
                            className="w-full"
                        >
                            <CarouselContent className="ml-0">
                                {upcomingEvents?.map((event: any) => (
                                    <CarouselItem key={event.id} className="basis-full pl-0">
                                        <div className="flex h-full flex-col items-start gap-3 md:flex-row md:gap-6">
                                            {/* Image Section */}
                                            <div className="relative w-full shrink-0 overflow-hidden rounded-xl border md:w-2/5 md:rounded-3xl">
                                                <img className="aspect-square w-full object-cover" src={event.img1 || event.img} alt={event.title} />
                                            </div>

                                            {/* Content Section */}
                                            <div className="h-full w-full rounded-2xl bg-gray-100 md:w-2/3">
                                                <div className="p-2 px-3 md:p-4 md:px-6">
                                                    <h2 className="mb-4 font-wwf text-2xl uppercase md:text-4xl">{event.title}</h2>
                                                    <p className="line-clamp-3 text-gray-800 md:line-clamp-4 md:text-lg">{event.introtext}</p>

                                                    {/* Event Details Card */}
                                                    <div className="relative mt-4 overflow-hidden rounded-3xl bg-blue-50 p-2 md:mt-8 md:px-10 md:py-6">
                                                        <div className="flex flex-col gap-4">
                                                            <div className="w-full">
                                                                <p className="mb-3 text-base font-semibold md:text-xl">Don’t miss out! Register by the date below.</p>
                                                                <div className="flex flex-col items-start gap-3 rounded-lg border bg-white p-3">
                                                                    {/* Date */}
                                                                    <div className="flex items-start gap-2">
                                                                        <CalendarDays className="mt-0.5 size-4 shrink-0 text-[var(--wwf-secondry)] md:size-5" />
                                                                        <p className='font-medium'>The deadlines are:</p>
                                                                        <span className="font-medium">
                                                                            {/* {format(new Date(event.from_date), 'dd MMM yyyy')}
                                                                            {event.to_date && ` - ${format(new Date(event.to_date), 'dd MMM yyyy')}`} */}
                                                                            {event.validity}
                                                                        </span>
                                                                    </div>
                                                                    {/* Timing */}
                                                                    {event.timing && (
                                                                        <div className="flex items-start gap-2">
                                                                            <Clock3 className="mt-0.5 size-4 shrink-0 text-[var(--wwf-secondry)] md:size-5" />
                                                                            <span className="font-medium">{event.timing}</span>
                                                                        </div>
                                                                    )}

                                                                    {/* Location */}
                                                                    {event.location && (
                                                                        <div className="flex items-start gap-2">
                                                                            <MapPin className="mt-0.5 size-4 shrink-0 text-[var(--wwf-secondry)] md:size-5" />
                                                                            <span className="font-medium">{event.location}</span>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </div>

                                                            {/* Action Buttons */}
                                                            <div className="mt-2 flex items-center gap-2">
                                                                <Button2
                                                                    variant="tertiary"
                                                                    href={event.url ? event.url : `/events/${event.alias}/${event.id}`}
                                                                    target={event.url ? '_blank' : undefined}
                                                                    rel={event.url ? 'noopener noreferrer' : undefined}
                                                                    linkType={event.url ? undefined : 'Link'}
                                                                    className="z-10 md:py-3"
                                                                >
                                                                    Explore
                                                                </Button2>

                                                                {event?.register_url && (
                                                                    <Button2
                                                                        variant="secondary"
                                                                        href={event?.register_url}
                                                                        target="_blank"
                                                                        className="py-1.5 md:px-5 md:py-2"
                                                                    >
                                                                        Register
                                                                    </Button2>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            {upcomingEvents.length > 1 && (
                                <div className="hidden sm:block">
                                    <CarouselPrevious className="-top-32 right-12 left-auto size-16 translate-y-0 border border-dashed border-black transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600" />
                                    <CarouselNext className="-top-32 right-0 size-16 translate-y-0 border border-dashed border-black transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600" />
                                </div>
                            )}
                        </Carousel>
                    </div>
                </section>
            ) : (
                <></>
            )}
            <section className="pb-16 pt-8 md:pt-14 md:pb-28">
                <div className="mx-auto max-w-7xl px-4 lg:px-3">
                    <div className="mb-8 flex flex-col md:flex-row md:items-center">
                        <h4 className="relative font-wwf text-3xl font-medium md:text-[2.4rem]">Past Events</h4>
                        <img src="/images/arrow.png" alt="" loading="lazy" className="hidden h-18 rotate-[-9deg] lg:block" />
                        <p className="mt-2 md:mt-0 md:ml-8 md:max-w-prose">{getTextFromHtml(content?.article_description)}</p>
                    </div>
                    <div className="mt:pt-4 mx-auto max-w-6xl">
                        {archiveEvents?.map((event, index) => (
                            <div
                                key={index}
                                className="relative mb-6 w-full rounded-xl border-none p-2 transition-all duration-300 after:absolute after:top-0 after:right-0 after:-z-10 after:hidden after:h-full after:w-[90%] after:rounded-[30px] after:border-2 after:border-white after:bg-white/50 after:shadow-[0_-4px_50px_-14px_rgba(109,117,143,0.53)] after:transition-all after:duration-300 after:ease-in-out after:content-[''] md:mb-10 md:border md:py-5 md:after:block"
                            >
                                <div className="flex h-full w-full flex-col gap-6 md:flex-row">
                                    <div className="custom-border-slate-200 relative aspect-square w-full rounded-xl md:aspect-auto md:max-w-68">
                                        <img className="aspect-square rounded-xl" referrerPolicy="no-referrer" src={event.img} alt="" />
                                        {/* <div className="md:hidden flex absolute bottom-3 right-3 flex-col justify-center w-28 px-3">
                                            <div className="flex flex-col items-center text-center relative">
                                                <div className="w-full flex flex-col items-center justify-center bg-orange-100 p-2 rounded-t-md">
                                                    <span className="font-medium text-xs">{format(event.from_date, "MMM")}</span>
                                                    <p className="text-xl font-bold">{format(event.from_date, "dd")}</p>
                                                    <span className="font-medium tex-xs">{format(event.from_date, "yyyy")}</span>
                                                </div>
                                                <p className="w-full bg-[var(--wwf-primary)] px-2 py-1 text-xs rounded-b-md text-white font-semibold">{getEventStartTime(event.timing)}</p>
                                                <span className='absolute left-1/2 -translate-x-1/2 bg-[url("/images/date-top.png")] bg-no-repeat bg-contain w-full h-2 bg-center -top-1.5'></span>
                                            </div>
                                        </div> */}
                                    </div>
                                    <div className="flex flex-col gap-8 md:flex-1 md:flex-row md:px-8">
                                        <div className="flex flex-1 flex-col items-start justify-center">
                                            <h3 className="mb-4 text-xl font-semibold md:text-3xl">{event.title}</h3>
                                            <p className="line-clamp-2 w-full">{event.introtext}</p>
                                            <div className="mt-4 flex w-5/6 flex-col items-start gap-2 rounded-lg">
                                                <div className="flex items-start gap-2">
                                                    <Clock3 className="mt-[3px] size-4 shrink-0 text-[var(--wwf-secondry)]" />
                                                    <span className="font-medium">{event.timing}</span>
                                                </div>
                                                <div className="flex items-start gap-2">
                                                    <CalendarDays className="mt-[3px] size-4 shrink-0 text-[var(--wwf-secondry)]" />
                                                    <span className="font-medium">{event.from_date}</span>
                                                </div>
                                            </div>
                                            {event?.url ? (
                                                <Button variant="orgOutline" size="lg2" className="mt-8" asChild>
                                                    <a href={event?.url} target="_blank">
                                                        Explore Event
                                                    </a>
                                                </Button>
                                            ) : (
                                                <Button variant="orgOutline" size="lg2" className="mt-8" asChild>
                                                    <Link href={`/events/${event.alias}/${event.id}`}>Explore Event</Link>
                                                </Button>
                                            )}
                                        </div>
                                        <div className="hidden h-full w-[1px] bg-gray-200 md:block" />
                                        <div className="hidden w-36 flex-col justify-center px-3 md:flex">
                                            <div className="relative flex h-[150px] flex-col items-center text-center">
                                                <div className="flex w-full flex-col items-center justify-center rounded-t-md bg-orange-100 px-4 py-4">
                                                    <span className="font-medium">{format(event.from_date, 'MMM')}</span>
                                                    <p className="text-4xl font-bold">{format(event.from_date, 'dd')}</p>
                                                    <span className="font-medium">{format(event.from_date, 'yyyy')}</span>
                                                </div>
                                                <p className="w-full rounded-b-md bg-[var(--wwf-primary)] px-4 py-2 font-semibold whitespace-nowrap text-white">
                                                    {getEventStartTime(event.timing)}
                                                </p>
                                                <span className='absolute -top-1.5 left-1/2 h-3 w-full -translate-x-1/2 bg-[url("/images/date-top.png")] bg-contain bg-center bg-no-repeat'></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}

Events.layout = (page: React.ReactNode) => <AppLayout children={page} />;
