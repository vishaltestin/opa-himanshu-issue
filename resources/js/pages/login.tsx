import Footer from '@/components/Footer';
import LoginForm from '@/components/LoginForm';
import AppLayout from '@/layout/AppLayout';
import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function Login() {
    return (
        <>
            {/* <HeaderStudent /> */}
            <div className="w-full pb-16 md:pb-0">
                <div className="grid grid-cols-1 items-center md:grid-cols-2">
                    <div className="relative">
                        {/* Illustration */}
                        <div className="h-[28rem] w-full md:h-[39rem]">
                            <img
                                loading="lazy"
                                src="/images/login-new.webp"
                                alt="Login Page Image"
                                className="h-full w-full object-left object-cover md:object-fill"
                            />
                        </div>
                        <LoginIssuePopup />
                    </div>
                    <div className="-mt-70 px-3 md:mt-0 relative">
                        <div className="flex w-full flex-col rounded-2xl border bg-white px-4 py-4 md:border-none md:px-16 md:py-0">
                            <LoginForm />
                            <p className="mt-10 text-center text-sm">
                                Don't Have an account?{' '}
                                <Link
                                    href={route('register')}
                                    className="text-base font-bold text-[var(--wwf-secondry)] underline hover:text-[var(--wwf-secondry)]/80"
                                >
                                    Register Now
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

export const LoginIssuePopup = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [isDismissed, setIsDismissed] = useState(false);

    useEffect(() => {
        // Adds a slight delay before sliding in for a smoother user experience
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 500);

        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => {
        // Slide out animation
        setIsVisible(false);
        // Remove from DOM after animation completes (500ms)
        setTimeout(() => {
            setIsDismissed(true);
        }, 500);
    };

    if (isDismissed) return null;

    return (
        <div
            className={`absolute left-6 top-6 z-50 w-80 max-w-[calc(100vw-3rem)] transform rounded-xl bg-white p-5 shadow-2xl ring-1 ring-gray-200 transition-all duration-500 ease-out ${
                isVisible ? 'translate-x-0 opacity-100' : '-translate-x-[120%] opacity-0'
            }`}
            role="alert"
        >
            <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Facing login issues?</h3>
                <button
                    onClick={handleClose}
                    className="ml-4 inline-flex rounded text-gray-400 hover:text-gray-600 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    aria-label="Close"
                >
                    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
                If you were registered on our previous website, please reset your password using your registered email or phone number to continue.
            </p>
        </div>
    );
};

Login.layout = (page: React.ReactNode) => <AppLayout children={page} />;
