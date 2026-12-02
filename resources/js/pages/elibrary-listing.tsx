import Footer from '@/components/Footer';
import Banner from '@/components/ImageBanner';

export default function Page() {
    const elibraryList = [
        {
            name: 'Living Planet Report 2022 | Youth Edition',
            image: '/images/393px-300px-stories.jpg',
            link: '#',
        },
        {
            name: 'In the Waters of Chambal',
            image: '/images/water.jpg',
            link: '#',
        },
        {
            name: 'You cannot fox Mama Fox (Heritage Day)',
            image: '/images/fox.jpg',
            link: '#',
        },
        {
            name: 'Bob Hoots',
            image: '/images/BOB-HOOTS.jpg',
            link: '#',
        },
        {
            name: 'An Elephant Tale',
            image: '/images/ele.png',
            link: '#',
        },
        {
            name: 'Did he do it',
            image: '/images/DID-HE-DO-IT.png',
            link: '#',
        },
    ];

    return (
        <>
            <Banner title="Stories" />
            <section className="pt-16 pb-28">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-2 flex items-center justify-between">
                        <div className="mb-2 flex w-full flex-col items-start gap-4 md:flex-row md:items-center">
                            <h2 className="font-wwf mb-2 text-3xl leading-snug font-normal sm:text-4xl md:mb-4 md:text-6xl md:leading-[1.3]">
                                Stories
                            </h2>
                            <img src="/images/arrow.png" alt="" className="hidden h-20 rotate-[-9deg] lg:block" loading="lazy" />
                            <p className="mt-2 max-w-prose md:mt-0 md:ml-8">
                                Choose from our huge collection of nature and wildlife storybooks for all age-groups!
                            </p>
                        </div>
                    </div>

                    <section className="mt-5">
                        <div className="mx-auto max-w-7xl">
                            <div className="-mx-3 flex flex-wrap">
                                {elibraryList.map((elibrary, index) => (
                                    <div key={index} className="flex px-3 md:w-1/2 lg:w-1/3 mt-6">
                                        <div className="group flex h-full w-full flex-col overflow-hidden rounded-xl bg-white p-2.5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                                            <div className="relative h-80 max-h-80 overflow-hidden rounded-tl-xl rounded-tr-xl bg-white">
                                                <img
                                                    src={elibrary.image}
                                                    alt=""
                                                    className="h-full w-full object-fill transition-all duration-300"
                                                />
                                            </div>
                                            <div className="relative w-full border-t border-[#c1c1c1] bg-white px-4 py-6">
                                                <a
                                                    href={elibrary.link}
                                                    className="invisible absolute -top-7 right-5 z-1 flex h-14 w-14 items-center justify-center rounded-full border-[6px] border-white bg-[var(--wwf-primary)] leading-0 text-white opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100"
                                                >
                                                    <i className="bi bi-plus-lg animate-pulse text-xl"></i>
                                                </a>
                                                <p className="text-[1.2rem] font-medium text-black transition-all duration-300 group-hover:text-[var(--wwf-primary)]">
                                                    {elibrary.name}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>
            </section>
            <Footer />
        </>
    );
}
