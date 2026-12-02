import { useResponsiveSlickSettings } from '@/hooks/useResponsiveSlickSettings';
import axios from '@/lib/api';
import { useQuery } from '@tanstack/react-query';
import Autoplay from 'embla-carousel-autoplay';
import { useRef } from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';

const Testimonial = () => {
    const autoplay = useRef(Autoplay({ delay: 2000, stopOnInteraction: false }));

    const { data, isLoading, isError } = useQuery({
        queryKey: ['testimonials', 'student'],
        queryFn: async () => {
            const res = await axios.post('/testimonial', {
                type: 'student',
            });

            return res.data;
        },
    });
    const testimonialData = data?.TestimonialData;
    const testimonialSlider = useResponsiveSlickSettings(
        {
            arrows: true,
            dots: false,
            infinite: true,
            speed: 600,
            autoplay: true,
            autoplaySpeed: 2000,
            pauseOnHover: true,
        },
        {
            desktop: { slidesToShow: 2 },
            tablet: { slidesToShow: 2 },
            mobile: {
                slidesToShow: 1,
                arrows: false,
                dots: false,
            },
        },
    );

    return (
        <section className="testimonial-section pb-16 lg:pb-28">
            <div className="mx-auto max-w-7xl overflow-hidden px-4">
                <div className="-mx-4 flex flex-col flex-wrap lg:flex-row">
                    {/* Left: Heading + Text */}
                    <div className="mb-8 w-full px-3 lg:mb-0 lg:w-4/12">
                        <div className="mb-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-3">
                                <h2 className="mb-2 font-wwf text-4xl leading-snug font-normal text-white sm:text-4xl lg:text-6xl lg:leading-[1.3]">
                                    Testimonials
                                </h2>
                                <img src="images/arrow.png" alt="" className="h-12 rotate-[-9deg] sm:h-16 lg:h-20" />
                            </div>
                        </div>
                        <p className="max-w-prose text-base text-white sm:text-lg lg:mt-0">
                            Real stories from our learners—how our programs shaped their growth and success.
                        </p>
                    </div>

                    {/* Right: Slider */}
                    <div className="w-full px-3 lg:w-8/12">
                        {/* <Slider {...testimonialSlider} className="testimonial-slider">
                            {testimonialData?.map((item, index) => (
                                <div className="testimonial-card" key={index}>
                                    <div className="testimonial-content">
                                        <p>{item.test_longdesc}</p>
                                        <div className="quote">
                                            <img src="/images/quote.png" alt="" loading="lazy" />
                                        </div>
                                    </div>
                                    <div className="testimonial-name">
                                        <div className="user-img">
                                            <img src={item.test_thumb || ''} alt="" />
                                        </div>
                                        <div className="user-info">
                                            <h4>{item.test_title}</h4>
                                            <p>{item.designation}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </Slider> */}
                        <Carousel
                            plugins={[autoplay.current]}
                            opts={{
                                align: 'start',
                                loop: true,
                            }}
                            className="w-full"
                        >
                            <CarouselContent className="-ml-8">
                                {testimonialData?.map((item: any, index: number) => (
                                    <CarouselItem
                                        key={index}
                                        className="basis-full pl-8 md:basis-1/2" // 1 slide mobile, 2 slides tablet+
                                    >
                                        <div className="testimonial-card h-full">
                                            <div className="testimonial-content">
                                                <p>{item.test_longdesc}</p>
                                                <div className="quote">
                                                    <img src="/images/quote.png" alt="" loading="lazy" />
                                                </div>
                                            </div>
                                            <div className="testimonial-name">
                                                <div className="user-img">
                                                    <img src={item.test_thumb || ''} alt="testimonial" />
                                                </div>
                                                <div className="user-info">
                                                    <h4>{item.test_title}</h4>
                                                    <p>{item.designation}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>

                            {/* Arrows: Hidden on mobile (hidden), visible on small screens and up (sm:inline-flex) */}
                            <div className="hidden sm:block">
                                <CarouselPrevious className="-left-104 min-[1366px]:-left-108 top-[65%] translate-y-0 size-16 border-2 border-white text-white transition-all duration-300 hover:border-orange-600 hover:bg-white hover:border-dashed bg-transparent backdrop-blur-md hover:text-orange-600" />
                                <CarouselNext className="right-auto -left-92  min-[1366px]:-left-96 top-[65%] translate-y-0 size-16 border-2 border-white text-white transition-all duration-300 hover:border-orange-600 hover:bg-white hover:border-dashed bg-transparent backdrop-blur-md hover:text-orange-600" />
                            </div>
                        </Carousel>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonial;
