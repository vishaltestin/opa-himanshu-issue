import { useEffect, useRef, useState } from 'react';
import { Carousel, CarouselApi, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

export default function UpcomingSlider({ whatHappenBanners }: any) {
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);

    // Autoplay setup with pauseOnHover: true (default behavior)
    const autoplay = useRef(Autoplay({ delay: 2000, stopOnInteraction: false }));

    useEffect(() => {
        if (!api) return;

        const onSelect = () => {
            setCurrent(api.selectedScrollSnap());
        };

        onSelect();
        api.on('select', onSelect);
    }, [api]);
    return (
        <div className='relative'>
            <Carousel
                setApi={setApi}
                // plugins={[autoplay.current]}
                opts={{
                    align: 'start',
                    loop: true,
                }}
                className="w-full"
            >
                <CarouselContent>
                    {whatHappenBanners?.map((banner: any, index: number) => (
                        <CarouselItem key={index} className="basis-full">
                            <a href={banner.link} target="_blank" rel="noopener noreferrer" className="wwf-events__featured block">
                                <div className="wwf-events__featured-image overflow-hidden rounded-xl">
                                    <img src={banner.file} alt={banner.name} className="w-full object-cover" loading="lazy" />
                                </div>
                            </a>
                        </CarouselItem>
                    ))}
                </CarouselContent>

                {/* Arrows: Desktop/Tablet only (hidden on mobile) */}
                <div className="hidden sm:block">
                    <CarouselPrevious className="left-auto right-12 -top-32 translate-y-0 size-16 border border-dashed border-black hover:border-orange-600 transition-all duration-300 hover:text-orange-600 hover:bg-white" />
                    <CarouselNext className="right-0 -top-32 translate-y-0 size-16 border border-dashed border-black hover:border-orange-600 transition-all duration-300 hover:text-orange-600 hover:bg-white" />
                </div>
            </Carousel>

            {/* Dots: Mobile only (hidden on Tablet/Desktop) */}
            <div className="mt-4 flex justify-center gap-2 sm:hidden">
                {whatHappenBanners?.map((_: any, index: number) => (
                    <button
                        key={index}
                        onClick={() => api?.scrollTo(index)}
                        className={`h-2 rounded-full transition-all ${index === current ? 'w-6 bg-primary' : 'w-2 bg-primary/30'}`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}
