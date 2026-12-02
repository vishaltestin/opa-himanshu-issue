import axios from '@/lib/api';
import { Link } from '@inertiajs/react';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, Leaf, Zap } from 'lucide-react';

const QuickToolWidget = () => {
    // const { data, isLoading } = useQuery({
    //     queryKey: ['cfc-form-count'],
    //     queryFn: async () => {
    //         const res = await axios.get('/form-counts');
    //         return res.data;
    //     },
    // });

    // const totalCount = data?.data?.total_count || 0;
    // const preCount = data?.data?.pre_count || 0;
    // const postCount = data?.data?.post_count || 0;

    return (
        <div>
            <div className="space-y-6 rounded-2xl border border-slate-200 bg-sky-50 p-6 shadow-sm">
                <div className="custom-border-bottom-1 flex items-center gap-2 pb-4">
                    <Zap className="text-amber-500" size={20} fill="currentColor" />
                    <h3 className="text-lg font-bold text-stone-900">Quick Tools</h3>
                </div>
                {/* 1. Climate Action Toolkit */}
                <div className="group relative overflow-hidden rounded-2xl bg-white p-5">
                    <div className="mb-3 flex items-start justify-between">
                        <div>
                            <p className="mb-1 text-xs font-bold tracking-wider text-stone-400 uppercase">Climate Action Toolkit</p>
                            <h4 className="text-lg leading-snug font-bold text-stone-800">Carbon Footprint Calculator</h4>
                        </div>

                        <div className="rounded-xl bg-white p-2 shadow-sm">
                            <Zap size={18} className="text-sky-500" fill="currentColor" />
                        </div>
                    </div>

                    <p className="mb-4 text-sm leading-relaxed">
                        By using this unique tool, your school can take impactful steps toward environmental responsibility and be part of the global
                        effort for climate action.
                    </p>

                    <Link href='/carbon-footprint-tracker' className="inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-sky-600 transition-all group-hover:gap-2">
                        Explore
                        <ArrowRight size={14} />
                    </Link>
                </div>
                {/* 2. Carbon Footprint Tracker */}
                {/* <div className="group relative overflow-hidden rounded-2xl bg-emerald-50 p-5">
                    <div className="mb-2 flex items-start justify-between">
                        <div>
                            <p className="mb-1 text-xs font-bold tracking-wider text-stone-400 uppercase">Impact</p>
                            <h4 className="text-3xl font-bold text-stone-800">
                                12.5 <span className="text-sm font-medium text-stone-500">kg</span>
                            </h4>
                        </div>
                        <div className="rounded-xl bg-white p-2 shadow-sm">
                            <Leaf size={20} className="text-[var(--wwf-primary)]" />
                        </div>
                    </div>
                    <p className="flex items-center text-xs font-medium text-emerald-600">
                        <ArrowRight size={12} className="mr-1 -rotate-45" /> CO₂ Reduced this month
                    </p>
                </div> */}
                {/* <div className="relative overflow-hidden rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition-all hover:shadow-md">
                    <div className="mb-4 flex items-start justify-between">
                        <div>
                            <p className="mb-1 text-[11px] font-bold tracking-wider text-emerald-500 uppercase">Total Submissions</p>
                            <div className="flex items-baseline gap-2">
                                <h4 className="text-4xl font-semibold tracking-tight text-stone-800">
                                    {isLoading ? <span className="animate-pulse text-stone-300">...</span> : totalCount}
                                </h4>
                                <span className="text-sm font-medium text-stone-600">Total Forms</span>
                            </div>
                        </div>
                        <div className="rounded-xl bg-emerald-50 p-2.5">
                            <Leaf size={20} className="text-emerald-500" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                        <div className="flex flex-col">
                            <span className="mb-0.5 text-sm font-bold tracking-wider text-stone-700">Pre-Event</span>
                            <span className="text-xl font-bold text-black">{isLoading ? '-' : preCount}</span>
                        </div>

                        <div className="flex flex-col border-l border-slate-100 pl-4">
                            <span className="mb-0.5 text-sm font-bold tracking-wider text-stone-700">Post-Event</span>
                            <span className="text-xl font-bold text-black">{isLoading ? '-' : postCount}</span>
                        </div>
                    </div>
                </div> */}
            </div>
        </div>
    );
};

export default QuickToolWidget;
