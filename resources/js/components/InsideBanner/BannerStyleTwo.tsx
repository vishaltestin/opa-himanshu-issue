import Button2 from '@/components/Button';

interface BannerStyleTwoProps {
    title?: string;
    tag?: string;
    subTitle?: string;
    introtext?: string;
    bannerImage?: string;
    buttonText?: string;
    handleScroll?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export default function BannerStyleTwo({
    title,
    tag,
    subTitle,
    bannerImage,
    introtext,
    handleScroll,
    buttonText,
}: BannerStyleTwoProps) {
    return (
        <div className="relative w-full overflow-hidden border-b bg-white">
            <img
                 src={bannerImage}
                loading="lazy"
                className="h-full min-h-40 w-full object-cover object-right sm:min-h-96 sm:object-center md:min-h-108"
            />
            <div className="relative z-1 h-full w-full sm:absolute overflow-hidden sm:overflow-auto sm:top-0 sm:left-0 sm:-translate-x-0 sm:-translate-y-0">
                <div className="pointer-events-none absolute top-[-10%] left-[-10%] h-full w-full rounded-full bg-purple-200/30 blur-3xl sm:hidden"></div>
                <div className="pointer-events-none absolute right-[-10%] bottom-[-10%] h-full w-full rounded-full bg-indigo-200/30 blur-3xl sm:hidden"></div>
                <div className="flex h-full w-full flex-col items-center justify-center sm:flex-row sm:justify-start">
                    <div className="relative z-4 order-2 flex flex-col items-center px-3 py-8 text-center sm:order-1 sm:w-1/2 sm:items-start sm:pl-10 sm:text-start md:py-0 md:pl-20">
                        {/* <span className="mb-1 hidden rounded-full bg-[var(--wwf-secondry)]/20 px-4 py-1 text-sm font-semibold text-[var(--wwf-secondry)] sm:inline-block">
                            {tag}
                        </span> */}
                        {subTitle || title ? (
                            <h1 className="mb-4 max-w-[34ch] font-wwf text-3xl text-primary sm:block md:text-[54px] leading-9 md:leading-14">{subTitle ? subTitle : title}</h1>
                        ) : (
                            <div className="mb-4 h-8 w-3/4 md:max-w-[32ch] animate-pulse rounded bg-gray-300/50 sm:block md:h-12"></div>
                        )}
                        {introtext ? (
                            <p className="text-black sm:mb-6 sm:text-white md:mb-8 md:pr-12 md:text-xl">{introtext}</p>
                        ) : (
                            <div className="w-full space-y-2 sm:mb-6 md:mb-8 md:pr-12">
                                <div className="h-4 w-full animate-pulse rounded bg-gray-300/50 md:h-6"></div>
                                <div className="h-4 w-5/6 animate-pulse rounded bg-gray-300/50 md:h-6"></div>
                            </div>
                        )}
                        {/* <Button2
                            onClick={handleScroll}
                            variant="secondary"
                            className="hidden text-primary sm:flex md:px-6 md:pt-[0.6rem] md:pb-[0.6rem]"
                        >
                            {buttonText}
                        </Button2> */}
                    </div>
                </div>
            </div>
        </div>
    );
}
