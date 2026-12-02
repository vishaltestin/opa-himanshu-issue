import { useBanners } from '@/hooks/useBanner';
import { getTextFromHtml } from '@/lib/getTextFromHtml';
import { getYoutubeThumbnail } from '@/lib/helpers';
import Autoplay from 'embla-carousel-autoplay';
import Fade from 'embla-carousel-fade';
import { motion } from 'framer-motion';
import { CircleArrowUp } from 'lucide-react';
import { useRef } from 'react';
import Button from '../Button';
import Counter from '../Counter';
import { Carousel, CarouselContent, CarouselItem } from '../ui/carousel';
import { useAuthStore } from '@/store/authStore';

export default function AboutSection({ aboutContentData }: any) {
    const { isAuthenticated } = useAuthStore();
    const plugin = useRef(
        Autoplay({
            delay: 3000,
            stopOnInteraction: false,
            stopOnMouseEnter: false,
        }),
    );
    const { data: aboutBanners } = useBanners('AboutSlider');
    const thumbnail = getYoutubeThumbnail(aboutContentData?.canonical_url, 'default');
    return (
        <section className="about-section relative overflow-x-hidden pt-10 pb-16 lg:pt-16 lg:pb-28">
            <div className="pointer-events-none absolute top-0 -right-40 z-[-1] opacity-20">
                <img src="/images/about-shape-bg.webp" loading="lazy" alt="about us" />
            </div>
            <div className="mx-auto max-w-7xl px-4">
                <div className="block text-center sm:hidden">
                    <p className="mb-1.5 inline-flex items-center rounded-sm bg-[var(--wwf-secondry)] px-2 py-0.5 text-sm font-semibold tracking-[3px] text-white sm:text-[15px]">
                        About Us <CircleArrowUp strokeWidth={2} className="ms-1 size-4.5 rotate-45" />
                    </p>
                    <h2 className="mb-8 font-wwf text-3xl leading-snug font-normal sm:text-4xl lg:text-6xl lg:leading-[1.3]">
                        {aboutContentData?.title}
                    </h2>
                </div>
                <div className="flex flex-col items-center lg:-mx-4 lg:flex-row lg:flex-wrap lg:items-center">
                    {/* Left: Slider */}
                    <motion.div
                        className="relative mb-8 w-full px-3 lg:mb-0 lg:w-2/6"
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.8 }}
                    >
                        {/* <Slider {...aboutSlider} className="about-slider">
                            {aboutBanners?.map((banner, index) => (
                                <div className="h-[300px] overflow-hidden rounded-xl sm:h-[400px] lg:h-[550px]">
                                    <img src={banner.file} alt={banner.name} className="h-full w-full object-cover" loading="lazy" />
                                </div>
                            ))}
                        </Slider> */}
                        <Carousel
                            plugins={[plugin.current, Fade()]}
                            opts={{
                                loop: true,
                                watchDrag: false,
                            }}
                            className="w-full"
                        >
                            <CarouselContent>
                                {aboutBanners?.map((banner, index) => (
                                    <CarouselItem key={index} className="basis-full">
                                        <div className="h-[300px] overflow-hidden rounded-xl sm:h-[400px] lg:h-[550px]">
                                            <img src={banner.file} alt={banner.name} className="h-full w-full object-cover" loading="lazy" />
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                        </Carousel>
                        <div
                            className="shape-video after:absolute after:inset-4 after:z-1 after:rounded-xl after:bg-[image:var(--after-bg)] after:bg-cover after:bg-center after:bg-no-repeat after:content-[''] lg:!left-[-40px]"
                            style={{
                                ['--after-bg' as any]: thumbnail ? `url(${thumbnail})` : 'none',
                            }}
                        >
                            <div className="video-section icon-box">
                                <a data-fancybox="yt-video" href={aboutContentData?.canonical_url} className="popup-youtube">
                                    <i className="bi bi-play-fill text-white"></i>
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Middle: Stats */}
                    <div className="mb-4 w-full px-3 lg:mb-0 lg:w-1/6">
                        <div className="flex flex-wrap pt-10 sm:py-8 lg:-mx-4">
                            {[
                                { number: '44', suffix: 'K+', label: 'Teachers' },
                                { number: '90', suffix: 'K+', label: 'Students' },
                                { number: '20', suffix: '+', label: 'Courses' },
                                { number: '200', suffix: '+', label: 'Resources' },
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    className="w-1/2 px-3 md:w-1/2 lg:w-full"
                                    initial={{ opacity: 0, x: -50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: '-50px' }} // Animates only once when entering viewport
                                    transition={{
                                        duration: 0.6,
                                        delay: idx * 0.1,
                                        ease: 'easeOut',
                                    }}
                                >
                                    <div className={`py-6 text-center ${idx < 2 ? 'border-b border-[#e4e4e4]' : ''}`}>
                                        <div className="inner-box">
                                            <div className="color-black relative mb-2.5 text-2xl font-bold sm:text-3xl">
                                                {/* <span className="counter">{item.number}</span>
                                                    <span>{item.suffix}</span> */}
                                                <Counter value={parseInt(item.number)} suffix={item.suffix} />
                                            </div>
                                            <p className="font-semibold text-[#4e4e4e]">{item.label}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Content */}
                    <div className="w-full text-center lg:w-3/6 lg:ps-12 lg:text-left">
                        <div className="hidden sm:block">
                            <p className="mb-1.5 inline-flex items-center rounded-sm bg-[var(--wwf-secondry)] px-2 py-0.5 text-sm font-semibold tracking-[3px] text-white sm:text-[15px]">
                                About Us <CircleArrowUp strokeWidth={2} className="ms-1 size-4.5 rotate-45" />
                            </p>
                            <h2 className="mb-4 font-wwf text-3xl leading-snug font-normal sm:text-4xl lg:text-6xl lg:leading-[1.3]">
                                {aboutContentData?.title}
                            </h2>
                        </div>
                        <p className="mb-4 text-lg font-semibold sm:text-xl">{aboutContentData?.introtext}</p>
                        <p className="mb-4 text-base sm:text-lg">
                            {/* {parseHTML(aboutContentData?.article_description)} */}
                            {getTextFromHtml(aboutContentData?.article_description)}
                        </p>
                        <div className="mt-8 flex flex-row justify-center gap-4 lg:justify-start">
                            <Button href="/about-us" linkType="Link" variant="tertiary">
                                Learn More
                            </Button>
                            {!isAuthenticated && (
                                <Button variant="secondary" href="/login">
                                    Join Us
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
