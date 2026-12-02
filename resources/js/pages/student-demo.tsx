import { lazy, Suspense } from 'react';

import Button from '@/components/Button';

import CourseSlider from '@/components/home/CourseSlider';
import HomeBanner from '@/components/home/HomeBanner';

const AboutSection = lazy(() => import('@/components/home/AboutSection'));
const LearnersAndStudents = lazy(() => import('@/components/LearnersAndStudents'));
const ExpandingCards = lazy(() => import('@/components/ExpandingCard'));

const EventsCalendar = lazy(() => import('@/components/Calender'));
const UpcomingSlider = lazy(() => import('@/components/home/UpcomingSlider'));

const MissionPrakSection = lazy(() => import('@/components/home/MissionPrakSection'));
const LatestResourceSection = lazy(() => import('@/components/home/LatestResourceSection'));
const Testimonial = lazy(() => import('@/components/Testimonial'));
const WhyPlanetSection = lazy(() => import('@/components/home/WhyPlanetSection'));
const TopLearners = lazy(() => import('@/components/TopLearners'));

import { useBanners } from '@/hooks/useBanner';
import { useContent } from '@/hooks/useContent';
import { useAuthStore } from '@/store/authStore';
import { useHomeData } from '@/hooks/useHomeData';
import AppLayout from '@/layout/AppLayout';
import Footer from '@/components/Footer';

export default function StudentDemo() {
    const { user } = useAuthStore();

    const { homeBanners, courseMenus, expandingCards, pageContent, isLoading } = useHomeData();

    const { data: whatHappenBanners } = useBanners('EventSlider');

    const { data: resource } = useContent('resources');

    const resourceData = resource?.ContentData;

    const aboutContentData = pageContent?.['one-planet-academy'];
    const whyOnePlanetContentData = pageContent?.['why-one-planet-academy-works'];
    const learnersContentData = pageContent?.['learners-and-students'];
    const teachersContentData = pageContent?.['teachers-and-educators'];
    return (
        <>
            {/* <HomeBanner homeBannerData={homeBanners} /> */}
            <HomeBanner homeBannerData={homeBanners} />
            <CourseSlider courseSliderData={courseMenus} user={user} />

            <Suspense fallback={null}>
                <AboutSection aboutContentData={aboutContentData} />
            </Suspense>
            <Suspense fallback={null}>
                <LearnersAndStudents learnersContentData={learnersContentData} teachersContentData={teachersContentData} />
            </Suspense>
            <Suspense fallback={null}>
                <ExpandingCards expandingCards={expandingCards} resourceData={resourceData} />
            </Suspense>
            <section className="wwf-events pt-10 pb-16 lg:pt-16 lg:pb-28">
                <div className="mx-auto max-w-7xl px-4 lg:px-4">
                    <div className="flex flex-col flex-wrap lg:-mx-6 lg:flex-row">
                        <div className="mb-12 w-full lg:mb-0 lg:w-7/12 lg:px-6">
                            <div className="mb-4 flex flex-row items-center justify-between gap-4 lg:mb-0">
                                <div className="flex items-center">
                                    <h2 className="font-wwf text-3xl leading-snug font-normal sm:text-4xl lg:text-[55px] lg:leading-[1.3]">
                                        Upcoming Events
                                    </h2>
                                </div>
                                <div className="our-course_right">
                                    <Button linkType="Link" variant="tertiary" href="/events">
                                        Explore
                                    </Button>
                                </div>
                            </div>

                            <p className="mt-2 mb-8 max-w-prose text-base sm:text-lg lg:mt-0 lg:mb-8">
                                Stay tuned for events that inspire, engage, and empower.
                            </p>
                            <Suspense fallback={null}>
                                <EventsCalendar />
                            </Suspense>
                        </div>

                        <div className="w-full lg:w-5/12 lg:px-6">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <h2 className="font-wwf text-3xl leading-snug font-normal sm:text-4xl lg:text-[55px] lg:leading-[1.3]">
                                        What's Happening
                                    </h2>
                                </div>
                            </div>

                            <p className="mt-2 mb-8 max-w-prose text-base sm:text-lg lg:mt-0 lg:mb-8">
                                Catch the latest highlights, updates, and moments.
                            </p>

                            <div className="wwf-events__sidebar">
                                <Suspense fallback={null}>
                                    <UpcomingSlider whatHappenBanners={whatHappenBanners} />
                                </Suspense>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Suspense fallback={null}>
                <MissionPrakSection />
            </Suspense>
            <Suspense fallback={null}>
                <LatestResourceSection />
            </Suspense>
            <Suspense fallback={null}>
                <Testimonial />
            </Suspense>
            <Suspense fallback={null}>
                <WhyPlanetSection whyOnePlanetContentData={whyOnePlanetContentData} />
            </Suspense>
            <Suspense fallback={null}>
                <TopLearners />
            </Suspense>
            <Footer />
        </>
    );
}

StudentDemo.layout = (page: React.ReactNode) => <AppLayout children={page} />;