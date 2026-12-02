// import Footer from '@/components/Footer';
import HomePage3 from '@/components/HomePage3';
import { useHomeData } from '@/hooks/useHomeData';
import AppLayout from '@/layout/AppLayout';
import { Head } from '@inertiajs/react';
import { lazy, Suspense } from 'react';
const Footer = lazy(() => import('@/components/Footer'));
const Cta = lazy(() => import('@/components/Cta'));

export default function Welcome() {
    const { homeBanners, courseMenus, expandingCards, pageContent, isLoading } = useHomeData();

    return (
        <>
            <Head title="One Planet Academy | WWF-India | A digital learning destination for environment and sustainability">
                <meta
                    name="description"
                    content="One planet academy is a unique learning platform as it brings together the best resources for learning as well as teaching about the environment."
                />
            </Head>
            <HomePage3 homeBanners={homeBanners} courseMenus={courseMenus} expandingCards={expandingCards} pageContent={pageContent} />
            <Suspense fallback={null}>
                <Cta />
            </Suspense>
            <Suspense fallback={null}>
                <Footer cta={true} />
            </Suspense>
        </>
    );
}

Welcome.layout = (page: React.ReactNode) => <AppLayout children={page} />;
