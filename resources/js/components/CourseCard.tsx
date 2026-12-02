import { Link } from '@inertiajs/react';
import { ArrowRight, ArrowRightToLine, BookMarked, CheckCircle, Clock3, GraduationCap, Languages, Puzzle, UserRound } from 'lucide-react';
import { HtmlContent } from './HtmlContent';
import { useEffect, useRef, useState } from 'react';

interface CourseCardProps {
    title: string;
    alias: string;
    description: string;
    videoUrl?: string;
    imageUrl?: string;
    modules?: string;
    parentTitle?: string;
    parentAlias?: string;
    isEnrolled?: boolean;
    modules_list?: any;
    grade?: string;
    duration?: string;
}


const CourseCard = ({
    title,
    alias,
    description,
    modules_list,
    videoUrl,
    imageUrl,
    modules,
    parentTitle,
    parentAlias,
    isEnrolled,
    grade,
    duration
}: CourseCardProps) => {

    const hasVideo = Boolean(videoUrl);

    const getEmbedUrl = (url: string | undefined) => {
        if (!url) return "";

        const regExp =
            /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        const videoId =
            match && match[2].length === 11 ? match[2] : null;

        if (!videoId) return "";

        return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&rel=0&modestbranding=1&showinfo=0`;
    };


    return (
        <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[#c1c1c1] bg-[#F7F8FA] p-1.5 transition-all " tabIndex={0}>
            {/* Media (Video or Image) */}
            <div className="relative shrink-0 h-53 md:h-60 overflow-hidden rounded-t-md">
                    {hasVideo ? (
                        // <iframe
                        //     width="100%"
                        //     src={getEmbedUrl(videoUrl)}
                        //     className="aspect-video h-full w-full object-cover"
                        //     title={`Trailer: ${title}`}
                        //     frameBorder="0"
                        //     allow="autoplay; encrypted-media"
                        //     referrerPolicy="strict-origin-when-cross-origin"
                        //     allowFullScreen
                        // ></iframe>
                        <CourseVideo videoUrl={videoUrl} title={title} />
                    ) : (
                        <img src={imageUrl} referrerPolicy='no-referrer' loading='lazy' alt={title} className="h-full w-full object-cover" />
                    )}

                <div className="bg-[var(--wwf-secondry)] absolute top-2.5 right-2.5 z-1 rounded-sm px-2.5 py-1 text-[15px] text-sm font-semibold text-white capitalize">{parentTitle}</div>

            </div>

            {/* Content */}
            <div className="flex h-full flex-col items-start gap-1.5 p-3 md:p-5">
                <div className="flex w-full items-start justify-between">
                    <h3 className="text-xl md:text-2xl line-clamp-1 md:line-clamp-none font-semibold">{title}</h3>
                </div>
                {description ? (
                    <p className="mb-4 line-clamp-2">{description}</p>
                ) : (
                    <p className="mb-4 line-clamp-2">Explore diverse habitats and learn the basics of wildlife tracking.</p>
                )}

                {modules ? (
                    <div className='flex w-full justify-between items-center custom-border-top-bottom px-0.5 py-2'>
                        {modules_list ? (

                            <div className="flex items-center gap-2 text-[13px]">
                                <i className='bi bi-journal-bookmark'></i>
                                <span>{modules_list?.[0]}</span>
                            </div>
                        ) : (
                            <HtmlContent html={modules} className="course-module-list-1" />
                        )}
                        {/* <HtmlContent html={modules} className="course-module-list-1" /> */}
                        <p className='flex items-center gap-2 text-[13px]'>
                            <i className="bi bi-clock"></i>
                            {duration}
                        </p>
                    </div>
                ) : (
                    <div className="flex-1 flex items-end w-full">
                        <div className="flex w-full items-center justify-between border-t border-b border-[#c1c1c1] px-0.5 py-2">
                            <div className="flex items-center gap-2 text-[13px]">
                                <i className="bi bi-journal-bookmark"></i>
                                <span>1 Modules</span>
                            </div>
                            <div className="flex items-center gap-2 text-[13px]">
                                <i className="bi bi-clock"></i>
                                <span>30 Minutes</span>
                            </div>
                        </div>
                    </div>
                )}

            </div>
            <div className="no-scrollbar absolute top-0 left-0 z-[3] flex h-full w-full origin-bottom scale-y-0 flex-col items-start justify-center gap-4 overflow-x-hidden overflow-y-scroll rounded-xl bg-[url('/images/e-lib-bg.webp')] bg-cover bg-center bg-no-repeat p-5 md:p-[31px_27px_31px] transition-all duration-300 group-hover:scale-y-100 group-focus:scale-y-100">
                <div className="flex flex-col items-start justify-center gap-4">
                    <h3 className="text-xl md:text-2xl font-semibold text-white">{title}</h3>
                    {description ? (
                        <p className="mb-4 text-white line-clamp-2 md:line-clamp-3">
                            {description}
                        </p>
                    ) : (
                        <p className="mb-4 text-white">
                            Explore diverse habitats and learn the basics of wildlife tracking.
                        </p>
                    )}
                </div>
                {modules ? (
                    // <div className='flex flex-col gap-3'>
                    //     <HtmlContent html={modules} className="[&_ul]:grid [&_ul]:grid-cols-2 [&_ul]:text-white [&_ul_li]:flex [&_ul_li]:items-center [&_ul_li]:gap-2 [&_ul_li_i]:shrink-0" />
                    //     <ul className='grid grid-cols-2 w-full items-start'>
                    //         <li className='flex items-start gap-2 text-white'>
                    //             <i className="bi bi-mortarboard shrink-0"></i>
                    //             {grade?.split(',').join(', ')}
                    //         </li>
                    //         <li className='flex items-center gap-2 text-white'>
                    //             <i className="bi bi-clock shrink-0"></i>
                    //             {duration}
                    //         </li>
                    //     </ul>
                    // </div>
                    <div className='flex flex-col gap-4 w-full'>
                        {/* ROW 1: Module, Language, and Duration */}
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm w-full">
                            {modules_list ? (
                                <div className="flex gap-6 shrink-0 text-white text-sm">
                                    {modules_list?.map((item: string, i: number) => (
                                        <span key={i} className="flex items-center gap-2">
                                            <i className={item.includes('Modules') ? 'bi bi-journal-bookmark' : 'bi bi-translate'}></i>
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <HtmlContent
                                    html={modules}
                                    className="[&_ul]:flex [&_ul]:gap-6 [&_ul]:text-white [&_ul_li]:flex [&_ul_li]:items-center [&_ul_li]:gap-2 [&_ul_li_i]:shrink-0"
                                />
                            )}
                            {/* We change the internal UL to flex instead of grid so it sits inline with the duration */}
                            {/* <HtmlContent
                                html={modules}
                                className="[&_ul]:flex [&_ul]:gap-6 [&_ul]:text-white [&_ul_li]:flex [&_ul_li]:items-center [&_ul_li]:gap-2 [&_ul_li_i]:shrink-0"
                            /> */}


                            {/* Duration item moved here to be on the same line */}
                            <div className='flex items-center gap-2 text-white text-sm'>
                                <i className="bi bi-clock shrink-0"></i>
                                <span>{duration}</span>
                            </div>
                        </div>

                        {/* ROW 2: Grade (Full Width) */}
                        <div className='flex items-start gap-2 text-sm md:text-base text-white w-full border-t border-white/10 pt-2'>
                            <i className="bi bi-mortarboard shrink-0"></i>
                            <span className="break-words">
                                {grade?.split(',').join(', ')}
                            </span>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-2 w-full">
                        <div className="flex items-center gap-2 text-white">
                            <i className="bi bi-journal-bookmark"></i>
                            <span>+1 Modules</span>
                        </div>
                        <div className="flex items-center gap-2 text-white">
                            <i className="bi bi-translate"></i>
                            <span>English, Hindi</span>
                        </div>
                        <div className="flex items-center gap-2 text-white">
                            <i className="bi bi-clock"></i>
                            <span>30 Minutes</span>
                        </div>
                        <div className="flex items-center gap-2 text-white">
                            <i className="bi bi-mortarboard"></i>
                            <span>Class: 1-5</span>
                        </div>
                    </div>
                )}

                <div className="flex w-full flex-col gap-6">
                    <div className="mt-2.5 flex w-full justify-between gap-6 overflow-hidden rounded-[10px]">
                        <Link
                            href={`/${parentAlias}/${alias}`}
                            className="flex flex-1 items-center justify-center gap-2 rounded-[10px] border-2 border-white py-2 font-semibold text-white transition-all hover:bg-white focus:bg-white focus:text-black hover:text-black"
                        >
                            Explore
                            <ArrowRight strokeWidth={1} />
                        </Link>
                        {/* <Link href={`${parentAlias}/${alias}`} className="course-card-button green flex-1">
                            <span className="flex items-center justify-center gap-2">
                                Join Now
                                <ArrowRightToLine strokeWidth={1} />
                            </span>
                        </Link> */}
                        {isEnrolled ? (
                            <div className="course-card-button green flex-1">
                                <span className="flex items-center justify-center gap-2">
                                    Enrolled
                                    <CheckCircle size={18} />
                                </span>
                            </div>
                        ) : (
                            <Link href={`/${parentAlias}/${alias}`} className="course-card-button green flex-1">
                                <span className="flex items-center justify-center gap-2">
                                    Join Now
                                    <ArrowRightToLine strokeWidth={1} />
                                </span>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseCard;




export function CourseVideo({ videoUrl, title }: any) {
  const ref = useRef(null);
  const [loadVideo, setLoadVideo] = useState(false);

  const getVideoId = (url: any) => {
    const regExp =
      /^.*(youtu.be\/|v\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url?.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const videoId = getVideoId(videoUrl);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoadVideo(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="w-full h-full">
      {loadVideo && videoId ? (
        <iframe
          className="w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&rel=0&modestbranding=1&showinfo=0`}
          title={title}
          allow="autoplay; encrypted-media"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <img
          src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
          loading="lazy"
          className="w-full h-full object-cover"
          alt={title}
        />
      )}
    </div>
  );
}