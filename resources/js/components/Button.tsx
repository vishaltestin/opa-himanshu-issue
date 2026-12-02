import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import React from 'react';

interface ButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    variant: 'primary' | 'secondary' | 'tertiary' | 'tertiary-white' | 'secondary-white';
    className?: string;
    children: React.ReactNode;
    linkType?: 'Link' | 'a';
}

const Button = ({ variant = 'primary', className, children, linkType = 'a', ...props }: ButtonProps) => {
    if (variant === 'primary') {
        return (
            <a href={props.href ?? '#'} className={cn('exp-btn', className)} {...props}>
                <span>
                    {children}
                    <i className="bi bi-arrow-right"></i>
                </span>
            </a>
        );
    }

    if (variant === 'secondary') {
        if (linkType === 'Link') {
            return (
                <Link
                    href={props.href ?? '#'}
                    className={cn('cta flex px-4 py-1 text-2xl text-[#1d1d1b] hover:text-white lg:px-8 lg:py-3', className)}
                >
                    <span>
                        <p className="mb-1.5 leading-[1]">{children}</p> <i className="bi bi-arrow-right"></i>
                    </span>
                </Link>
            );
        }
        return (
            <a
                href={props.href ?? '#'}
                className={cn('cta flex px-4 py-1 text-2xl text-[#1d1d1b] hover:text-white lg:px-8 lg:py-3', className)}
                {...props}
            >
                <span>
                    <p className="mb-1.5 leading-[1]">{children}</p> <i className="bi bi-arrow-right"></i>
                </span>
            </a>
        );
    }

    if (variant === 'secondary-white') {
        return (
            <a
                href={props.href ?? '#'}
                className={cn('cta white flex px-4 py-1 text-2xl text-white hover:text-[#1d1d1b] lg:px-8 lg:py-3', className)}
                {...props}
            >
                <span>
                    <p className="mb-1.5 leading-[1]">{children}</p> <i className="bi bi-arrow-right"></i>
                </span>
            </a>
        );
    }

    if (variant === 'tertiary') {
        if (linkType === 'Link') {
            return (
                <Link href={props.href ?? '#'} className={cn('btn-ver-4 inline-flex rounded-full px-3 py-2 lg:px-5 lg:py-4', className)}>
                    <span className="text">{children}</span>
                    <span className="btn-ver-4__icon-wrapper h-6 w-6 lg:h-[30px] lg:w-[30px]">
                        <svg viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="btn-ver-4__icon-svg" width="10">
                            <path
                                d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
                                fill="currentColor"
                            ></path>
                        </svg>

                        <svg
                            viewBox="0 0 14 15"
                            fill="none"
                            width="10"
                            xmlns="http://www.w3.org/2000/svg"
                            className="btn-ver-4__icon-svg btn-ver-4__icon-svg--copy"
                        >
                            <path
                                d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
                                fill="currentColor"
                            ></path>
                        </svg>
                    </span>
                </Link>
            );
        }
        return (
            <a href={props.href ?? '#'} className={cn('btn-ver-4 inline-flex rounded-full px-3 py-2 lg:px-5 lg:py-4', className)} {...props}>
                <span className="text">{children}</span>
                <span className="btn-ver-4__icon-wrapper h-6 w-6 lg:h-[30px] lg:w-[30px]">
                    <svg viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="btn-ver-4__icon-svg" width="10">
                        <path
                            d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
                            fill="currentColor"
                        ></path>
                    </svg>

                    <svg
                        viewBox="0 0 14 15"
                        fill="none"
                        width="10"
                        xmlns="http://www.w3.org/2000/svg"
                        className="btn-ver-4__icon-svg btn-ver-4__icon-svg--copy"
                    >
                        <path
                            d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
                            fill="currentColor"
                        ></path>
                    </svg>
                </span>
            </a>
        );
    }
    if (variant === 'tertiary-white') {
        return (
            <a href={props.href ?? '#'} className={cn('btn-ver-4 white inline-flex rounded-full px-3 py-2 lg:px-5 lg:py-4', className)} {...props}>
                <span className="text">{children}</span>
                <span className="btn-ver-4__icon-wrapper h-6 w-6 lg:h-[30px] lg:w-[30px]">
                    <svg viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="btn-ver-4__icon-svg" width="10">
                        <path
                            d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
                            fill="currentColor"
                        ></path>
                    </svg>

                    <svg
                        viewBox="0 0 14 15"
                        fill="none"
                        width="10"
                        xmlns="http://www.w3.org/2000/svg"
                        className="btn-ver-4__icon-svg btn-ver-4__icon-svg--copy"
                    >
                        <path
                            d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
                            fill="currentColor"
                        ></path>
                    </svg>
                </span>
            </a>
        );
    }
};

export default Button;
