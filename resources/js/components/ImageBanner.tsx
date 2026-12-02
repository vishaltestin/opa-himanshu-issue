import React from 'react';

interface BannerProps {
  title?: string;
  videoUrl?: string;
  description?: string;
}

const Banner = ({ title = "Our Courses", videoUrl = "/images/OPA-courses.mp4", description } : BannerProps) => {
  return (
    <section className="relative h-40 flex items-center overflow-hidden">
      {/* Video background */}
      <video 
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay 
        loop 
        muted
        preload='auto'
      >
        <source src={videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
      
      {/* Content */}
      <div className="absolute z-20 w-full flex justify-center">
        <div className="max-w-7xl w-full mx-auto px-4">
          <div className="flex flex-col gap-4">
            <h1 className="text-white text-4xl font-wwf md:text-5xl lg:text-6xl font-medium">
            {title}
          </h1>
          <p className='text-white max-w-prose'>{description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;