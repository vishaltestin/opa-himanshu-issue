import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useFooterMenu, useSubMenu } from '@/hooks/useMenu';
import { useSubscribe } from '@/hooks/useSubscribe';
import { cn } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from '@inertiajs/react';
import { ArrowRightToLine, Facebook, Instagram, Linkedin, Send, ShieldAlert, Twitter, Youtube } from 'lucide-react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { useForm } from 'react-hook-form';
import z from 'zod';

interface FooterProps {
    cta?: boolean;
}

const schema = z.object({
    email: z.string().trim().toLowerCase().email('Please enter a valid email address').max(255, 'Email cannot exceed 255 characters'),
});

type FormData = z.infer<typeof schema>;

const Footer = ({ cta = false }: FooterProps) => {
    const { data: footerMenuItems, isLoading: isFooterMenuLoading } = useFooterMenu();
    const { data: learnForNatureItems } = useSubMenu('3');
    const { data: teachForNatureItems } = useSubMenu('4');

    // console.log('footermenu', footerMenuItems);

    const quickLinks = footerMenuItems?.find((m) => m.alias === 'quick-links');
    const elibraryLinks = footerMenuItems?.find((m) => m.alias === 'resources');
    const courseLinks = footerMenuItems?.find((m) => m.alias === 'courses');
    const actLinks = footerMenuItems?.find((m) => m.alias === 'act-for-nature');

    return (
        <>
            <footer className={cn('opa-footer', cta ? 'pt-[192px] md:pt-[250px]' : 'pt-10 md:pt-20')}>
                <div className="relative z-2">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="md:hidden">
                            <div className="opa-footer__section">
                                <Accordion type="single" collapsible className="w-full">
                                    {/* Quick Links Mobile */}
                                    {quickLinks && (
                                        <AccordionItem value="quick-links" className="border-gray-700">
                                            <AccordionTrigger className="opa-footer__section-title text-left">{quickLinks.title}</AccordionTrigger>
                                            <AccordionContent>
                                                <ul className="opa-footer__links">
                                                    {quickLinks.children.map((child) => {
                                                        const rawAlias = child.alias || '';
                                                        const cleanPath = `/${rawAlias}`.replace(/\/\/+/g, '/');
                                                        return (
                                                            <li key={child.id}>
                                                                {child.url ? (
                                                                    <a href={`${child.url}`} target="_blank" className="opa-footer__link">
                                                                        <ArrowRightToLine className="opa-footer__link-arrow size-5" /> {child.title}
                                                                    </a>
                                                                ) : (
                                                                    <Link href={cleanPath} className="opa-footer__link">
                                                                        <ArrowRightToLine className="opa-footer__link-arrow size-5" /> {child.title}
                                                                    </Link>
                                                                )}
                                                            </li>
                                                        );
                                                    })}
                                                </ul>
                                            </AccordionContent>
                                        </AccordionItem>
                                    )}

                                    {learnForNatureItems && (
                                        <AccordionItem value="learn-nature" className="border-gray-700">
                                            <AccordionTrigger className="opa-footer__section-title text-left">Learn for Nature</AccordionTrigger>
                                            <AccordionContent>
                                                <ul className="opa-footer__links">
                                                    {learnForNatureItems?.data?.map((item: any) => (
                                                        <li key={item.id}>
                                                            <Link href={`/learn-for-nature/${item.alias}`} className="opa-footer__link">
                                                                <ArrowRightToLine className="opa-footer__link-arrow size-5" /> {item.title}
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </AccordionContent>
                                        </AccordionItem>
                                    )}

                                    {/* Teach for Nature Mobile */}
                                    {teachForNatureItems && (
                                        <AccordionItem value="teach-nature" className="border-gray-700">
                                            <AccordionTrigger className="opa-footer__section-title text-left">Teach for Nature</AccordionTrigger>
                                            <AccordionContent>
                                                <ul className="opa-footer__links">
                                                    {teachForNatureItems?.data?.map((item: any) => (
                                                        <li key={item.id}>
                                                            <Link href={`/teach-for-nature/${item.alias}`} className="opa-footer__link">
                                                                <ArrowRightToLine className="opa-footer__link-arrow size-5" /> {item.title}
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </AccordionContent>
                                        </AccordionItem>
                                    )}

                                    {/* E-Library Mobile */}
                                    {elibraryLinks && (
                                        <AccordionItem value="e-library" className="border-gray-700">
                                            <AccordionTrigger className="opa-footer__section-title text-left">{elibraryLinks.title}</AccordionTrigger>
                                            <AccordionContent>
                                                <ul className="opa-footer__links">
                                                    {elibraryLinks.children.map((child) => (
                                                        <li key={child.id}>
                                                            <Link href={route('resource.list', { type: child.alias })} className="opa-footer__link">
                                                                <ArrowRightToLine className="opa-footer__link-arrow size-5" /> {child.title}
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </AccordionContent>
                                        </AccordionItem>
                                    )}

                                    {/* Courses Mobile */}
                                    {courseLinks && (
                                        <AccordionItem value="courses" className="hidden border-gray-700 lg:block">
                                            <AccordionTrigger className="opa-footer__section-title text-left">{courseLinks.title}</AccordionTrigger>
                                            <AccordionContent>
                                                <ul className="opa-footer__links">
                                                    {courseLinks.children.map((child) => (
                                                        <li key={child.id}>
                                                            <Link href={route(child.alias)} className="opa-footer__link">
                                                                <ArrowRightToLine className="opa-footer__link-arrow size-5" /> {child.title}
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </AccordionContent>
                                        </AccordionItem>
                                    )}

                                    {/* Act for Nature Mobile */}
                                    {actLinks && (
                                        <AccordionItem value="act" className="border-gray-700 last:border-b-1">
                                            <AccordionTrigger className="opa-footer__section-title text-left">{actLinks.title}</AccordionTrigger>
                                            <AccordionContent>
                                                <ul className="opa-footer__links">
                                                    {actLinks.children.map((child) => (
                                                        <li key={child.id}>
                                                            <a
                                                                href={child.url || '#'}
                                                                target={child.url ? '_blank' : '_self'}
                                                                className="opa-footer__link"
                                                            >
                                                                <ArrowRightToLine className="opa-footer__link-arrow size-5" /> {child.title}
                                                            </a>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </AccordionContent>
                                        </AccordionItem>
                                    )}
                                </Accordion>
                                <div className="mt-4 w-full">
                                    <div className="w-full">
                                        <h5 className="opa-footer__section-title">Stay Connected</h5>
                                        <p className="opa-footer__text mb-3">Join our community of environmental advocates.</p>

                                        {/* <form onSubmit={handleSubmit(onSubmit)} className="opa-footer__newsletter-form">
                                            <input
                                                type="email"
                                                placeholder="Your Email Address"
                                                className="form-control w-full"
                                                {...register('email')}
                                            />

                                            {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}

                                            <button
                                                type="submit"
                                                className="opa-footer__newsletter-btn flex cursor-pointer items-center justify-center gap-3"
                                                disabled={isSubscribeLoading}
                                            >
                                                {isSubscribeLoading ? (
                                                    'Subscribing...'
                                                ) : (
                                                    <>
                                                        <Send size={16} />
                                                        Subscribe
                                                    </>
                                                )}
                                            </button>
                                        </form> */}
                                        <NewsletterForm />

                                        <div className="opa-footer__social-links">
                                            <a
                                                href="https://www.facebook.com/wwfindia/"
                                                target="_blank"
                                                className="opa-footer__social-link"
                                                title="Facebook"
                                                rel="noreferrer"
                                            >
                                                <Facebook size={18} />
                                            </a>
                                            <a href="#" target="_blank" className="opa-footer__social-link" title="YouTube" rel="noreferrer">
                                                <Youtube size={18} />
                                            </a>
                                            <a
                                                href="https://www.instagram.com/wwfindia/"
                                                target="_blank"
                                                className="opa-footer__social-link"
                                                title="Instagram"
                                                rel="noreferrer"
                                            >
                                                <Instagram size={18} />
                                            </a>
                                            <a
                                                href="https://x.com/WWFINDIA"
                                                target="_blank"
                                                className="opa-footer__social-link"
                                                title="Twitter"
                                                rel="noreferrer"
                                            >
                                                <Twitter size={18} />
                                            </a>
                                            <a href="#" target="_blank" className="opa-footer__social-link" title="LinkedIn" rel="noreferrer">
                                                <Linkedin size={18} />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Desktop: original layout (hidden on small screens) */}
                        <div className="hidden flex-col flex-wrap md:flex lg:flex-row">
                            {/* Quick Links */}
                            <div className="w-full lg:w-3/4">
                                <div className="flex flex-col flex-wrap md:flex-row">
                                    {/* Quick Links Column */}
                                    <div className="mb-6 w-full md:mb-0 md:w-1/2 lg:w-1/4">
                                        <div className="opa-footer__section">
                                            {quickLinks && (
                                                <>
                                                    <h5 className="opa-footer__section-title">{quickLinks.title}</h5>
                                                    <ul className="opa-footer__links">
                                                        {quickLinks.children.map((link) => (
                                                            <li key={link.id}>
                                                                {link.url ? (
                                                                    <a href={`${link.url}`} target="_blank" className="opa-footer__link">
                                                                        <ArrowRightToLine className="opa-footer__link-arrow size-5" /> {link.title}
                                                                    </a>
                                                                ) : (
                                                                    <Link href={`/${link.alias}`} className="opa-footer__link">
                                                                        <ArrowRightToLine className="opa-footer__link-arrow size-5" /> {link.title}
                                                                    </Link>
                                                                )}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </>
                                            )}
                                        </div>
                                    </div>

                                    {/* E-Library Column 1 */}
                                    <div className="mb-6 w-full md:mb-0 md:w-1/2 lg:w-2/4">
                                        <div className="opa-footer__section">
                                            {elibraryLinks && (
                                                <>
                                                    <h5 className="opa-footer__section-title">{elibraryLinks.title}</h5>
                                                    <ul className="opa-footer__links grid grid-cols-2">
                                                        {elibraryLinks.children.map((link) => (
                                                            <li key={link.id}>
                                                                {link.url ? (
                                                                    <a href={`${link.url}`} target="_blank" className="opa-footer__link">
                                                                        <ArrowRightToLine className="opa-footer__link-arrow size-5" />
                                                                        {link.title}
                                                                    </a>
                                                                ) : (
                                                                    <Link
                                                                        href={route('resource.list', { type: link.alias })}
                                                                        className="opa-footer__link"
                                                                    >
                                                                        <ArrowRightToLine className="opa-footer__link-arrow size-5" />
                                                                        {link.title}
                                                                    </Link>
                                                                )}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </>
                                            )}
                                        </div>
                                    </div>

                                    {/* Courses & Action Column */}
                                    <div className="w-full md:w-1/2 lg:w-1/4">
                                        <div className="opa-footer__section">
                                            {courseLinks && (
                                                <>
                                                    <h5 className="opa-footer__section-title">{courseLinks.title}</h5>
                                                    <ul className="opa-footer__links">
                                                        {courseLinks.children.map((link) => (
                                                            <li key={link.id}>
                                                                {link.url ? (
                                                                    <a href={link.url} className="opa-footer__link" target="_blank">
                                                                        <ArrowRightToLine className="opa-footer__link-arrow size-5" />
                                                                        {link.title}
                                                                    </a>
                                                                ) : (
                                                                    <Link href={route(link.alias)} className="opa-footer__link">
                                                                        <ArrowRightToLine className="opa-footer__link-arrow size-5" />
                                                                        {link.title}
                                                                    </Link>
                                                                )}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </>
                                            )}
                                            {/* <h5 className="opa-footer__section-title">Courses</h5>
                                            <ul className="opa-footer__links">
                                                <li>
                                                    <a href="#" className="opa-footer__link">
                                                        <ArrowRightToLine className="size-5 opa-footer__link-arrow" />
                                                        Teach for Nature
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="#" className="opa-footer__link">
                                                        <ArrowRightToLine className="size-5 opa-footer__link-arrow" />
                                                        Learn for Nature
                                                    </a>
                                                </li>
                                            </ul> */}
                                        </div>

                                        <div className="opa-footer__section">
                                            {actLinks && (
                                                <>
                                                    <h5 className="opa-footer__section-title">{actLinks.title}</h5>
                                                    <ul className="opa-footer__links">
                                                        {actLinks.children.map((link) => (
                                                            <li key={link.id}>
                                                                {link.url ? (
                                                                    <a href={link.url} className="opa-footer__link" target="_blank">
                                                                        <ArrowRightToLine className="opa-footer__link-arrow size-5" />
                                                                        {link.title}
                                                                    </a>
                                                                ) : (
                                                                    <Link href={route(link.alias)} className="opa-footer__link">
                                                                        <ArrowRightToLine className="opa-footer__link-arrow size-5" />
                                                                        {link.title}
                                                                    </Link>
                                                                )}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </>
                                            )}
                                            {/* <h5 className="opa-footer__section-title">Act for Nature</h5>
                                            <a href="#" className="opa-footer__link">
                                                <ArrowRightToLine className="size-5 opa-footer__link-arrow" />
                                                Carbon Calculator
                                            </a> */}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Newsletter */}
                            <div className="mt-8 w-full lg:mt-0 lg:w-1/4">
                                <div className="opa-footer__section">
                                    <h5 className="opa-footer__section-title">Stay Connected</h5>
                                    <p className="opa-footer__text mb-3">Join our community of environmental advocates.</p>

                                    {/* <form onSubmit={handleSubmit(onSubmit)} className="opa-footer__newsletter-form">
                                        <input type="email" placeholder="Your Email Address" className="form-control w-full" {...register('email')} />

                                        {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}

                                        <button
                                            type="submit"
                                            className="opa-footer__newsletter-btn flex cursor-pointer items-center justify-center gap-3"
                                            disabled={isSubscribeLoading}
                                        >
                                            {isSubscribeLoading ? (
                                                'Subscribing...'
                                            ) : (
                                                <>
                                                    <Send size={16} />
                                                    Subscribe
                                                </>
                                            )}
                                        </button>
                                    </form> */}
                                    <NewsletterForm />

                                    <div className="opa-footer__social-links">
                                        <a
                                            href="https://www.facebook.com/wwfindia/"
                                            target="_blank"
                                            className="opa-footer__social-link"
                                            title="Facebook"
                                            rel="noreferrer"
                                        >
                                            <Facebook size={18} />
                                        </a>

                                        <a
                                            href="https://www.instagram.com/wwfindia/"
                                            target="_blank"
                                            className="opa-footer__social-link"
                                            title="Instagram"
                                            rel="noreferrer"
                                        >
                                            <Instagram size={18} />
                                        </a>
                                        <a href="#" target="_blank" className="opa-footer__social-link" title="YouTube" rel="noreferrer">
                                            <Youtube size={18} />
                                        </a>
                                        <a
                                            href="https://x.com/WWFINDIA"
                                            target="_blank"
                                            className="opa-footer__social-link"
                                            title="Twitter"
                                            rel="noreferrer"
                                        >
                                            <Twitter size={18} />
                                        </a>
                                        <a href="#" target="_blank" className="opa-footer__social-link" title="LinkedIn" rel="noreferrer">
                                            <Linkedin size={18} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="opa-footer__bottom">
                        <div className="mx-auto w-full max-w-7xl">
                            {/* <p className="opa-footer__copyright">© 2025 - WWF Academy. All Rights Reserved</p> */}
                            <div className="flex items-center justify-center">
                                <a
                                    className="border-0 px-4 not-last:border-r not-last:border-white/30 hover:text-[var(--wwf-primary)] md:inline-block md:border-r"
                                    href="https://www.wwfindia.org/"
                                    target="_blank"
                                >
                                    WWF India
                                </a>
                                {/* <a
                                    className="hidden px-4 not-last:border-r not-last:border-white/30 hover:text-[var(--wwf-primary)] md:inline-block"
                                    href="#"
                                >
                                    One Planet Academy
                                </a> */}
                                <a
                                    className="hidden px-4 not-last:border-r not-last:border-white/30 hover:text-[var(--wwf-primary)] md:inline-block"
                                    href="https://www.wwfindia.org/privacy_policy/"
                                    target="_blank"
                                >
                                    Privacy Policy
                                </a>
                                <a
                                    className="hidden px-4 not-last:border-r not-last:border-white/30 hover:text-[var(--wwf-primary)] md:inline-block"
                                    href="https://www.wwfindia.org/term_conditions/"
                                    target="_blank"
                                >
                                    Terms and Conditions
                                </a>
                                <a
                                    className="hidden px-4 not-last:border-r not-last:border-white/30 hover:text-[var(--wwf-primary)] md:inline-block"
                                    href="https://www.wwfindia.org/contact/"
                                    target="_blank"
                                >
                                    Contact Us
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default Footer;

export const NewsletterForm = () => {
    const { mutate: subscribe, isPending: isSubscribeLoading } = useSubscribe();

    const { executeRecaptcha } = useGoogleReCaptcha();

    const {
        register,
        handleSubmit,
        reset,
        setError,
        clearErrors,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const onSubmit = async (data: FormData) => {
        clearErrors('root');
        if (!executeRecaptcha) {
            console.warn('reCAPTCHA has not loaded yet.');
            setError('root.captcha', {
                type: 'manual',
                message: 'Security check is still loading. Please wait a moment and try again.',
            });
            return;
        }
        try {
            // 6. Fetch the fresh token specifically for the 'newsletter' action
            const token = await executeRecaptcha('newsletter');

            if (!token) {
                throw new Error('reCAPTCHA token generation returned empty.');
            }

            // 7. Submit data with the fresh token appended to the payload
            subscribe(
                {
                    ...data,
                    'g-recaptcha-response': token,
                },
                {
                    onSuccess: () => reset(),
                    // Note: If you want inline captcha errors from the backend like login,
                    // handle the onError/onSuccess backend response matching here.
                },
            );
        } catch (error) {
            // 8. Catch client-side reCAPTCHA execution failures (e.g., ad-blockers)
            console.error('Failed to execute reCAPTCHA:', error);
            setError('root.captcha', {
                type: 'manual',
                message: 'Unable to verify security check. If you are using a strict ad-blocker, please disable it for this site.',
            });
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="opa-footer__newsletter-form">
            <input
                type="email"
                placeholder="Your Email Address"
                maxLength={255}
                autoComplete="off"
                className="mb-4 h-12 w-full rounded-md bg-white px-4 py-3 text-black"
                {...register('email')}
            />
            {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}

            {errors.root?.captcha && (
                <div className="mb-4 flex items-center rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                    <ShieldAlert className="me-2 size-4 flex-shrink-0" />
                    <span>{errors.root.captcha.message}</span>
                </div>
            )}

            <button
                type="submit"
                className="opa-footer__newsletter-btn flex cursor-pointer items-center justify-center gap-3"
                disabled={isSubscribeLoading}
            >
                {isSubscribeLoading ? (
                    'Subscribing...'
                ) : (
                    <>
                        <Send size={16} />
                        Subscribe
                    </>
                )}
            </button>
        </form>
    );
};
