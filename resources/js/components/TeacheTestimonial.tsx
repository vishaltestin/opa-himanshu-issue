import axios from '@/lib/api';
import { useQuery } from '@tanstack/react-query';
import { Quote } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Carousel, CarouselApi, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';

const TestimonialsSection: React.FC = () => {
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);

    const { data, isLoading, isError } = useQuery({
        queryKey: ['testimonials', 'teacher'],
        queryFn: async () => {
            const res = await axios.post('/testimonial', {
                type: 'teacher',
            });

            return res.data; // adjust if backend key differs
        },
        staleTime: 1000 * 60 * 5,
    });

    const testimonialData = data?.TestimonialData;

    useEffect(() => {
        if (!api) return;
        const onSelect = () => setCurrent(api.selectedScrollSnap());
        onSelect();
        api.on('select', onSelect);
    }, [api]);

    return (
        <section className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-26 md:pb-21">
            <div className="mx-auto mb-5 max-w-3xl text-center">
                {/* <SectionBadge icon={Sparkles} text="Impact at Scale" colorClass="text-blue-600" bgClass="bg-blue-50" borderClass="border-blue-100" /> */}
                <h2 className="mb-4 font-wwf text-3xl leading-snug font-normal sm:text-4xl md:text-5xl lg:text-6xl">Teacher Stories & Experiences</h2>
                <p className="mx-auto leading-relaxed font-medium sm:text-lg">
                    Discover what teachers and educators say about their experience with our resources.
                </p>
            </div>
            {/* <Slider {...popularSlider} className="popular-slider popular-slider-testi">
                {testimonialData?.map((t, i) => (
                    <div
                        key={i}
                        className="group relative flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-4 shadow-[0_4px_20px_rgb(0,0,0,0.1)] transition-transform duration-300 hover:-translate-y-2 sm:p-8"
                    >
                        <div className="pointer-events-none absolute top-0 right-0 -z-0 size-20 rounded-tr-3xl rounded-bl-full bg-blue-50 opacity-60 transition-all duration-300 group-hover:size-26" />
                        <div className="relative z-10 mb-6 flex items-start gap-4">
                            <img src={t.test_thumb} alt={t.test_title} className="h-14 w-14 rounded-full object-cover ring-4 ring-blue-50" />
                            <div>
                                <h4 className="text-lg leading-tight font-bold text-slate-900">{t.test_title}</h4>
                                <p className="text-sm text-slate-500">{t.designation}</p>
                            </div>
                        </div>
                        <div className="relative flex-grow">
                            <Quote className="absolute -top-2 -left-2 -z-10 h-8 w-8 -scale-x-100 transform text-blue-100" />
                            <p className="relative z-10 leading-relaxed text-slate-600 italic">"{t.test_longdesc}"</p>
                        </div>
                    </div>
                ))}
            </Slider> */}
            <section className="relative w-full">
                <Carousel
                    setApi={setApi}
                    opts={{
                        align: 'start',
                        loop: true,
                    }}
                    className="w-full"
                >
                    <CarouselContent className="-ml-4">
                        {testimonialData?.map((t: any, i: number) => (
                            <CarouselItem
                                key={i}
                                // Responsive: 1 slide (mobile), 1/2 slide (tablet), 1/3 slide (desktop)
                                className="pl-4 sm:basis-1/2 lg:basis-1/3"
                            >
                                <div className="h-full py-4">
                                    {' '}
                                    {/* py-4 prevents hover transform clipping */}
                                    <div className="group relative flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-4 shadow-[0_4px_20px_rgb(0,0,0,0.1)] transition-transform duration-300 hover:-translate-y-2 sm:p-8">
                                        <div className="pointer-events-none absolute top-0 right-0 -z-0 size-20 rounded-tr-3xl rounded-bl-full bg-blue-50 opacity-60 transition-all duration-300 group-hover:size-26" />
                                        <div className="relative z-10 mb-6 flex items-start gap-4">
                                            <img
                                                src={t.test_thumb}
                                                alt={t.test_title}
                                                className="h-14 w-14 rounded-full object-cover ring-4 ring-blue-50"
                                            />
                                            <div className='mt-4'>
                                                <h4 className="text-lg leading-tight font-bold text-slate-900">{t.test_title}</h4>
                                                {/* <p className="text-sm text-slate-500">{t.designation}</p> */}
                                            </div>
                                        </div>
                                        <div className="relative flex-grow">
                                            <Quote className="absolute -top-2 -left-2 -z-10 h-8 w-8 -scale-x-100 transform text-blue-100" />
                                            <p className="relative z-10 leading-relaxed text-slate-600 italic">"{t.test_longdesc}"</p>
                                        </div>
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>

                    {/* Arrows: Desktop Only */}
                    <div className="hidden lg:block">
                        <CarouselPrevious className="left-2 size-10 border border-dashed border-black bg-white transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600 md:size-12 min-[1366px]:-left-7 lg:size-16" />
                        <CarouselNext className="right-2 size-10 border border-dashed border-black bg-white transition-all duration-300 hover:border-orange-600 hover:bg-white hover:text-orange-600 md:size-12 min-[1366px]:-right-7 lg:size-16" />
                    </div>

                    {/* Dots: Tablet and Mobile Only */}
                    <div className="flex justify-center gap-2 lg:hidden">
                        {testimonialData?.map((_: any, index: number) => (
                            <button
                                key={index}
                                onClick={() => api?.scrollTo(index)}
                                className={`h-2 rounded-full transition-all ${index === current ? 'w-6 bg-primary' : 'w-2 bg-primary/30'}`}
                            />
                        ))}
                    </div>
                </Carousel>
            </section>
        </section>
    );
};

export default TestimonialsSection;
