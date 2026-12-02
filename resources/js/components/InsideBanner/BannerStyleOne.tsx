import Button2 from '@/components/Button';
import { highlightText } from '../HighlightText';

interface BannerStyleOneProps {
    title?: string;
    tag?: string;
    subTitle?: string;
    introtext?: string;
    bannerImage?: string;
    buttonText?: string;
    handleScroll?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export default function BannerStyleOne({title, tag, subTitle, bannerImage, introtext, handleScroll, buttonText}: BannerStyleOneProps) {
    return (
        <div className="relative w-full overflow-hidden border-b bg-[#EFf1FE]">
            <div className="pointer-events-none absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-purple-200/30 blur-3xl"></div>
            <div className="pointer-events-none absolute right-[-10%] bottom-[-10%] h-[600px] w-[600px] rounded-full bg-indigo-200/30 blur-3xl"></div>

            <div className="relative mx-auto max-w-full">
                <div className="flex flex-col items-center sm:flex-row">
                    <div className="relative z-4 order-2 flex flex-col items-center px-3 py-8 text-center sm:order-1 sm:w-1/2 sm:items-start sm:pl-14 sm:text-start md:py-0 md:pl-28">
                        <span className="mb-1 hidden rounded-full bg-[var(--wwf-secondry)]/20 px-4 py-1 text-sm font-semibold text-[var(--wwf-secondry)] sm:inline-block">
                            {tag}
                        </span>
                        <h1 className="mb-4 hidden font-wwf text-3xl sm:block md:text-5xl">{highlightText(subTitle, title)}</h1>
                        <p className="mb-0 sm:mb-4 md:mb-8 md:pr-12 md:text-xl">{introtext}</p>
                        <Button2 onClick={handleScroll} variant="secondary" className="hidden sm:flex md:px-6 md:pt-[0.6rem] md:pb-[0.6rem]">
                            {buttonText}
                        </Button2>
                    </div>
                    <div className="relative order-1 w-full sm:order-2 sm:w-1/2">
                        <div className="intro-banner-img flex h-50 w-full items-center overflow-hidden sm:h-72 md:h-108 md:max-h-108">
                            <img height={475} src={bannerImage} loading="lazy" className="h-full w-full object-cover object-center" />
                        </div>
                        <div className="absolute top-1/2 left-1/2 flex h-full w-full -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center sm:hidden">
                            <span className="mb-1 rounded-full bg-[#dae5d8] px-4 py-1 text-sm font-semibold text-[var(--wwf-primary)]">
                                {tag}
                            </span>
                            <h1 className="mb-4 font-wwf text-3xl md:text-5xl px-4 text-center sm:text-start sm:px-0">{highlightText(subTitle, title)}</h1>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
