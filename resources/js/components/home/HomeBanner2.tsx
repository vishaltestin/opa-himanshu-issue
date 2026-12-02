import Autoplay from 'embla-carousel-autoplay';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatedHtmlContent } from '../AnimatedHtmlContent';
import { Carousel, CarouselApi, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../ui/carousel';
import { StudentDemo } from './DemoBannerHome';

export default function HomeBanner2({ homeBannerData }: any) {
    const [api, setApi] = useState<CarouselApi>();
    const autoplay = useRef(Autoplay({ delay: 5000, stopOnInteraction: false }));
    const [current, setCurrent] = useState(0);

    const sortedBanners = useMemo(() => {
        if (!homeBannerData) return [];

        return [...homeBannerData].sort((a, b) => a.id - b.id);
    }, [homeBannerData]);

    const totalSlides = sortedBanners.length + 1;

    useEffect(() => {
        if (!api) return;

        const onSelect = () => {
            setCurrent(api.selectedScrollSnap());
        };

        onSelect();
        api.on('select', onSelect);
    }, [api]);

    return (
        <section className="home-banner relative">
            <Carousel
                setApi={setApi}
                // plugins={[autoplay.current]}
                opts={{
                    align: 'start',
                    loop: true,
                }}
                className="h-full w-full"
            >
                <CarouselContent className="ml-0 h-full">
                    <CarouselItem className="basis-full pl-0">
                        <StudentDemo />
                    </CarouselItem>
                    {sortedBanners.map((banner, index) => (
                        <CarouselItem key={banner.id} className="basis-full pl-0">
                            <div className="home-banner-item relative h-full w-full">
                                <div className="home-banner-item__img h-full w-full">
                                    {banner.banner_formate === 'Video' ? (
                                        <video
                                            key={index}
                                            autoPlay
                                            muted
                                            loop
                                            playsInline
                                            preload="metadata"
                                            className="h-full w-full object-cover"
                                            poster={banner.file}
                                        >
                                            <source src={`${banner.video}`} type="video/mp4" />
                                        </video>
                                    ) : banner.link ? (
                                        <a href={banner.link} target="_blank" rel="noopener noreferrer" className="block h-full w-full">
                                            {/* <img src={banner.file} alt="" className="h-full w-full object-cover" loading="eager" /> */}
                                            <picture>
                                                {/* Mobile image */}
                                                <source media="(max-width: 768px)" srcSet={banner.icon ? banner.icon : banner.file} />

                                                {/* Desktop fallback */}
                                                <img src={banner.file} alt="" className="h-full w-full object-fill md:object-cover" loading="eager" />
                                            </picture>
                                        </a>
                                    ) : (
                                        // <img src={banner.file} alt="" className="h-full w-full object-cover" loading="eager" />
                                        <picture>
                                            {/* Mobile image */}
                                            <source media="(max-width: 768px)" srcSet={banner.icon ? banner.icon : banner.file} />

                                            {/* Desktop fallback */}
                                            <img src={banner.file} alt="" className="h-full w-full object-fill md:object-cover" loading="eager" />
                                        </picture>
                                    )}
                                </div>

                                {banner.introtext && <AnimatedHtmlContent html={banner.introtext} />}
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <div className="hidden md:block">
                    <CarouselPrevious className="left-8 size-16 border border-dashed border-black transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600" />
                    <CarouselNext className="right-8 size-16 border border-dashed border-black transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600" />
                </div>
            </Carousel>
            <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 gap-4 md:hidden">
                {[...Array(totalSlides)].map((_, index) => (
                    <button
                        key={index}
                        onClick={() => api?.scrollTo(index)}
                        className={`h-4 w-4 cursor-pointer rounded-full transition-all ${
                            index === current ? 'bg-[var(--wwf-primary)] outline-2 outline-offset-3 outline-white' : 'bg-white outline-0'
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}
