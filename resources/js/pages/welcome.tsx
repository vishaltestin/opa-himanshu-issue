import Cta from '@/components/Cta';
import Footer from '@/components/Footer';
// import HomePage4 from '@/components/HomePage4';

export default function Welcome() {
    return (
        <>
            {/* <HomePage4 /> */}
            <Cta />
            <Footer cta={true} />
        </>
    );
}
