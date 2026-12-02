import Button from './Button'
import { useContentByAlias } from '@/hooks/useContent';
import { getTextFromHtml } from '@/lib/getTextFromHtml';

// interface CtaProps {
//   BagdeText?: string
//   title?: string
//   description?: string
//   bgImg?: string
// }

const Cta = () => {
  const { data: cTAContent } = useContentByAlias('get-started-now');
  const cTAContentData = cTAContent?.ContentData;
  // console.log("cta", cTAContentData)
  return (
    <section className="cta-section max-w-7xl mx-auto w-full" style={{backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url('${cTAContentData?.img1}')`}}>
      <div className="cta-container">
        <div className="cta-image-container">
          <img
            src={cTAContentData?.img}
            alt="Wildlife Learning"
            className="cta-image"
            loading='lazy'
          />
        </div>
        <div className="cta-content">
          <div className="get-started-text">
            {cTAContentData?.title}
          </div>
          <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal font-wwf mb-4">
            {cTAContentData?.introtext}
          </h2>
          <p className="cta-description">
            {getTextFromHtml(cTAContentData?.article_description)}
          </p>
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center sm:justify-start">
            <Button variant='secondary-white' href='/login'>
              Join Now
            </Button>
          </div>
        </div>
      </div>
      <div className='w-40 absolute bottom-0 left-1/2 -translate-x-1/2 sm:hidden'>
        <img
          src={cTAContentData?.img}
          alt="Wildlife Learning"
          className="w-full h-auto object-contain"
          loading='lazy'
        />
      </div>
    </section >
  )
}

export default Cta