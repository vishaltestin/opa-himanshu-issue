
import {
    DialogContent
} from '@/components/ui/dialog';
import { Link, usePage } from '@inertiajs/react';
import LoginModalForm from './LoginModalForm';

function LoginModal() {
    const { url } = usePage();

    return (
        <>
            <DialogContent className="sm:max-w-lg">
                <div className="flex w-full justify-center items-center md:py-10">
                    <div className="w-full flex flex-col md:px-6 justify-center h-full">
                        <LoginModalForm />
                        <p className="mt-10 text-center text-sm">
                            Don't Have an account? {' '}
                            {url === '/learn-for-nature/child-safeguarding-policy' ? (
                                <Link href={route('register-child-safeguard')} className="font-bold text-base text-[var(--wwf-secondry)] underline hover:text-[var(--wwf-secondry)]/80">
                                    Register Now
                                </Link>
                            ) : (
                                <Link href={route('register')} className="font-bold text-base text-[var(--wwf-secondry)] underline hover:text-[var(--wwf-secondry)]/80">
                                    Register Now
                                </Link>
                            )}
                        </p>
                    </div>
                </div>
            </DialogContent>
        </>
    );
}

export default LoginModal;
