"use client"

import { useState, useEffect } from "react"
import { X, Clock, Calendar, ArrowUpRight, BookOpen, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { format } from "date-fns"

interface BlogPost {
    title: string
    description: string
    thumbnail: string
    date: string
    readTime: string
    slug: string
}

// const latestBlog: BlogPost = {
//     title: "Monsoon Buzz: What Animals Do When It Rains",
//     description:
//         "The skies darken and a cool breeze picks up. As the first raindrops hit the earth, suddenly, everything feels different. We reach for umbrellas, sip on piping hot chai, and find comfort in cozy corners.",
//     thumbnail: "/images/nn-1.jpeg",
//     date: "Jul 28, 2025",
//     readTime: "5 min",
//     slug: "#",
// }



export function LatestNuggetPopup({ data }: { data: any[] | undefined }) {
    const [isOpen, setIsOpen] = useState(false)
    const [isAnimating, setIsAnimating] = useState(false)

    const latestBlog = data?.[0];


    useEffect(() => {
        const timer = setTimeout(() => {
            setIsOpen(true)
            setIsAnimating(true)
        }, 30000)

        return () => clearTimeout(timer)
    }, [])

    const handleClose = () => {
        setIsAnimating(false)
        setTimeout(() => setIsOpen(false), 300)
    }

    if (!isOpen) return null

    return (
        <div className="hidden md:block fixed bottom-6 right-6 z-50">
            <div
                className={`relative w-80 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_12px_20px_rgba(0,0,0,0.3)] transition-all duration-500 ${isAnimating ? "translate-y-0 translate-x-0 opacity-100" : "translate-y-4 translate-x-4 opacity-0"
                    }`}
            >
                {/* Close Button */}
                <button
                    onClick={handleClose}
                    className="absolute right-3 cursor-pointer top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-neutral-400 shadow-sm backdrop-blur-sm transition-all hover:bg-neutral-100 hover:text-neutral-600"
                    aria-label="Close popup"
                >
                    <X className="h-3.5 w-3.5" />
                </button>

                {/* Image with overlay content */}
                <div className="relative">
                    <img
                        src={latestBlog?.image}
                        alt={latestBlog.title}
                        className="aspect-[16/9] w-full object-fill"
                    />
                    {/* <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" /> */}

                    {/* Badge on image */}
                    <div className="absolute left-0 bottom-3">
                        <div className="flex items-center gap-1.5 bg-white px-2.5 py-1 shadow-sm">
                            <BookOpen className="h-3 w-3 text-[var(--wwf-primary)]" />
                            <span className="text-xs font-medium text-neutral-700">Latest Nugget</span>
                        </div>
                    </div>

                    {/* Meta info on image */}
                    {/* <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 text-xs text-white/90">
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{latestBlog.date}</span>
            </div>
            <div className="h-0.5 w-0.5 rounded-full bg-white/60" />
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{latestBlog.readTime}</span>
            </div>
          </div> */}
                </div>

                {/* Content Section */}
                <div className="p-4">
                    <div className="mb-3 flex items-center w-full justify-between gap-2 text-sm text-black">
                        <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-[var(--wwf-primary)]" />
                            <span>{format(latestBlog.postdate, "dd MMM yyyy")}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>5 min</span>
                        </div>
                    </div>
                    <h3 className="mb-1.5 font-semibold leading-snug text-neutral-900 line-clamp-2">
                        {latestBlog.title}
                    </h3>

                    <p className="mb-4 text-sm text-black line-clamp-2">{latestBlog.short}</p>

                    {/* Action Button */}
                    <Button
                        asChild
                        size="sm"
                        className="group w-full gap-2 rounded-lg bg-neutral-900 font-medium text-white transition-all hover:bg-neutral-800"
                    >
                        <a href={latestBlog.slug}>
                            Read Article
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </a>
                    </Button>
                </div>
            </div>
        </div>
    )
}
