import { useState } from 'react';

import { getTextFromHtml } from '@/lib/getTextFromHtml';
import { Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { motion } from 'motion/react';
import Button from './Button';

const ExpandingCards = ({ expandingCards = [], resourceData }: { expandingCards: any[], resourceData: any }) => {
    const [activeAlias, setActiveAlias] = useState<string | undefined>();
    const [activeIndex, setActiveIndex] = useState(window.innerWidth < 1024 ? null : 0);
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    const fallbackImages = [
        '/images/Little-egret_Trikansh-sharma.webp',
        '/images/TN_Bonds-with-Biodiversity.webp',
        '/images/TN_Nature-is-Ours.webp',
        '/images/National-Moth-Week.webp',
        '/images/Community-of-Carers.webp',
        '/images/Cool-Conservationist.webp',
        '/images/National-Moth-Week.webp',
    ];

    const resolveCardImage = (index: number, alias: string, contentMap: Record<string, any>) => {
        const realImages = contentMap?.[alias]?.image;

        if (realImages) {
            return realImages;
        }

        return fallbackImages[index] ?? '/images/National-Moth-Week.jpg';
    };

    return (
        <section className="bg-[#F7F8FA] pt-10 pb-16 lg:pt-16 lg:pb-28">
            <div className="mx-auto max-w-7xl px-4">
                <div className="mb-8 hidden w-full flex-col items-start justify-between md:flex-row md:items-center lg:mb-2 lg:flex lg:gap-4">
                    {/* Left section */}
                    <div className="flex flex-col shrink-0 md:flex-row md:items-center md:mb-4">
                        <h2 className="mb-2 font-wwf text-3xl leading-snug font-normal sm:text-4xl md:mb-4 md:text-6xl md:leading-[1.3]">
                            {resourceData?.title}
                        </h2>
                        <img src="/images/arrow.png" alt="" loading="lazy" className="hidden h-20 rotate-[-9deg] xl:block" />
                        <p className="mt-2 max-w-[73ch] md:mt-0 md:ml-8">{resourceData?.introtext}</p>
                    </div>

                    {/* Right section */}
                    <div className="our-course_right self-start md:self-center">
                        <Button linkType="Link" href={resourceData?.alias} variant="tertiary">
                            Explore
                        </Button>
                    </div>
                </div>
                <div className="mb-10 flex w-full flex-col items-start justify-between md:flex-row md:items-center lg:mb-2 lg:hidden lg:gap-4">
                    <div className="flex w-full items-center justify-between">
                        <h2 className="mb-2 font-wwf text-3xl leading-snug font-normal sm:text-4xl md:mb-4 md:text-6xl md:leading-[1.3]">
                            {resourceData?.title}
                        </h2>
                        <img src="/images/arrow.png" alt="" loading="lazy" className="hidden h-20 rotate-[-9deg] xl:block" />
                        <div className="our-course_right self-start md:self-center">
                            <Button linkType="Link" href={resourceData?.alias} variant="tertiary">
                                Explore
                            </Button>
                        </div>
                    </div>

                    <p className="mt-2 max-w-prose md:mt-0 md:ml-8">{resourceData?.introtext}</p>
                </div>
                <div className="flex min-h-[400px] w-full flex-col gap-2 lg:h-[475px] lg:flex-row">
                    {expandingCards?.map((card, index) => {
                        // const content = contentMap?.[card.alias];
                        const imageSrc = card.image || fallbackImages[index % fallbackImages.length];
                        return (
                            <motion.div
                                key={index}
                                className={`relative flex items-end overflow-hidden rounded-lg transition-all duration-400 ease-in-out ${
                                    index === activeIndex ? 'h-[300px] lg:h-full lg:flex-[3]' : 'h-[75px] lg:h-full lg:flex-1'
                                }`}
                                onMouseEnter={() => {
                                    if (window.innerWidth >= 1024) {
                                        setActiveIndex(index);
                                        setActiveAlias(card.alias);
                                    }
                                }}
                                onClick={() => {
                                    if (window.innerWidth < 1024) {
                                        setActiveIndex(index);
                                        setActiveAlias(card.alias);
                                    }
                                }}
                                initial={isMobile ? { opacity: 0, y: 50 } : { opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0, y: 0 }}
                                viewport={{ once: true, margin: '-50px' }} // Animates only once when entering viewport
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.1,
                                    ease: 'easeOut',
                                }}
                            >
                                <Link href={`resource/${card?.alias}`} className="h-full w-full relative">
                                    <img
                                        src={imageSrc}
                                        alt={card?.title}
                                        loading="lazy"
                                        className="absolute top-0 left-0 h-full w-full object-cover"
                                    />

                                    {index === activeIndex && (
                                        <div className="absolute top-0 left-0 z-0 h-full w-full bg-gradient-to-b from-transparent via-transparent to-black/50"></div>
                                    )}

                                    <div
                                        className={`absolute bottom-[25px] left-[20px] h-auto w-full transform transition-all duration-400 lg:bottom-[162px] lg:left-[-90px] lg:w-[290px] lg:-rotate-90 ${
                                            index === activeIndex ? 'opacity-0' : 'opacity-100'
                                        }`}
                                    >
                                        <p
                                            className="inline-block w-full relative z-2 text-lg font-semibold text-white capitalize transition-all duration-400 lg:text-2xl"
                                        >
                                            {card?.title}
                                        </p>
                                    </div>
                                    <div
                                        className={`absolute z-2 right-[20px] bottom-[25px] h-auto lg:hidden ${
                                            index === activeIndex ? 'opacity-0' : 'opacity-100'
                                        }`}
                                    >
                                        <Plus className="text-white" />
                                    </div>

                                    <div
                                        className={`absolute bottom-0 z-10 px-6 pb-6 transition-all duration-400 ${
                                            index === activeIndex ? 'left-0 opacity-100' : '-left-full opacity-0'
                                        }`}
                                    >
                                        <p
                                            className="mb-2 inline w-full text-2xl font-semibold text-white capitalize transition-all duration-400 lg:inline-block"
                                        >
                                            {card?.title}
                                        </p>
                                        <p className="text-base font-medium text-white transition-all duration-400">
                                            {getTextFromHtml(card?.description)}
                                        </p>
                                        <p
                                            className="hover:text-wwf-primary mt-2 inline-flex items-center text-white transition-colors duration-400"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="16"
                                                height="16"
                                                fill="currentColor"
                                                className="bi bi-arrow-return-right mr-2"
                                                viewBox="0 0 16 16"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M1.5 1.5A.5.5 0 0 0 1 2v4.8a2.5 2.5 0 0 0 2.5 2.5h9.793l-3.347 3.346a.5.5 0 0 0 .708.708l4.2-4.2a.5.5 0 0 0 0-.708l-4-4a.5.5 0 0 0-.708.708L13.293 8.3H3.5A1.5 1.5 0 0 1 2 6.8V2a.5.5 0 0 0-.5-.5z"
                                                />
                                            </svg>
                                            <span className="before:bg-wwf-primary relative before:absolute before:bottom-[-4px] before:left-0 before:h-px before:w-0 before:transition-all before:duration-400 after:absolute after:bottom-[-4px] after:left-0 after:h-px after:w-full after:bg-white/50 hover:before:w-full">
                                                Explore
                                            </span>
                                        </p>
                                    </div>
                                </Link>
                                <span className="absolute lg:hidden bg-linear-to-r from-[#00000052] to-[#fff0] inset-0 top-0 left-0"></span>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ExpandingCards;
