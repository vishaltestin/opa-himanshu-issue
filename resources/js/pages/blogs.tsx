import Footer from '@/components/Footer';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { useBlogListing } from '@/hooks/useBlog';
import { useContentByAlias } from '@/hooks/useContent';
import AppLayout from '@/layout/AppLayout';
import { Head } from '@inertiajs/react';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import React, { useRef } from 'react';

export default function Blogs() {
    const sectionRef = useRef<HTMLDivElement>(null);

    const { data: Blogs, isLoading, error } = useBlogListing();
    const { data: banner } = useContentByAlias('blogs');
    const content = banner?.ContentData;

    if (isLoading) return <p className="p-6">Loading blogs...</p>;
    if (error || !Blogs) return <p className="p-6">Failed to load blogs</p>;

    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric',
        });
    };

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault(); // 👈 prevent default anchor navigation
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    return (
        <>
            <Head title="Blogs | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />

            {/* <BannerStyleOne
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage={content?.img1}
                buttonText="Browse Blogs"
            /> */}

            <BannerStyleTwo
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage="/images/Resources-04.webp"
                buttonText="Browse Blogs"
            />

            <div className="scroll-mt-28 pt-16 pb-28" ref={sectionRef} id="target">
                <div className="mx-auto w-full max-w-7xl">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {Blogs?.Blogs?.map((post) => (
                            <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
                                {/* Image Container - With Floating Date Badge */}
                                <div className="relative aspect-video overflow-hidden">
                                    <div className="absolute inset-0 z-10 bg-[var(--wwf-primary)]/0 transition-colors duration-500 group-hover:bg-[var(--wwf-primary)]/10" />
                                    <img
                                        src={post.image || ''}
                                        alt={post.title}
                                        className="h-full w-full transform object-fill transition-transform duration-700 group-hover:scale-110"
                                    />
                                    {/* Floating Date Badge */}
                                    <div className="absolute top-4 left-4 z-20 flex items-center gap-2 rounded-lg bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-sm">
                                        <Calendar size={14} className="text-[var(--wwf-primary)]" />
                                        {formatDate(post.postdate)}
                                    </div>
                                </div>

                                {/* Content Section */}
                                <div className="relative flex flex-grow flex-col p-6">
                                    {/* Title */}
                                    <h3 className="mb-3 text-xl font-semibold text-black transition-colors duration-300 group-hover:text-[var(--wwf-primary)]">
                                        {post.title}
                                    </h3>

                                    {/* Excerpt */}
                                    <p className="mb-8 line-clamp-2 flex-grow">{post.short}</p>
                                    <div className="mt-auto flex items-center justify-between border-t border-stone-100 pt-4">
                                        <div className="flex items-center gap-2 text-xs font-medium text-stone-400">
                                            <Clock size={14} />
                                            {/* {post.readTime} */}5 Min
                                        </div>

                                        <div className="flex cursor-pointer items-center gap-1 text-sm font-bold text-stone-400 transition-colors duration-300 group-hover:text-[var(--wwf-secondry)]">
                                            Read Article
                                            <ArrowRight size={16} className="transform transition-transform duration-300 group-hover:translate-x-1" />
                                        </div>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

Blogs.layout = (page: React.ReactNode) => <AppLayout children={page} />;
