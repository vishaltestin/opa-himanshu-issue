import Footer from '@/components/Footer';

import { Head } from '@inertiajs/react';
import { useRef } from 'react';

import Button from '@/components/Button';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import AppLayout from '@/layout/AppLayout';

export default function Stories() {
    const sectionRef = useRef<HTMLDivElement>(null);

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    return (
        <>
            <Head title="360 Degree Experience | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />
            {/* <HeaderStudent /> */}
            <BannerStyleTwo
                title="360 Degree Experience"
                tag="Our Resources"
                subTitle="360 Degree Experience"
                introtext="Explore the wonders of our world like never before."
                handleScroll={handleScroll}
                bannerImage="/images/Resources-04.webp"
                buttonText="Explore"
            />

            <section className="w-full scroll-mt-28 overflow-hidden pt-8 pb-16 md:pb-28" ref={sectionRef} id="target">
                <div className="mx-auto max-w-7xl px-4">
                    {/* <h2 className="mb-4 text-center font-wwf text-2xl md:text-3xl leading-snug font-normal sm:text-4xl lg:text-6xl lg:leading-[1.3]">
                        Select Your Reality
                    </h2> */}
                    <p className="mb-12 text-center text-black sm:text-lg md:text-xl">
                        Step into immersive 360-degree learning experiences on One Planet Academy by WWF-India. From exploring natural ecosystems to
                        engaging with interactive exhibitions and virtual environments, these experiences combine education, storytelling, and
                        discovery to make learning more engaging, accessible, and impactful.
                    </p>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <div className="group flex flex-col items-start gap-4 rounded-2xl ring bg-white p-4 shadow-sm ring-border transition-all duration-300 hover:-translate-y-3 hover:shadow-md hover:ring-primary/50">
                            <a
                                href="https://academy.wwfindia.org/public/photos/360-vr/OEOQ"
                                target="_blank"
                                className="relative aspect-video w-full flex-shrink-0 overflow-hidden rounded-xl bg-[var(--wwf-primary)]/10"
                            >
                                <img
                                    src="https://academy.wwfindia.org/photos/Resources/360-Vr/BG01.jpg"
                                    alt=""
                                    className="h-full w-full object-cover transition-all duration-300 group-hover:scale-105"
                                />
                                <div className="absolute right-4 bottom-4 flex size-16 items-center justify-center rounded-lg bg-white/20 ring ring-white backdrop-blur-sm">
                                    <svg
                                        width="512"
                                        height="512"
                                        x="0"
                                        y="0"
                                        viewBox="0 0 64 64"
                                        xmlSpace="preserve"
                                        className="size-12 object-cover"
                                    >
                                        <g>
                                            <path
                                                d="M32 61.67c-6.8 0-13.07-5.02-16.77-13.42C13.1 43.42 11.97 37.8 11.97 32c0-5.81 1.13-11.44 3.27-16.26C18.94 7.35 25.21 2.33 32 2.33c6.8 0 13.07 5.02 16.77 13.42C50.9 20.58 52.03 26.2 52.03 32c0 1.96-.13 3.92-.39 5.82a1.004 1.004 0 0 1-1.99-.27c.25-1.81.37-3.68.37-5.56 0-5.53-1.07-10.87-3.09-15.45C43.57 8.9 37.98 4.33 32 4.33c-5.97 0-11.56 4.57-14.94 12.21-2.02 4.57-3.09 9.92-3.09 15.46 0 5.52 1.07 10.86 3.08 15.44C20.43 55.1 26.02 59.67 32 59.67s11.57-4.57 14.94-12.22c.22-.5.81-.73 1.32-.51.5.22.73.81.51 1.32-3.7 8.39-9.97 13.41-16.77 13.41z"
                                                fill="#ffffff"
                                                opacity="1"
                                                data-original="#ffffff"
                                                className=""
                                            ></path>
                                            <path
                                                d="M32 52.03C15.64 52.03 2.34 43.04 2.34 32c0-4.07 1.78-7.98 5.16-11.32a.996.996 0 0 1 1.41.01c.39.39.38 1.03-.01 1.41-2.99 2.95-4.56 6.38-4.56 9.9 0 9.94 12.41 18.03 27.66 18.03S59.66 41.94 59.66 32 47.25 13.97 32 13.97c-5.53 0-10.87 1.07-15.45 3.09-.51.22-1.1-.01-1.32-.51s.01-1.1.51-1.32c4.83-2.13 10.45-3.26 16.26-3.26 16.36 0 29.66 8.98 29.66 20.03S48.36 52.03 32 52.03z"
                                                fill="#ffffff"
                                                opacity="1"
                                                data-original="#ffffff"
                                                className=""
                                            ></path>
                                            <path
                                                d="M24.07 38.48h-4.4c-.55 0-1-.45-1-1s.45-1 1-1h4.4l.01-7.49-4.41-.01c-.55 0-1-.45-1-1s.45-1 1-1h4.4c1.11 0 2.01.9 2.01 2.01v7.48c0 1.11-.9 2.01-2.01 2.01z"
                                                fill="#ffffff"
                                                opacity="1"
                                                data-original="#ffffff"
                                                className=""
                                            ></path>
                                            <path
                                                d="M25.08 33.73h-5.41c-.55 0-1-.45-1-1s.45-1 1-1h5.41c.55 0 1 .45 1 1s-.44 1-1 1zM40.92 38.48h-3.04c-1.1 0-1.99-.89-1.99-1.99v-7.53c0-1.1.89-1.99 1.99-1.99h3.04c1.1 0 1.99.89 1.99 1.99v7.53c0 1.1-.89 1.99-1.99 1.99zm0-2v1zm-.01-7.52-3.03.01.01 7.52 3.02-.01zM32.63 38.48h-3.26c-1.15 0-2.08-.93-2.08-2.08v-7.35c0-1.15.93-2.08 2.08-2.08h4.33c.55 0 1 .45 1 1s-.45 1-1 1h-4.33c-.04 0-.08.04-.08.08v2.67h3.33c1.15 0 2.08.93 2.08 2.08v2.6c0 1.15-.93 2.08-2.07 2.08zm-3.34-4.75v2.67c0 .04.04.08.08.08h3.26c.04 0 .08-.04.08-.08v-2.6c0-.04-.04-.08-.08-.08h-3.34zM43.35 26.28c-1.35 0-2.44-1.09-2.44-2.44S42 21.4 43.35 21.4s2.44 1.09 2.44 2.44-1.09 2.44-2.44 2.44zm0-2.88c-.24 0-.44.2-.44.44s.2.44.44.44.44-.2.44-.44-.19-.44-.44-.44zM8.37 26.51c-.53 0-.98-.42-1-.96l-.13-2.94-3.32.69c-.54.11-1.07-.24-1.18-.78s.24-1.07.78-1.18L8 20.41c.29-.06.59.01.82.19s.37.45.38.75l.18 4.11c.02.55-.4 1.02-.96 1.04-.02.01-.03.01-.05.01zM50.65 38.69c-.04 0-.09 0-.13-.01a.989.989 0 0 1-.69-.43L47.4 34.7c-.31-.46-.2-1.08.26-1.39s1.08-.2 1.39.26l1.81 2.63 2.35-2a.999.999 0 1 1 1.3 1.52l-3.19 2.72c-.2.17-.43.25-.67.25z"
                                                fill="#ffffff"
                                                opacity="1"
                                                data-original="#ffffff"
                                                className=""
                                            ></path>
                                        </g>
                                    </svg>
                                </div>
                            </a>
                            <h2 className="font-wwf text-2xl md:text-3xl">Step into the Forest</h2>
                            <p>
                                Walk through lush forests and uncover the hidden wonders of wildlife, biodiversity, and interconnected ecosystems in
                                an immersive virtual experience.
                            </p>
                            <Button
                                variant="tertiary"
                                className="lg:px-3 lg:py-3 lg:pl-4"
                                linkType="a"
                                href="https://academy.wwfindia.org/public/photos/360-vr/OEOQ"
                                target="_blank"
                            >
                                Explore
                            </Button>
                        </div>
                        <div className="group flex flex-col items-start gap-4 rounded-2xl ring bg-white p-4 shadow-sm ring-border transition-all duration-300 hover:-translate-y-3 hover:shadow-md hover:ring-primary/50">
                            <a
                                href="https://academy.wwfindia.org/public/photos/360-vr/andaman-and-nicobar-islands-360/"
                                target="_blank"
                                className="relative aspect-video w-full flex-shrink-0 overflow-hidden rounded-xl bg-[var(--wwf-primary)]/10"
                            >
                                <img
                                    src="/images/Andamans.webp"
                                    alt=""
                                    className="h-full w-full object-cover transition-all duration-300 group-hover:scale-105"
                                />
                                <div className="absolute right-4 bottom-4 flex size-16 items-center justify-center rounded-lg bg-white/20 ring ring-white backdrop-blur-sm">
                                    <svg
                                        width="512"
                                        height="512"
                                        x="0"
                                        y="0"
                                        viewBox="0 0 64 64"
                                        xmlSpace="preserve"
                                        className="size-12 object-cover"
                                    >
                                        <g>
                                            <path
                                                d="M32 61.67c-6.8 0-13.07-5.02-16.77-13.42C13.1 43.42 11.97 37.8 11.97 32c0-5.81 1.13-11.44 3.27-16.26C18.94 7.35 25.21 2.33 32 2.33c6.8 0 13.07 5.02 16.77 13.42C50.9 20.58 52.03 26.2 52.03 32c0 1.96-.13 3.92-.39 5.82a1.004 1.004 0 0 1-1.99-.27c.25-1.81.37-3.68.37-5.56 0-5.53-1.07-10.87-3.09-15.45C43.57 8.9 37.98 4.33 32 4.33c-5.97 0-11.56 4.57-14.94 12.21-2.02 4.57-3.09 9.92-3.09 15.46 0 5.52 1.07 10.86 3.08 15.44C20.43 55.1 26.02 59.67 32 59.67s11.57-4.57 14.94-12.22c.22-.5.81-.73 1.32-.51.5.22.73.81.51 1.32-3.7 8.39-9.97 13.41-16.77 13.41z"
                                                fill="#ffffff"
                                                opacity="1"
                                                data-original="#ffffff"
                                                className=""
                                            ></path>
                                            <path
                                                d="M32 52.03C15.64 52.03 2.34 43.04 2.34 32c0-4.07 1.78-7.98 5.16-11.32a.996.996 0 0 1 1.41.01c.39.39.38 1.03-.01 1.41-2.99 2.95-4.56 6.38-4.56 9.9 0 9.94 12.41 18.03 27.66 18.03S59.66 41.94 59.66 32 47.25 13.97 32 13.97c-5.53 0-10.87 1.07-15.45 3.09-.51.22-1.1-.01-1.32-.51s.01-1.1.51-1.32c4.83-2.13 10.45-3.26 16.26-3.26 16.36 0 29.66 8.98 29.66 20.03S48.36 52.03 32 52.03z"
                                                fill="#ffffff"
                                                opacity="1"
                                                data-original="#ffffff"
                                                className=""
                                            ></path>
                                            <path
                                                d="M24.07 38.48h-4.4c-.55 0-1-.45-1-1s.45-1 1-1h4.4l.01-7.49-4.41-.01c-.55 0-1-.45-1-1s.45-1 1-1h4.4c1.11 0 2.01.9 2.01 2.01v7.48c0 1.11-.9 2.01-2.01 2.01z"
                                                fill="#ffffff"
                                                opacity="1"
                                                data-original="#ffffff"
                                                className=""
                                            ></path>
                                            <path
                                                d="M25.08 33.73h-5.41c-.55 0-1-.45-1-1s.45-1 1-1h5.41c.55 0 1 .45 1 1s-.44 1-1 1zM40.92 38.48h-3.04c-1.1 0-1.99-.89-1.99-1.99v-7.53c0-1.1.89-1.99 1.99-1.99h3.04c1.1 0 1.99.89 1.99 1.99v7.53c0 1.1-.89 1.99-1.99 1.99zm0-2v1zm-.01-7.52-3.03.01.01 7.52 3.02-.01zM32.63 38.48h-3.26c-1.15 0-2.08-.93-2.08-2.08v-7.35c0-1.15.93-2.08 2.08-2.08h4.33c.55 0 1 .45 1 1s-.45 1-1 1h-4.33c-.04 0-.08.04-.08.08v2.67h3.33c1.15 0 2.08.93 2.08 2.08v2.6c0 1.15-.93 2.08-2.07 2.08zm-3.34-4.75v2.67c0 .04.04.08.08.08h3.26c.04 0 .08-.04.08-.08v-2.6c0-.04-.04-.08-.08-.08h-3.34zM43.35 26.28c-1.35 0-2.44-1.09-2.44-2.44S42 21.4 43.35 21.4s2.44 1.09 2.44 2.44-1.09 2.44-2.44 2.44zm0-2.88c-.24 0-.44.2-.44.44s.2.44.44.44.44-.2.44-.44-.19-.44-.44-.44zM8.37 26.51c-.53 0-.98-.42-1-.96l-.13-2.94-3.32.69c-.54.11-1.07-.24-1.18-.78s.24-1.07.78-1.18L8 20.41c.29-.06.59.01.82.19s.37.45.38.75l.18 4.11c.02.55-.4 1.02-.96 1.04-.02.01-.03.01-.05.01zM50.65 38.69c-.04 0-.09 0-.13-.01a.989.989 0 0 1-.69-.43L47.4 34.7c-.31-.46-.2-1.08.26-1.39s1.08-.2 1.39.26l1.81 2.63 2.35-2a.999.999 0 1 1 1.3 1.52l-3.19 2.72c-.2.17-.43.25-.67.25z"
                                                fill="#ffffff"
                                                opacity="1"
                                                data-original="#ffffff"
                                                className=""
                                            ></path>
                                        </g>
                                    </svg>
                                </div>
                            </a>
                            <h2 className="font-wwf text-2xl md:text-3xl">Explore the Andaman & Nicobar Islands</h2>
                            <p>
                                Dive into the breathtaking landscapes and rich marine biodiversity of the Andaman & Nicobar Islands through a
                                captivating 360-degree exploration.
                            </p>
                            <Button
                                variant="tertiary"
                                className="lg:px-3 lg:py-3 lg:pl-4"
                                linkType="a"
                                href="https://academy.wwfindia.org/public/photos/360-vr/andaman-and-nicobar-islands-360/"
                                target="_blank"
                            >
                                Explore
                            </Button>
                        </div>
                        <div className="group flex flex-col items-start gap-4 rounded-2xl ring bg-white p-4 shadow-sm ring-border transition-all duration-300 hover:-translate-y-3 hover:shadow-md hover:ring-primary/50">
                            <a
                                href="https://academy.wwfindia.org/public/photos/360-vr/andaman-and-nicobar-islands-360/"
                                target="_blank"
                                className="relative aspect-video w-full flex-shrink-0 overflow-hidden rounded-xl bg-[var(--wwf-primary)]/10"
                            >
                                <img
                                    src="https://academy.wwfindia.org/photos/2025/04/img.jpg"
                                    alt=""
                                    className="h-full w-full object-cover transition-all duration-300 group-hover:scale-105"
                                />
                                <div className="absolute right-4 bottom-4 flex size-16 items-center justify-center rounded-lg bg-white/20 ring ring-white backdrop-blur-sm">
                                    <svg
                                        width="512"
                                        height="512"
                                        x="0"
                                        y="0"
                                        viewBox="0 0 64 64"
                                        xmlSpace="preserve"
                                        className="size-12 object-cover"
                                    >
                                        <g>
                                            <path
                                                d="M32 61.67c-6.8 0-13.07-5.02-16.77-13.42C13.1 43.42 11.97 37.8 11.97 32c0-5.81 1.13-11.44 3.27-16.26C18.94 7.35 25.21 2.33 32 2.33c6.8 0 13.07 5.02 16.77 13.42C50.9 20.58 52.03 26.2 52.03 32c0 1.96-.13 3.92-.39 5.82a1.004 1.004 0 0 1-1.99-.27c.25-1.81.37-3.68.37-5.56 0-5.53-1.07-10.87-3.09-15.45C43.57 8.9 37.98 4.33 32 4.33c-5.97 0-11.56 4.57-14.94 12.21-2.02 4.57-3.09 9.92-3.09 15.46 0 5.52 1.07 10.86 3.08 15.44C20.43 55.1 26.02 59.67 32 59.67s11.57-4.57 14.94-12.22c.22-.5.81-.73 1.32-.51.5.22.73.81.51 1.32-3.7 8.39-9.97 13.41-16.77 13.41z"
                                                fill="#ffffff"
                                                opacity="1"
                                                data-original="#ffffff"
                                                className=""
                                            ></path>
                                            <path
                                                d="M32 52.03C15.64 52.03 2.34 43.04 2.34 32c0-4.07 1.78-7.98 5.16-11.32a.996.996 0 0 1 1.41.01c.39.39.38 1.03-.01 1.41-2.99 2.95-4.56 6.38-4.56 9.9 0 9.94 12.41 18.03 27.66 18.03S59.66 41.94 59.66 32 47.25 13.97 32 13.97c-5.53 0-10.87 1.07-15.45 3.09-.51.22-1.1-.01-1.32-.51s.01-1.1.51-1.32c4.83-2.13 10.45-3.26 16.26-3.26 16.36 0 29.66 8.98 29.66 20.03S48.36 52.03 32 52.03z"
                                                fill="#ffffff"
                                                opacity="1"
                                                data-original="#ffffff"
                                                className=""
                                            ></path>
                                            <path
                                                d="M24.07 38.48h-4.4c-.55 0-1-.45-1-1s.45-1 1-1h4.4l.01-7.49-4.41-.01c-.55 0-1-.45-1-1s.45-1 1-1h4.4c1.11 0 2.01.9 2.01 2.01v7.48c0 1.11-.9 2.01-2.01 2.01z"
                                                fill="#ffffff"
                                                opacity="1"
                                                data-original="#ffffff"
                                                className=""
                                            ></path>
                                            <path
                                                d="M25.08 33.73h-5.41c-.55 0-1-.45-1-1s.45-1 1-1h5.41c.55 0 1 .45 1 1s-.44 1-1 1zM40.92 38.48h-3.04c-1.1 0-1.99-.89-1.99-1.99v-7.53c0-1.1.89-1.99 1.99-1.99h3.04c1.1 0 1.99.89 1.99 1.99v7.53c0 1.1-.89 1.99-1.99 1.99zm0-2v1zm-.01-7.52-3.03.01.01 7.52 3.02-.01zM32.63 38.48h-3.26c-1.15 0-2.08-.93-2.08-2.08v-7.35c0-1.15.93-2.08 2.08-2.08h4.33c.55 0 1 .45 1 1s-.45 1-1 1h-4.33c-.04 0-.08.04-.08.08v2.67h3.33c1.15 0 2.08.93 2.08 2.08v2.6c0 1.15-.93 2.08-2.07 2.08zm-3.34-4.75v2.67c0 .04.04.08.08.08h3.26c.04 0 .08-.04.08-.08v-2.6c0-.04-.04-.08-.08-.08h-3.34zM43.35 26.28c-1.35 0-2.44-1.09-2.44-2.44S42 21.4 43.35 21.4s2.44 1.09 2.44 2.44-1.09 2.44-2.44 2.44zm0-2.88c-.24 0-.44.2-.44.44s.2.44.44.44.44-.2.44-.44-.19-.44-.44-.44zM8.37 26.51c-.53 0-.98-.42-1-.96l-.13-2.94-3.32.69c-.54.11-1.07-.24-1.18-.78s.24-1.07.78-1.18L8 20.41c.29-.06.59.01.82.19s.37.45.38.75l.18 4.11c.02.55-.4 1.02-.96 1.04-.02.01-.03.01-.05.01zM50.65 38.69c-.04 0-.09 0-.13-.01a.989.989 0 0 1-.69-.43L47.4 34.7c-.31-.46-.2-1.08.26-1.39s1.08-.2 1.39.26l1.81 2.63 2.35-2a.999.999 0 1 1 1.3 1.52l-3.19 2.72c-.2.17-.43.25-.67.25z"
                                                fill="#ffffff"
                                                opacity="1"
                                                data-original="#ffffff"
                                                className=""
                                            ></path>
                                        </g>
                                    </svg>
                                </div>
                            </a>
                            <h2 className="font-wwf text-2xl md:text-3xl">Discover India's Raptors</h2>
                            <p>
                                Get up close with majestic birds of prey and discover their unique adaptations, habitats, and role in maintaining ecological balance.
                            </p>
                            <Button
                                variant="tertiary"
                                className="lg:px-3 lg:py-3 lg:pl-4"
                                linkType="a"
                                href="https://join.wwfindia.org/wingsofwonder/"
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
