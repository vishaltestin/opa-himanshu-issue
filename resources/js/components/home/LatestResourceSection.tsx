import { useResource } from '@/hooks/useContent';
import { Link } from '@inertiajs/react';
import Button from '../Button';

export default function LatestResourceSection() {
    const { data: natureNuggetsContent } = useResource('41');

    const listDataContent = natureNuggetsContent?.pages ? natureNuggetsContent.pages.flatMap((page) => page.ContentData || []) : [];

    const latestNuggets = listDataContent?.slice(0, 2);

    return (
        <section className="pt-10 pb-16 lg:pt-16 lg:pb-28">
            <div className="mx-auto max-w-7xl px-4 lg:px-4">
                <div className="grid grid-cols-1 gap-x-6 gap-y-18 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <div className="flex flex-col items-start">
                            <div className="w-full lg:mb-2">
                                <div className="flex flex-shrink-0 flex-col">
                                    <h2 className="mb-2 flex-shrink-0 font-wwf text-4xl leading-snug font-normal sm:text-4xl md:mb-4 md:text-[55px] md:leading-[1.3]">
                                        Latest Resources
                                    </h2>
                                    <p className="mb-8 max-w-prose lg:mb-8">Catch the latest highlights, updates, and moments.</p>
                                </div>
                            </div>

                            <div className="ver-2-event flex flex-col gap-4">
                                {latestNuggets?.map((item: any) => (
                                    <div className="event-list-item" key={item.id}>
                                        <Link href={`resource/nature-nuggets/${item?.alias}`} className="event-item-img">
                                            <img src={item?.img} alt="" loading="lazy" />
                                            <div className="event-item-badge">Nugget</div>
                                        </Link>
                                        <div className="flex flex-col items-start gap-4">
                                            <div>
                                                <h3 className="mb-2 line-clamp-2 text-base font-semibold md:text-xl">{item?.title}</h3>
                                                <p className="line-clamp-2">{item?.introtext}</p>
                                            </div>
                                            <Link className="read-more" href={`resource/nature-nuggets/${item?.alias}`}>
                                                <i className="bi bi-arrow-return-right me-2"></i>
                                                <span className="text">Read More</span>
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="w-full lg:col-span-7">
                        <div className="flex h-full w-full flex-col items-start">
                            <div className="mb-8 w-full lg:mb-2">
                                <div className="flex flex-shrink-0 flex-col">
                                    <div className="flex w-full items-center justify-center lg:justify-between">
                                        <h2 className="mb-2 flex-shrink-0 text-center font-wwf text-4xl leading-snug font-normal sm:text-4xl md:mb-4 md:text-[55px] md:leading-[1.3] lg:text-start">
                                            Turn a green page!
                                        </h2>
                                        <Button
                                            variant="tertiary"
                                            href="https://naturestore.wwfindia.org/product-category/books/"
                                            target="_blank"
                                            className="hidden lg:inline-flex"
                                        >
                                            Explore
                                        </Button>
                                    </div>
                                    <p className="mt-2 max-w-prose text-center lg:mt-0 lg:mb-4 lg:text-start">
                                        Keen to learn more about nature? Check out our Nature Store for brightly illustrated reads about fascinating
                                        places and species!
                                    </p>
                                </div>
                            </div>

                            <a
                                href="https://naturestore.wwfindia.org/product-category/books/"
                                target="_blank"
                                className="self-book group overflow-hidden"
                            >
                                <img
                                    src="/images/EE-Books-OPA-Banner-02.webp"
                                    alt="self-book"
                                    className="h-full transition-all duration-300 group-hover:scale-105"
                                    loading="lazy"
                                />
                            </a>

                            <Button
                                variant="tertiary"
                                href="https://naturestore.wwfindia.org/product-category/books/"
                                target="_blank"
                                className="mx-auto mt-8 lg:hidden"
                            >
                                Explore
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
