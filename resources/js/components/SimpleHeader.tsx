import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { LanguageSelector } from './LanguageSelector';
import UserProfileDropdown from './UserProfileDropdown';

import { useAuthStore } from '@/store/authStore';
import { AnimatePresence, motion } from 'framer-motion';
import BottomNav from './BottomNav';
import FontControl from './FontControl';
import LoginModal from './LoginModal';
import { Dialog, DialogTrigger } from './ui/dialog';

type HeaderStudentProps = {
    className?: string;
};

const SimpleHeader = ({ className }: HeaderStudentProps) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [expanded, setExpanded] = useState<Record<string, boolean>>({});

    const { role, user, isAuthenticated } = useAuthStore();

    const userRole = role;

    const { wwf_id, first_name, avatar, email } = user || {};


    useEffect(() => {
        const header = document.querySelector('.header-sticky');
        if (!header) return;

        let lastScroll = 0;

        const handleScroll = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const isSmallScreen = window.innerWidth <= 768;

            if (isSmallScreen) {
                if (scrollTop < lastScroll && scrollTop > 100) {
                    header.classList.add('is-sticky');
                } else if (scrollTop > lastScroll) {
                    header.classList.remove('is-sticky');
                }

                if (scrollTop < 100) {
                    header.classList.remove('is-sticky');
                }
            } else {
                if (scrollTop > 350) {
                    header.classList.add('is-sticky');
                } else {
                    header.classList.remove('is-sticky');
                }
            }

            lastScroll = scrollTop;
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <BottomNav />
            <nav className="header black-header">
                <div className="px-3 sm:px-6 lg:px-12">
                    <div className="navbar-container">
                        <div className="absolute top-0 left-0 -z-1 flex h-1/2 w-full items-center justify-start"></div>
                        {/* Logo Section (Left Side) */}
                        <Link href={route('home')} className="navbar-logo absolute top-0 z-1">
                            <img src="/images/WWF_Logo.webp" alt="One Planet Academy Logo" className="h-18 w-auto md:h-[105px] xl:h-[122px]" />
                        </Link>

                        <div className="flex-1">
                            <div className="navbar-right z-1">
                                <div className="navbar-top-row flex-1">
                                    <div className="hidden shrink-0 items-center gap-5 min-[1150px]:flex">
                                        <FontControl />
                                        <img src="/images/cap-logo.jpeg" alt="" className="h-10 rounded-sm" />
                                    </div>

                                    <div className="bottom-row-right">
                                        {!isAuthenticated ? (
                                            <>
                                                {/* <Link href={route('login')}>
                                                    <button className="custom-border-2-primary rounded-lg px-3 pt-0.5 pb-1 font-wwf text-lg text-white transition-colors active:bg-primary sm:px-4">
                                                        <p>Login / Sign Up</p>
                                                    </button>
                                                </Link> */}
                                                <Dialog>
                                                    <DialogTrigger asChild>
                                                        <button className="custom-border-2-primary rounded-lg px-3 pt-0.5 pb-1 font-wwf text-lg text-white transition-colors active:bg-primary sm:px-4">
                                                            <p>Login / Sign Up</p>
                                                        </button>
                                                    </DialogTrigger>
                                                    <LoginModal />
                                                </Dialog>
                                            </>
                                        ) : (
                                            <UserProfileDropdown isMobile={false} role={userRole} user={{ wwf_id, first_name, avatar, email }} className='!right-0' />
                                        )}
                                    </div>
                                </div>
                                {/* Bottom Row: Navigation Items */}
                                <div className="navbar-bottom-row pt-0" style={{ gap: '10px' }}>
                                    <div className="navbar-menu">
                                        <Link href={route('home')} className="navbar-link dropdown-trigger">
                                            Home
                                        </Link>
                                    </div>

                                    <div className="vertical-divider mx-2"></div>

                                    {!isAuthenticated ? (
                                        <>
                                            {/* <Link href={route('login')}>
                                                <button className="login-register-ver-2 outline-btn">
                                                    <p>Login</p>
                                                </button>
                                            </Link> */}
                                            <Dialog>
                                                <DialogTrigger asChild>
                                                    <button className="login-register-ver-2 outline-btn">
                                                        <p>Login</p>
                                                    </button>
                                                </DialogTrigger>
                                                <LoginModal />
                                            </Dialog>

                                            <Link href={route('register-child-safeguard')}>
                                                <button className="login-register-ver-2">
                                                    <p>Signup</p>
                                                </button>
                                            </Link>
                                        </>
                                    ) : (
                                        <UserProfileDropdown isMobile={false} role={userRole} user={{ wwf_id, first_name, avatar, email }} className='!right-0' />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
            <nav className={cn('header header-sticky black-header', className)}>
                <div className="mx-auto px-3 lg:px-6">
                    <div className="navbar-containe py-2 lg:py-4">
                        <Link href={route('home')} className="navbar-logo sm:w-[100px]">
                            <img src="/images/WWF_Logo.webp" alt="One Planet Academy Logo" className="absolute top-0 h-18 w-auto lg:h-[105px]" />
                        </Link>

                        {/* <div className="navbar-right flex-1">
                            <Link href={route('home')} className="navbar-link dropdown-trigger">
                               Home
                            </Link>
                            <div className="navbar-bottom-row">
                                {!isAuthenticated ? (
                                    <>
                                        <Link href={route('login')}>
                                            <button className="login-register-ver-2 outline-btn">
                                                <p>Login</p>
                                            </button>
                                        </Link>

                                        <Link href={route('register')}>
                                            <button className="login-register-ver-2">
                                                <p>Signup</p>
                                            </button>
                                        </Link>
                                    </>
                                ) : (
                                    <UserProfileDropdown isMobile={false} role={userRole} user={{ wwf_id, first_name, avatar, email }} />
                                )}
                            </div>
                        </div> */}
                        <div className="navbar-right flex-1">
                            {/* Top Row: Consumer, Search, Icons, Contact */}
                            <div className="navbar-top-row">
                                {/*Menu Toggle */}
                                <div className="bottom-row-right">
                                    {!isAuthenticated ? (
                                        <>
                                            {/* <Link href={route('login')}>
                                                <button className="custom-border-2-primary rounded-lg px-3 pt-0.5 pb-1 font-wwf text-lg text-white transition-colors active:bg-primary sm:px-4">
                                                    <p>Login / Sign Up</p>
                                                </button>
                                            </Link> */}
                                            <Dialog>
                                                <DialogTrigger asChild>
                                                    <button className="custom-border-2-primary rounded-lg px-3 pt-0.5 pb-1 font-wwf text-lg text-white transition-colors active:bg-primary sm:px-4">
                                                        <p>Login / Sign Up</p>
                                                    </button>
                                                </DialogTrigger>
                                                <LoginModal />
                                            </Dialog>
                                        </>
                                    ) : (
                                        <UserProfileDropdown isMobile={false} role={userRole} user={{ wwf_id, first_name, avatar, email }} className='!right-0' />
                                    )}
                                </div>
                            </div>

                            {/* Bottom Row: Navigation Items */}
                            <div className="navbar-bottom-row">
                                <div className="navbar-menu">
                                    <Link href={route('home')} className="navbar-link dropdown-trigger">
                                        Home
                                    </Link>
                                </div>

                                <div className="vertical-divider"></div>
                                {!isAuthenticated ? (
                                    <>
                                        {/* <Link href={route('login')}>
                                            <button className="login-register-ver-2 outline-btn">
                                                <p>Login</p>
                                            </button>
                                        </Link> */}

                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <button className="login-register-ver-2 outline-btn">
                                                    <p>Login</p>
                                                </button>
                                            </DialogTrigger>
                                            <LoginModal />
                                        </Dialog>

                                        <Link href={route('register-child-safeguard')}>
                                            <button className="login-register-ver-2">
                                                <p>Signup</p>
                                            </button>
                                        </Link>
                                    </>
                                ) : (
                                    <UserProfileDropdown isMobile={false} role={userRole} user={{ wwf_id, first_name, avatar, email }} className='!right-0' />
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <div className="relative h-full w-full">
                            {/* Overlay with Fade In/Out */}
                            <motion.div
                                className="fixed top-0 left-0 z-[9999] h-screen w-full bg-[rgba(0,0,0,0.5)]"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.35 }}
                                onClick={() => setIsMobileMenuOpen(false)}
                            />

                            {/* Sliding Drawer */}
                            <motion.div
                                className="overflow-style-none fixed top-0 right-0 z-[10000] h-full w-4/5 overflow-x-hidden overflow-y-auto bg-white p-3 transition-all duration-300 ease-in-out"
                                initial={{ x: '100%' }}
                                animate={{ x: 0 }}
                                exit={{ x: '100%' }}
                                transition={{ duration: 0.35, ease: ['linear'] }}
                            >
                                {/* Close Button */}
                                <button
                                    className="menu-close self-end text-2xl text-black transition hover:text-red-500"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <i className="bi bi-x"></i>
                                </button>

                                <div className="flex items-center gap-6">
                                    <LanguageSelector />
                                </div>
                                {!isAuthenticated && (
                                    <div className="mt-8 flex flex-col gap-2">
                                        {/* <Link href={route('login')}>
                                            <button className="login-register-ver-2 outline-btn flex w-full justify-center">
                                                <p>Login</p>
                                            </button>
                                        </Link> */}
                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <button className="login-register-ver-2 outline-btn flex w-full justify-center">
                                                    <p>Login</p>
                                                </button>
                                            </DialogTrigger>
                                            <LoginModal />
                                        </Dialog>
                                        <Link href={route('register-child-safeguard')}>
                                            <button className="login-register-ver-2 flex w-full justify-center">
                                                <p>SignUp</p>
                                            </button>
                                        </Link>
                                    </div>
                                )}
                            </motion.div>
                        </div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default SimpleHeader;
