import { CircleArrowUp } from 'lucide-react';
import { memo, useMemo } from 'react';
import DOMPurify from 'dompurify';
import parse from 'html-react-parser';

export default function WhyPlanetSection({whyOnePlanetContentData}: any) {
    return (
        <section className="pb-16 lg:pb-28">
            <div className="relative mx-auto max-w-7xl px-4">
                <div className="pointer-events-none absolute -bottom-60 -left-50 z-[-1] w-1/2 opacity-40">
                    <img src="/images/shape-2.webp" alt="Butterfly" loading="lazy" />
                </div>
                <div className="flex flex-col gap-8 lg:flex-row">
                    <div className="flex flex-col items-center justify-center lg:w-1/3 lg:items-start">
                        <div className="mb-4 flex flex-col items-center lg:items-start">
                            <p className="mb-3 flex items-center rounded-sm bg-[var(--wwf-secondry)] px-2 py-0.5 text-sm font-semibold tracking-[3px] text-white sm:text-[18px] lg:bg-transparent lg:px-0 lg:py-0 lg:text-black">
                                WWF - India <CircleArrowUp strokeWidth={2} className="ms-1 size-4.5 rotate-45" />
                            </p>
                            <h2 className="mb-2 font-wwf text-4xl font-normal sm:text-4xl md:mb-4 md:text-6xl md:leading-[1]">
                                {whyOnePlanetContentData?.title}
                            </h2>
                        </div>

                        <p className="max-w-prose text-center md:mt-0 lg:text-start lg:text-lg">{whyOnePlanetContentData?.introtext}</p>
                    </div>

                    <div className="lg:w-2/3">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
                            {whyOnePlanetContentData && <HtmlContent html={whyOnePlanetContentData?.article_description} />}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export const HtmlContent = memo(({ html = '' }: {html: string}) => {
    const parsed = useMemo(() => {
        if (!html) return null;

        const cleanHtml = DOMPurify.sanitize(html, {
            USE_PROFILES: { html: true, svg: true },
            ADD_TAGS: ['svg', 'path', 'g'],
            ADD_ATTR: ['viewBox', 'preserveAspectRatio', 'fill', 'stroke', 'd', 'transform', 'width', 'height', 'xmlns'],
        });

        return parse(cleanHtml);
    }, [html]);

    return <>{parsed}</>;
});
