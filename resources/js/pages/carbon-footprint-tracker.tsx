import Button2 from '@/components/Button';
import React, { useRef, useState } from 'react';


import { Head, Link } from '@inertiajs/react';

import { highlightText } from '@/components/HighlightText';
import { HtmlContent } from '@/components/HtmlContent';
import { useContentByAlias } from '@/hooks/useContent';
import AppLayout from '@/layout/AppLayout';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowRight, Award, Building2, ClipboardCheck, ClipboardList, Download, Droplets, FileText, Leaf, Lightbulb, School, Sparkles, TreePine, Wind, Zap } from 'lucide-react';

export default function AboutUs() {

    const [openItem, setOpenItem] = useState<string | undefined>(undefined);

    const sectionRef = useRef<HTMLDivElement>(null);

    const [feedbackDialogOpen, setFeedbackDialogOpen] = useState(false);
    const [feedback, setFeedback] = useState("");


    const { data } = useContentByAlias("about-us");

    const content = data?.ContentData;


    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault(); // 👈 prevent default anchor navigation
        sectionRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    return (
        <>
            <Head title="Carbon Footprint Calculator | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />
            <section className="relative w-full overflow-hidden bg-[#f8fafc]">
                <div className="absolute inset-0 bg-[radial-gradient(at_top_left,_#f36c4210_0%,_transparent_50%),_radial-gradient(at_top_right,_#f36c4220_0%,_transparent_50%),_radial-gradient(at_bottom_left,_#f36c4215_0%,_transparent_50%),_radial-gradient(at_bottom_right,_#f36c4205_0%,_transparent_50%)]"></div>
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute top-10 left-10 w-32 h-32 bg-[#f36c42] rounded-full opacity-[0.06] animate-float-slow blur-xl"></div>
                    <div className="absolute bottom-20 right-10 w-56 h-56 bg-[#f36c42] rounded-full opacity-[0.06] animate-float-medium blur-xl"></div>
                    <div className="absolute top-[20%] right-[15%] w-16 h-16 border-4 border-[#f36c42]/20 rounded-xl rotate-12 animate-float-fast"></div>
                    <div className="absolute bottom-[30%] left-[10%] w-20 h-20 border-8 border-orange-200/30 rounded-full animate-float-medium"></div>
                    <div className="absolute top-[15%] left-[25%] w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[26px] border-b-[#f36c42]/20 rotate-45 animate-float-slow"></div>
                    <div className="absolute right-[5%] bottom-[10%] grid grid-cols-4 gap-3 opacity-20 animate-float-slow">
                        {[...Array(16)].map((_, i) => (
                            <div key={i} className="w-1.5 h-1.5 bg-[#f36c42] rounded-full"></div>
                        ))}
                    </div>
                    <div className="grid-pattern absolute inset-0 opacity-[0.03]"></div>
                </div>
                <div className="py-18 flex flex-col items-center justify-center text-center px-4 relative z-10">
                    <div className="relative z-10 max-w-4xl mx-auto animate-fade-in-up">
                        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm border border-slate-200/50 text-[var(--wwf-primary)] font-bold text-xs tracking-wide uppercase">
                            {/* <Sparkles size={14} /> */}
                            <span>One Planet Academy</span>
                        </div>
                        <h1 className="text-4xl font-wwf md:text-7xl text-slate-900 leading-snug mb-2">
                            Carbon
                            <span className="text-[var(--wwf-primary)]"> Footprint </span>
                            Calculator
                        </h1>
                        <p className="text-xl text-black mx-auto leading-relaxed">
                            A <span className="font-semibold">carbon footprint</span> is the total amount of greenhouse gases
                            (like carbon dioxide and methane) released into the atmosphere because of our daily activities.
                        </p>
                        <div className="flex flex-wrap justify-center gap-3 mt-6">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-sm font-medium text-accent-foreground">
                                <TreePine className="w-4 h-4 text-primary" />
                                <span>Track Emissions</span>
                            </div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-sm font-medium text-accent-foreground">
                                <Wind className="w-4 h-4 text-primary" />
                                <span>Reduce Impact</span>
                            </div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-sm font-medium text-accent-foreground">
                                <Droplets className="w-4 h-4 text-primary" />
                                <span>Go Green</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <main className="min-h-screen bg-background">
                {/* Hero Section with Definition */}
                <section className="px-4 pb-12 pt-10 md:pt-18 md:px-8 md:pb-20">
                    <div className="mx-auto max-w-7xl sm:max-w-6xl">
                        {/* Definition Box */}
                        {/* <div className="mb-16 rounded-xl border border-primary/20 bg-gradient-to-r from-primary/5 to-primary/10 p-6 md:p-8 hover:border-primary/40 transition-colors">
                            <div className="flex gap-4">
                                <Leaf className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                                <div>
                                    <p className="text-sm md:text-base leading-relaxed text-foreground">
                                        A <span className="font-semibold">carbon footprint</span> is the total amount of greenhouse gases
                                        (like carbon dioxide and methane) released into the atmosphere because of our daily activities.
                                    </p>
                                </div>
                            </div>
                        </div> */}

                        {/* Daily Activities Impact */}
                        <div className="mb-16 space-y-6">
                            {/* <p className="text-base md:text-lg leading-relaxed text-foreground flex gap-3">
                                <Zap className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                                <span>
                                    Every time we turn on a light, drive to school, or throw something in the trash, we contribute to our
                                    carbon footprint.
                                </span>
                            </p>

                            <p className="text-base md:text-lg leading-relaxed text-foreground flex gap-3">
                                <Building2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                                <span>
                                    School events — whether a sports day, an annual function, or an art exhibition — also have a carbon
                                    footprint. The electricity used, food served or wasted, decoration used, and so on all leave an
                                    environmental impact.
                                </span>
                            </p> */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:px-8">

                                {/* Card 1: Daily Impact */}
                                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start gap-4 transition-all hover:shadow-md hover:border-green-100">
                                    <div className="rounded-xl aspect-video w-full overflow-hidden bg-[var(--wwf-primary)]/10 flex-shrink-0">
                                        <img src="/images/CFC-1.webp" alt="" className='w-full h-full object-cover' />
                                    </div>
                                    <p className="text-gray-700 leading-relaxed font-medium pt-1">
                                        Every time we turn on a light, drive to school, or throw something in the trash, we contribute to our carbon footprint.
                                    </p>
                                </div>

                                {/* Card 2: School Events */}
                                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start gap-4 transition-all hover:shadow-md hover:border-green-100">
                                    <div className="rounded-xl aspect-video w-full overflow-hidden bg-[var(--wwf-primary)]/10 flex-shrink-0">
                                        <img src="/images/CFC-2.webp" alt="" className='w-full h-full object-cover' />
                                    </div>
                                    <p className="text-gray-700 leading-relaxed font-medium pt-1">
                                        School events — whether a sports day, an annual function, or an art exhibition — also have a carbon footprint. The electricity used, food served or wasted, decoration used, and so on all leave an environmental impact.
                                    </p>
                                </div>

                            </div>

                            <p className="text-base md:text-lg italic leading-relaxed mx-auto flex justify-center mt-8 gap-3">
                                <Lightbulb className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                                <span>But what if your school could track and reduce that impact?</span>
                            </p>
                        </div>

                        {/* Main CTA */}
                        <div className="mb-16 py-4 border-l-2 sm:border-l-4 border-l-primary pl-6">
                            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
                                Here's WWF-India's innovative Carbon Footprint Calculator for Schools!
                            </h2>
                        </div>

                        {/* Instructions Box */}
                        <div className="rounded-xl bg-secondary/40 sm:p-6 md:p-8 mb-12 border border-secondary/60">
                            <p className="text-base md:text-lg leading-relaxed text-foreground mb-8">
                                Use this simple digital tool to plan your school event, make choices that reduce the event's overall
                                carbon footprint, and earn recognition from WWF-India as a Climate Champion School. Follow these steps:
                            </p>

                            {/* Steps */}
                            {/* <div className="space-y-6">
                                <Step
                                    number="1"
                                    icon={ClipboardList}
                                    title="Plan your school event."
                                    content="Enter details to get an estimate of the emissions your event might generate. Plus, you'll get simple, practical suggestions on how to cut the carbon for a Carbon Conscious event."
                                    linkText="Click here"
                                    linkAction="to fill up the pre-event form."
                                />

                                <Step
                                    number="2"
                                    icon={Droplets}
                                    title="Record the event's environmental impact."
                                    content="After your school event, enter data on transportation used, electricity consumed, and other parameters, to calculate the emissions generated. You'll also get insights on how to do better next time!"
                                    linkText="Click here"
                                    linkAction="to fill up the post-event form."
                                />

                                <Step
                                    number="3"
                                    icon={Award}
                                    title="Earn recognition as a Climate Champion School that hosts Carbon Conscious events:"
                                    content="Schools that actively use the calculator to track and reduce their emissions generated at school events will be recognised by WWF-India as Climate Champion Schools."
                                />
                            </div> */}
                            <div className="grid lg:grid-cols-3 gap-8 relative mt-12">
                                <div className="hidden md:block absolute top-40 left-0 w-full h-1 bg-[var(--wwf-primary)]/20"><div className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-[var(--wwf-primary)] to-[var(--wwf-primary)]/70" style={{ clipPath: "polygon(0px 0px, 100% 0px, 85% 100%, 0% 100%)" }}></div></div>

                                <div className="flex flex-col items-center">
                                    <div className="flex justify-center mb-3">
                                        {/* <div className="flex items-center text-xl font-bold text-white justify-center w-16 h-16 rounded-full bg-[var(--wwf-primary)] shadow-lg hover:shadow-xl hover:scale-110 duration-300 transition-all">
                                            <ClipboardList />
                                        </div> */}
                                        <div className="flex items-center text-xl font-bold text-white justify-center size-24 overflow-hidden rounded-full bg-[var(--wwf-primary)] shadow-lg hover:shadow-xl hover:scale-110 duration-300 transition-all">
                                            <img src="/images/CFC-3.webp" alt="" className='w-full h-full object-cover' />
                                        </div>
                                    </div>
                                    <p className='font-bold text-lg mb-4'>Step: 1</p>
                                    <div
                                        className="bg-white z-1 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col h-full"
                                    >
                                        <div className="p-6 flex flex-col h-full">
                                            <div className="flex items-center mb-3">
                                                <h3 className="font-bold text-slate-900">
                                                    Plan your school event.
                                                </h3>
                                            </div>

                                            <p className="text-slate-800 mb-4 font-medium">
                                                Enter details to get an estimate of the emissions your event might generate. Plus, you'll get simple, practical suggestions on how to cut the carbon for a Carbon Conscious event. <br /><Link href='/carbon-footprint-tracker/pre-form' className="font-medium text-primary underline cursor-pointer hover:no-underline">Click here</Link>{" "}to fill up the pre-event form.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col items-center">
                                    <div className="flex justify-center mb-3">
                                        {/* <div className="flex items-center text-xl font-bold text-white justify-center w-16 h-16 rounded-full bg-[var(--wwf-primary)] shadow-lg hover:shadow-xl hover:scale-110 duration-300 transition-all">
                                            <Droplets />
                                        </div> */}
                                        <div className="flex items-center text-xl font-bold text-white justify-center size-24 overflow-hidden rounded-full bg-[var(--wwf-primary)] shadow-lg hover:shadow-xl hover:scale-110 duration-300 transition-all">
                                            <img src="/images/CFC-4.webp" alt="" className='w-full h-full object-cover' />
                                        </div>
                                    </div>
                                    <p className='font-bold text-lg mb-4'>Step: 2</p>
                                    <div
                                        className="bg-white z-1 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col h-full"
                                    >
                                        <div className="p-6 flex flex-col h-full">
                                            <div className="flex items-center mb-3">
                                                <h3 className="font-bold text-slate-900">
                                                    Record the event's environmental impact.
                                                </h3>
                                            </div>

                                            <p className="text-slate-800 mb-4 font-medium">
                                                After your school event, enter data on transportation used, electricity consumed, and other parameters, to calculate the emissions generated. You'll also get insights on how to do better next time! <Link href='/carbon-footprint-tracker/post-form' className="font-medium text-primary underline cursor-pointer hover:no-underline">Click here</Link>{" "}to fill up the pre-event form.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col items-center">
                                    <div className="flex justify-center mb-3">
                                        {/* <div className="flex items-center text-xl font-bold text-white justify-center w-16 h-16 rounded-full bg-[var(--wwf-primary)] shadow-lg hover:shadow-xl hover:scale-110 duration-300 transition-all">
                                            <Award />
                                        </div> */}
                                        <div className="flex items-center text-xl font-bold text-white justify-center size-24 overflow-hidden rounded-full bg-[var(--wwf-primary)] shadow-lg hover:shadow-xl hover:scale-110 duration-300 transition-all">
                                            <img src="/images/CFC-5.webp" alt="" className='w-full h-full object-cover' />
                                        </div>
                                    </div>
                                    <p className='font-bold text-lg mb-4'>Step: 3</p>
                                    <div
                                        className="bg-white z-1 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col h-full"
                                    >
                                        <div className="p-6 flex flex-col h-full">
                                            <div className="flex items-center mb-3">
                                                <h3 className="font-bold text-slate-900">
                                                    Earn recognition as a Climate Champion School that hosts Carbon Conscious events.
                                                </h3>
                                            </div>

                                            <p className="text-slate-800 mb-4 font-medium">
                                                Schools that actively use the calculator to track and reduce their emissions generated at school events will be recognised by WWF-India as Climate Champion Schools.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Download Section */}
                        <div className="mb-12 flex justify-center items-center gap-3 p-4 rounded-lg bg-background custom-border-slate-200 w-auto mx-auto">
                            <Download className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <p className="text-base leading-relaxed text-foreground">
                                Don't know where to begin?{" "}
                                <a href='https://docs.google.com/document/d/1_Hd4zdJNNUTesNr1c3HZ7We_QWnM_3sV8R8l8RISPfY/edit?tab=t.0' target='_blank' className="font-medium text-primary underline cursor-pointer hover:no-underline">Click here</a>{" "}
                                to download the user manual for step-by-step guidance.
                            </p>
                        </div>

                        {/* Final Message */}
                        <div className="mb-12 p-6 rounded-lg bg-primary/5 border border-primary/20">
                            <p className="text-base leading-relaxed text-foreground">
                                By using this unique tool, your school can take{" "}
                                <span className="font-semibold">impactful steps toward environmental responsibility</span> and be part of
                                the global effort for climate action.{" "}
                                <span className="font-bold text-primary">
                                    Host a Carbon Conscious school event and join WWF-India's League of Climate Champion Schools today!
                                </span>
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col justify-center sm:flex-row gap-4">
                            <Button size="lg" className="gap-2 px-8 h-14 text-sm sm:text-lg" asChild>
                                <Link href='/carbon-footprint-tracker/pre-form'>
                                    <FileText className="w-5 h-5" />
                                    Start Planning Your Event Here
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" asChild className="gap-2 px-8 h-14 text-sm sm:text-lg border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                                <Link href='/carbon-footprint-tracker/post-form'>
                                    <ClipboardCheck className="w-5 h-5" />
                                    Submit Your Event's Final Data Here
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}


function Step({
    number,
    icon: Icon,
    title,
    content,
    linkText,
    linkAction,
}: {
    number: string
    icon: React.ComponentType<{ className?: string }>
    title: string
    content: string
    linkText?: string
    linkAction?: string
}) {
    return (
        <div className="rounded-lg border border-border/50 bg-background p-6 hover:shadow-md hover:border-primary/30 transition-all">
            <div className="flex gap-4">
                <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm flex-shrink-0">
                        {number}
                    </div>
                    <Icon className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                </div>
                <div className="flex-1">
                    <h3 className="font-bold text-foreground mb-2">
                        Step {number}: {title}
                    </h3>
                    <p className="text-foreground mb-2">{content}</p>
                    {linkText && linkAction && (
                        <p className="text-foreground">
                            <span className="font-medium text-primary underline cursor-pointer hover:no-underline">{linkText}</span>{" "}
                            {linkAction}
                        </p>
                    )}
                </div>
            </div>
        </div>
    )
}


AboutUs.layout = (page: React.ReactNode) => <AppLayout children={page} />;