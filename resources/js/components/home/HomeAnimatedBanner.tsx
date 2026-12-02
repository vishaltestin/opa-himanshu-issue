function HomeAnimatedBanner() {
    return (
        <div className="relative flex h-[42vw] items-center justify-center overflow-hidden bg-white">
            <img src="/images/home/Background.webp" alt="" className="absolute" />
            <span className="absolute top-0 left-0 z-1">
                <img src="/images/home/Elements-08.webp" alt="" className="leaf-crawl w-full" />
            </span>
            <span className="relative mb-16 w-170">
                <img src="/images/home/Elements-09.webp" alt="" className="fade-in-up-hero" />
            </span>
            <span className="absolute bottom-0 left-0 z-4 w-134">
                <img src="/images/home/Elements-19.webp" alt="" className="fade-in-up-hero delay-4" />
            </span>
            <span className="absolute bottom-10 left-10 z-3 w-86">
                <img src="/images/home/Elements-10.webp" alt="" className="fade-in-up-hero delay-2" />
            </span>
            <span className="fade-in-up-hero absolute bottom-20 left-50 z-5 w-14 delay-5">
                <img src="/images/home/Elements-20.webp" alt="" className="butterfly" />
            </span>
            <span className="absolute bottom-42 left-0 z-2 flex w-46 justify-center">
                <img src="/images/home/Elements-01.webp" alt="" className="reveal" />
            </span>
            <span className="absolute top-50 left-28 z-2 w-20">
                <img src="/images/home/Elements-06.webp" alt="" className="spin-grow-hero" />
            </span>
            <span className="absolute top-70 left-80 z-2 w-16">
                <img src="/images/home/Elements-07.webp" alt="" className="spin-grow-hero" />
            </span>
            <span className="absolute bottom-40 left-64 z-2 flex w-26 justify-center">
                <img src="/images/home/Elements-02.webp" alt="" className="reveal" />
            </span>
            <span className="absolute right-74 bottom-26 z-2 flex w-46 justify-center">
                <img src="/images/home/Elements-03.webp" alt="" className="reveal" />
            </span>
            <span className="absolute right-34 bottom-30 z-2 flex w-26 justify-center">
                <img src="/images/home/Elements-04.webp" alt="" className="reveal" />
            </span>
            <span className="absolute right-0 bottom-60 z-2 flex w-26 justify-center">
                <img src="/images/home/Elements-05.webp" alt="" className="reveal" />
            </span>
            <span className="absolute right-0 bottom-0 z-5 w-140">
                <img src="/images/home/Elements-14.webp" alt="" className="fade-in-up-hero delay-2" />
            </span>
        </div>
    );
}

export default HomeAnimatedBanner;
