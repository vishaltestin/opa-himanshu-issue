import Footer from '@/components/Footer';
import RegisterForm from '@/components/RegisterForm';
import RegisterFormChildSafeguard from '@/components/RegisterFormChildSafeguard';
import AppLayout from '@/layout/AppLayout';
import { Link } from '@inertiajs/react';

export default function RegisterPage() {
    return (
        <>
            {/* <HeaderStudent /> */}
            <div className="w-full pb-16 md:pb-0">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    {/* <div className=""> */}
                        <div className="relative h-[28rem] md:sticky md:top-0 md:transition-transform md:duration-500 ease-out md:h-screen">
                            <img src="/images/signup-new.webp" alt="Illustration" className="h-full w-full object-[15%] object-cover md:object-fill" />
                        </div>
                    {/* </div> */}
                    <div className="px-3 z-1 -mt-70 md:mt-0 md:py-16 relative">
                        <div className="flex w-full flex-col px-4 md:px-16 bg-white border md:border-none rounded-2xl py-4 md:py-0">
                            <RegisterFormChildSafeguard />
                            <p className="mt-10 text-center text-sm">
                                Already have an account? {' '}
                                <Link href='/learn-for-nature/child-safeguarding-policy' className="font-bold text-base underline text-[var(--wwf-secondry)] hover:text-[var(--wwf-secondry)]/80">
                                    Login
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}


RegisterPage.layout = (page: React.ReactNode) => <AppLayout children={page} />;