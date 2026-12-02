import React from 'react';
import { Clock, ArrowRight, Hash, User, Calendar, CircleArrowUp } from 'lucide-react';
import Button from './Button';

// Mock Data for Blog Posts
const BLOG_POSTS = [
    {
        id: 1,
        title: "Monsoon Buzz: What Animals Do When It Rains",
        excerpt: "The skies darken and a cool breeze picks up. As the first raindrops hit the earth, suddenly, everything feels different. We reach for umbrellas, sip on piping hot chai, and find comfort in cozy corners.",
        date: "Jul 28, 2025",
        readTime: "4 min read",
        tags: ["Gardening", "Urban", "Food"],
        image: "/images/nn-1.jpeg", // Gardening
        author: "WWF"
    },
    {
        id: 2,
        title: "The Great Indian Flyway: Why Birds Migrate Thousands of Kilometres",
        excerpt: "When winter rolls in up north, life gets tough for birds. Food? Gone. Raising chicks? Way too risky. So they pack up and fly thousands of kilometres south to find warmer, easier places to live.",
        date: "Oct 11, 2025",
        readTime: "9 min read",
        tags: ["Energy", "Science", "Renewable"],
        image: "/images/nn-2.jpg", // Wind Energy
        author: "WWF"
    },
    {
        id: 3,
        title: "Stories of Action for a Thriving World – April 2025",
        excerpt: "At WWF-India’s Environment Education, we believe in the power of learning to inspire action. Whether it’s students championing sustainability",
        date: "Apr 07, 2025",
        readTime: "5 min read",
        tags: ["Wildlife", "Nature", "Biology"],
        image: "/images/nn-3.jpg", // Nature/Bees
        author: "WWF"
    }
];

// Badge/Tag Component
const Tag = ({ label }) => (
    <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer">
        <Hash size={10} className="mr-1 opacity-50" />
        {label}
    </span>
);

// Single Blog Card Component with Hover Reveal
const BlogCard = ({ post }) => {
    return (
        <article className="group flex flex-col h-full bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 border border-slate-100">

            {/* Image Container - With Floating Date Badge */}
            <div className="relative overflow-hidden aspect-video">
                <div className="absolute inset-0 bg-[var(--wwf-primary)]/0 group-hover:bg-[var(--wwf-primary)]/10 transition-colors z-10 duration-500" />
                <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-fill transform transition-transform duration-700 group-hover:scale-110"
                />
                {/* Floating Date Badge */}
                <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <Calendar size={14} className="text-[var(--wwf-primary)]" />
                    {post.date}
                </div>
            </div>

            {/* Content Section */}
            <div className="flex flex-col flex-grow p-6 relative">

                {/* Top Meta: Tags only (Date moved to image) */}
                {/* <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 2).map((tag) => (
                        <Tag key={tag} label={tag} />
                    ))}
                </div> */}
                {/* <div className="flex w-full mb-4">
                    <div className="flex items-center gap-1 text-xs text-slate-400">
                        <Clock size={14} />
                        {post.readTime}
                    </div>
                </div> */}

                {/* Title */}
                <h3 className="text-xl font-semibold text-black mb-3 group-hover:text-[var(--wwf-primary)] transition-colors duration-300">
                    {post.title}
                </h3>

                {/* Excerpt */}
                <p className="line-clamp-2 mb-8 flex-grow">
                    {post.excerpt}
                </p>

                {/* Interactive Footer - The "Swap" Effect */}
                {/* <div className="border-t border-slate-100 pt-4 mt-auto relative h-8 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-between transition-all duration-500 transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                        <span className="text-sm font-bold text-[var(--wwf-secondry)]">Read Article</span>
                        <button className="p-1 rounded-full bg-[var(--wwf-secondry)]text-[var(--wwf-secondry)] group-hover:bg-[var(--wwf-secondry)] group-hover:text-white transition-colors duration-300">
                            <ArrowRight size={16} />
                        </button>
                    </div>

                </div> */}
                <div className="border-t border-stone-100 pt-4 mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-medium text-stone-400">
                        <Clock size={14} />
                        {post.readTime}
                    </div>

                    <div className="flex items-center gap-1 text-sm font-bold text-stone-400 group-hover:text-[var(--wwf-secondry)] transition-colors duration-300 cursor-pointer">
                        Read Article
                        <ArrowRight size={16} className="transform transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                </div>
            </div>
        </article>
    );
};

// Main Section Component
const BlogSection = () => {
    return (
        <section className="pb-28">
            <div className="max-w-7xl mx-auto w-full">
                {/* <p className="mb-1.5 inline-flex items-center rounded-sm bg-[var(--wwf-secondry)] px-2 py-0.5 text-sm font-semibold tracking-[3px] text-white sm:text-[15px]">
                    For Educators <CircleArrowUp strokeWidth={2} className="ms-1 size-4.5 rotate-45" />
                </p> */}
                <span className="px-3 py-1 rounded-full bg-[var(--wwf-secondry)]/10 text-[var(--wwf-secondry)] text-xs font-bold">
                    For Teachers & Educators
                </span>
                {/* Minimalist Header */}
                <div className="mb-10 flex w-full flex-col items-start justify-between gap-4 md:flex-row md:items-center">

                    <div className="flex flex-col md:flex-row md:items-center">
                        <div className='flex items-center justify-between w-full lg:w-auto'>
                            <h2 className="font-wwf mb-2 text-4xl flex-shrink-0 leading-snug font-normal sm:text-4xl md:mb-4 md:text-6xl md:leading-[1.3]">
                                Latest Nuggets
                            </h2>
                            <Button variant="tertiary" className='inline-flex sm:hidden'>View More</Button>

                        </div>
                        <img src="/images/arrow.png" alt="" loading="lazy" className="hidden h-20 rotate-[-9deg] lg:block" />
                        <p className="mt-2 max-w-prose md:mt-0 md:ml-8">
                            Choose from our carefully designed courses that will make learning <br className="hidden md:block" />
                            about the environment and teaching about it fun and easy to understand.
                        </p>
                    </div>

                    {/* Right section */}
                    <div className="our-course_right flex w-full justify-center lg:justify-start lg:w-auto items-center gap-3 self-start md:self-center">
                        {/* <Select>
                                <SelectTrigger className="px-12 lg:px-8 !h-13 lg:!h-16 border border-[var(--wwf-primary)] rounded-full sm:w-36 text-[18px]">
                                    <SelectValue placeholder="Select Course Type" className='text-[18px]' />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="nature">Learn for Nature</SelectItem>
                                    <SelectItem value="teach">Learn for Teach</SelectItem>
                                </SelectContent>
                            </Select> */}
                        <Button variant="tertiary" className='hidden sm:inline-flex'>Explore</Button>
                    </div>
                </div>

                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {BLOG_POSTS.map((post) => (
                        <BlogCard key={post.id} post={post} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BlogSection;