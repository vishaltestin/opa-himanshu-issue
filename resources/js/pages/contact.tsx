import Button2 from '@/components/Button';
import React, { useRef } from 'react';

import { Head, Link } from '@inertiajs/react';

import Footer from '@/components/Footer';
import Input from '@/components/form/input/Input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useContentByAlias } from '@/hooks/useContent';
import AppLayout from '@/layout/AppLayout';
import { useMutation } from '@tanstack/react-query';
import { CheckCircle2, Mail, MapPin, Phone, ShieldAlert } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
// import Button from '@/components/Button';
import BannerStyleTwo from '@/components/InsideBanner/BannerStyleTwo';
import { Button } from '@/components/ui/button';
import axios from '@/lib/api';
import { zodResolver } from '@hookform/resolvers/zod';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import z from 'zod';

const contactSchema = z.object({
    fullName: z
        .string()
        .min(2, 'Name is required')
        .max(100, 'Name is too long')
        .regex(/^[^<>]*$/, 'HTML tags and angle brackets are not allowed'),
    phone: z.string().regex(/^\d{10}$/, 'Phone number must be exactly 10 digits'),
    email: z.string().toLowerCase().email('Invalid email address').max(255),
    state: z.string().min(1, 'Please select a state'),
    feedback: z.string().min(1, 'Please select an enquiry type'),
    // CRITICAL: Cap the message length to prevent massive payload injections
    message: z
        .string()
        .min(10, 'Message must be at least 10 characters')
        .max(1000, 'Message cannot exceed 1000 characters')
        .regex(/^[^<>]*$/, 'HTML tags and angle brackets are not allowed'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const indianStates = [
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',
    'Bihar',
    'Chhattisgarh',
    'Goa',
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jharkhand',
    'Karnataka',
    'Kerala',
    'Madhya Pradesh',
    'Maharashtra',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Odisha',
    'Punjab',
    'Rajasthan',
    'Sikkim',
    'Tamil Nadu',
    'Telangana',
    'Tripura',
    'Uttar Pradesh',
    'Uttarakhand',
    'West Bengal',
    'Andaman and Nicobar Islands',
    'Chandigarh',
    'Dadra and Nagar Haveli and Daman and Diu',
    'Delhi',
    'Jammu and Kashmir',
    'Ladakh',
    'Lakshadweep',
    'Puducherry',
];

export default function ContactUs() {
    const sectionRef = useRef<HTMLDivElement>(null);

    const { data } = useContentByAlias('contact');

    const content = data?.ContentData;

    const { executeRecaptcha } = useGoogleReCaptcha();

    const {
        register,
        handleSubmit,
        control,
        reset,
        setError,
        clearErrors,
        formState: { errors },
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactSchema),
        defaultValues: {
            fullName: '',
            phone: '',
            email: '',
            state: '',
            feedback: '',
            message: '',
        },
    });

    const mutation = useMutation({
        mutationFn: async ({ formData, token }: { formData: ContactFormValues; token: string }) => {
            // Mapping form fields to the specific backend API requirements
            const payload = {
                name: formData.fullName,
                email: formData.email,
                message: formData.message,
                mobile: formData.phone,
                enquiry_type: formData.feedback,
                state: formData.state,
                'g-recaptcha-response': token,
            };
            const response = await axios.post('/enquiry', payload);

            if (response.data?.error) {
                // Grab the first error string from the array
                const errorMsg = Array.isArray(response.data.error) ? response.data.error[0] : response.data.error;
                throw new Error(errorMsg);
            }

            // 2. Catch standard status/success false flags
            if (response.data?.status === 0 || response.data?.success === false) {
                throw new Error(response.data.message || 'Submission failed');
            }

            return response.data;
        },
        onSuccess: () => {
            reset(); // Clear form on success
        },
        onError: (err: any) => {
            // Because we threw the error above, err.message will now contain the exact backend string
            const errorMsg = err?.response?.data?.message || err?.message || 'Something went wrong';
            const lowerMsg = String(errorMsg).toLowerCase();

            if (lowerMsg.includes('captcha') || lowerMsg.includes('recaptcha') || lowerMsg.includes('bot')) {
                setError('root.captcha', {
                    type: 'server',
                    message: 'Security Validation Failed. Please try again.',
                });
            } else {
                // Show standard validation errors (like "Name is required") as a generic error
                setError('root.server', {
                    type: 'server',
                    message: errorMsg, 
                });
            }
        }
    });

    const onSubmit = async (data: ContactFormValues) => {
        clearErrors('root');

        if (!executeRecaptcha) {
            setError('root.captcha', {
                type: 'manual',
                message: 'Security check is still loading. Please wait a moment and try again.',
            });
            return;
        }

        try {
            // Generate the token right when they click submit
            const token = await executeRecaptcha('enquiry');
            if (!token) throw new Error('reCAPTCHA token missing');

            mutation.mutate({ formData: data, token });
        } catch (error) {
            console.error('reCAPTCHA Error:', error);
            setError('root.captcha', {
                type: 'manual',
                message: 'Unable to verify security check. Please disable strict ad-blockers and try again.',
            });
        }
    };

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault(); // 👈 prevent default anchor navigation
        sectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    return (
        <>
            <Head title="Contact Us | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />
            <BannerStyleTwo
                title={content?.title}
                tag="Our Resources"
                subTitle={content?.sub_title}
                introtext={content?.introtext}
                handleScroll={handleScroll}
                bannerImage="/images/Resources-04.webp"
                buttonText="Explore"
            />

            <section className="scroll-mt-28 px-4 pt-8 pb-16 md:pb-28" ref={sectionRef} id="target">
                <div className="mx-auto max-w-7xl">
                    {/* {content?.article_description && (
                        <HtmlContent html={content?.article_description} className='space-y-4' />
                    )} */}
                    <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
                        {/* Left: Content & Contact Details */}
                        <div className="space-y-10">
                            <div className="mt-4">
                                <h1 className="mb-3 font-wwf text-3xl md:text-4xl lg:text-5xl">Contact Info</h1>
                                <p className="text-lg leading-relaxed text-black"></p>
                            </div>

                            {/* Contact Details Vertical List (Replaces Opening Hours) */}
                            <div className="space-y-6">
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <MapPin />
                                        <div>
                                            <p className="font-semibold">Address info</p>
                                            <p className="text-sm">172 B, Lodhi Estate, New Delhi - 110003</p>
                                        </div>
                                    </div>

                                    {/* Email */}
                                    <div className="flex items-start gap-3">
                                        <Mail />
                                        <div>
                                            <p className="font-semibold">Email address</p>
                                            <p className="text-sm text-blue-600 hover:underline">
                                                oneplanetacademy@wwfindia.net
                                            </p>
                                        </div>
                                    </div>

                                    {/* Phone */}
                                    <div className="flex items-start gap-3">
                                        <Phone />
                                        <div>
                                            <p className="font-semibold">Phone number</p>
                                            <p className="text-sm text-blue-600 hover:underline">
                                                +91 11 4150 4790
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4 w-full">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14013.174755285987!2d77.223072!3d28.590965!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xbdd1e4737bdb0e5c!2sWWF%20India!5e0!3m2!1sen!2sin!4v1649335384131!5m2!1sen!2sin"
                                        width="100%"
                                        height="350"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    ></iframe>
                                </div>
                            </div>
                        </div>

                        {/* Right: The Form */}
                        {/* Right: The Form */}
                        <div className="flex min-h-[500px] flex-col rounded-2xl border border-slate-200 p-6 shadow-xl md:p-8">
                            {mutation.isSuccess ? (
                                // --- SUCCESS STATE ---
                                <div className="flex flex-1 animate-in flex-col items-center justify-center space-y-6 text-center duration-300 fade-in zoom-in">
                                    <div className="rounded-full bg-green-100 p-4">
                                        <CheckCircle2 className="h-16 w-16 text-green-600" />
                                    </div>
                                    <h2 className="font-wwf text-4xl">Thank you for contacting us.</h2>
                                    <p className="max-w-sm text-lg text-gray-600">
                                        Your enquiry has been successfully submitted and our support team will reach out to you soon.
                                    </p>
                                    <Link href="/">
                                        <Button2 variant="tertiary" href="/" className="px-10">
                                            Go to Home Page
                                        </Button2>
                                    </Link>
                                </div>
                            ) : (
                                // --- FORM STATE ---
                                <>
                                    <h1 className="mb-6 font-wwf text-3xl md:mb-12 md:text-4xl lg:text-5xl">Enquire Now</h1>

                                    {mutation.isError && (
                                        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-2 text-sm text-red-700 md:p-4">
                                            Sorry, something went wrong. Please try again.
                                        </div>
                                    )}

                                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                            <Input
                                                label="Full Name"
                                                autoComplete="off"
                                                maxLength={100}
                                                {...register('fullName')}
                                                placeholder="Full name"
                                                error={errors.fullName?.message}
                                            />
                                            <Input
                                                type="tel"
                                                autoComplete="off"
                                                label="Phone Number"
                                                {...register('phone')}
                                                placeholder="Phone number"
                                                error={errors.phone?.message}
                                            />
                                        </div>

                                        <Controller
                                            control={control}
                                            name="state"
                                            rules={{ required: 'Required' }}
                                            render={({ field }) => (
                                                <Select onValueChange={field.onChange} value={field.value}>
                                                    <SelectTrigger className="!h-12 w-full border-gray-400 md:!h-16">
                                                        <SelectValue placeholder="Select State" />
                                                    </SelectTrigger>
                                                    <SelectContent className="z-[9999]">
                                                        {indianStates.map((s) => (
                                                            <SelectItem key={s} value={s}>
                                                                {s}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            )}
                                        />

                                        <Input
                                            type="email"
                                            label="Email Address"
                                            autoComplete="off"
                                            {...register('email')}
                                            placeholder="Email address"
                                            error={errors.email?.message}
                                        />

                                        <Controller
                                            control={control}
                                            name="feedback"
                                            rules={{ required: 'Required' }}
                                            render={({ field }) => (
                                                <Select onValueChange={field.onChange} value={field.value}>
                                                    <SelectTrigger className="!h-12 w-full border-gray-400 md:!h-16">
                                                        <SelectValue placeholder="Enquiry Type" />
                                                    </SelectTrigger>
                                                    <SelectContent className="z-[9999]">
                                                        <SelectItem value="enquiry">Enquiry</SelectItem>
                                                        <SelectItem value="feedback">Feedback</SelectItem>
                                                        <SelectItem value="suggestion">Suggestion</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            )}
                                        />

                                        <div className="relative pt-4">
                                            <label className="absolute top-1 left-3 bg-white px-2 text-sm text-[var(--wwf-secondry)]">Message</label>
                                            <Textarea
                                                {...register('message')}
                                                placeholder="How can we help you?"
                                                rows={4}
                                                className="border-gray-400"
                                            />
                                            {errors.message?.message && <p className="mt-1 ml-2 text-sm text-red-500">{errors.message?.message}</p>}
                                        </div>

                                        {errors.root?.captcha && (
                                            <div className="flex items-center rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                                                <ShieldAlert className="me-2 size-4 flex-shrink-0" />
                                                <span>{errors.root.captcha.message}</span>
                                            </div>
                                        )}

                                        <div className="flex w-full justify-center">
                                            <Button type="submit" variant="org" size="lg2" disabled={mutation.isPending || !executeRecaptcha}>
                                                {mutation.isPending ? 'Sending...' : 'Send Message'}
                                            </Button>
                                        </div>
                                    </form>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}

ContactUs.layout = (page: React.ReactNode) => <AppLayout children={page} />;
