import { ChevronDown } from 'lucide-react';
import Button from '../Button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';

export default function MissionPrakSection({ mcopContentData }: { mcopContentData: any }) {
    return (
        <section className="bg-[#F7F8FA] py-10 lg:py-20">
            <div className="mx-auto max-w-7xl px-4">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <div className="custom-border-slate-200 h-full w-full overflow-hidden rounded-2xl">
                            <img src={mcopContentData?.img1 || '/images/mcop7/MCOP7-square.webp'} alt="Model Conference of Parties" loading="lazy" />
                        </div>
                    </div>
                    <div className="flex flex-col items-center justify-center text-center md:items-start md:text-start lg:col-span-7">
                        <div className="mb-4 text-center md:text-left">
                            <h2 className="font-wwf text-3xl leading-snug font-normal sm:text-4xl md:text-6xl md:leading-[1.3]">
                                {mcopContentData?.title || 'Model Conference of Parties (MCOP)'}
                            </h2>
                        </div>
                        <p className="mb-4 text-base font-semibold sm:text-lg">
                            {mcopContentData?.introtext}
                        </p>
                        <p className="mb-8">
                           {mcopContentData?.introtext1}
                        </p>
                        <div className="flex items-center gap-4">
                            <Button linkType="a" variant="tertiary" href={mcopContentData?.top_content || 'https://bit.ly/MCOP7_AllYouNeedToKnow'} target="_blank">
                                Learn More
                            </Button>
                            <Button linkType="a" variant="secondary" href={mcopContentData?.right_content || 'https://forms.gle/hc2bQ1KxWANnEgQ67'} target="_blank">
                                Register Now
                            </Button>
                        </div>
                        {/* <DropdownMenu modal={false}>
                            <DropdownMenuTrigger asChild>
                                <button className="mission-prak-btn group/btn py-1 pr-11 pl-5 text-2xl md:py-3 md:pr-14 md:pl-6">
                                    <span>
                                        <p className="mb-1.5 leading-[1]">Register Your School</p>
                                        <div className="absolute top-1/2 right-3 z-1 flex size-5 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--wwf-primary)] text-white transition-all duration-500 group-hover/btn:bg-white group-hover/btn:text-black md:size-7">
                                            <ChevronDown size={16} />
                                        </div>
                                    </span>
                                </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-60" align="center">
                                {['Assam', 'Delhi', 'Goa', 'Karnataka', 'Ladakh', 'Tamil Nadu'].map((item, index) => (
                                    <DropdownMenuItem>
                                        <a href="https://missionprakriti.wwfindia.org/register" target="_blank" className="block h-full w-full">
                                            {item}
                                        </a>
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu> */}
                    </div>
                </div>
            </div>
        </section>
    );
}
