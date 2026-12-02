import { useSmsOtp } from '@/hooks/useAuth';
import axios from '@/lib/api';
import { zodResolver } from '@hookform/resolvers/zod';
import { Head } from '@inertiajs/react';
import { useMutation } from '@tanstack/react-query';
import { AlertCircle, Building2, Check, ChevronDown, Loader2, Send } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

// ─── Zod Schema ─────────────────────────────────────────────────────────────

const registerSchema = z
    .object({
        name: z.string().min(2, 'Name must be at least 2 characters'),
        email: z.string().email('Enter a valid email address'),
        phone: z.string().regex(/^\d{10}$/, 'Enter a valid 10-digit phone number'),
        schoolName: z.string().min(2, 'School name is required'),
        otp: z
            .string()
            .regex(/^\d{6}$/, 'Enter the 6-digit OTP')
            .optional()
            .or(z.literal('')),
        state: z.string().min(1, 'Please select your state'),
        city: z.string().min(2, 'City is required'),
        password: z
            .string()
            .min(8, 'Must be at least 8 characters')
            .regex(/[A-Z]/, 'Must contain an uppercase letter')
            .regex(/\d/, 'Must contain a number')
            .regex(/[^A-Za-z0-9]/, 'Must contain a special character'),
        confirmPassword: z.string().min(1, 'Please confirm your password'),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords do not match',
        path: ['confirmPassword'],
    });

// ─── Constants ───────────────────────────────────────────────────────────────

const INDIAN_STATES = [
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',
    'Bihar',
    'Chandigarh',
    'Chhattisgarh',
    'Delhi',
    'Goa',
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jammu & Kashmir',
    'Jharkhand',
    'Karnataka',
    'Kerala',
    'Ladakh',
    'Madhya Pradesh',
    'Maharashtra',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Odisha',
    'Puducherry',
    'Punjab',
    'Rajasthan',
    'Sikkim',
    'Tamil Nadu',
    'Telangana',
    'Tripura',
    'Uttar Pradesh',
    'Uttarakhand',
    'West Bengal',
];

// ─── UI Components ───────────────────────────────────────────────────────────

const Card = ({ title, icon: Icon, iconBg, iconColor, children }: any) => (
    <div className="mb-10 overflow-hidden rounded-3xl bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-500 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
        <div className="flex items-center gap-4 bg-white px-8 py-6">
            <div className={`rounded-2xl p-3 ${iconBg} ${iconColor} border border-white/50 shadow-sm`}>
                <Icon size={24} />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900">{title}</h2>
        </div>
        <div className="p-8 pt-0 md:p-10 md:pt-0">{children}</div>
    </div>
);

const InputField = ({ label, register, name, errors, type = 'text', placeholder, required = true, rules = {} }: any) => (
    <div className="group flex w-full flex-col gap-2">
        <label className="ml-1 flex items-center gap-1.5 text-sm font-semibold text-zinc-700 transition-colors group-focus-within:text-zinc-900">
            {label}
            {required && <span className="text-rose-500/80">*</span>}
        </label>
        <input
            type={type}
            placeholder={placeholder}
            className={`w-full rounded-2xl border bg-zinc-50/50 px-5 py-3.5 text-zinc-900 transition-all duration-300 placeholder:text-zinc-400 focus:bg-white focus:ring-4 focus:outline-none ${
                errors[name]
                    ? 'border-rose-200 focus:border-rose-500 focus:ring-rose-100'
                    : 'border-indigo-200 hover:border-indigo-300 focus:border-indigo-400 focus:ring-indigo-100'
            }`}
            {...register(name, { required: required ? 'This field is required' : false, ...rules })}
        />
        {errors[name] && (
            <span className="mt-1 ml-1 flex items-center gap-1.5 text-sm font-medium text-rose-500">
                <AlertCircle size={14} strokeWidth={2.5} /> {errors[name].message}
            </span>
        )}
    </div>
);

const SelectField = ({ label, register, name, options, errors, placeholder, required = true }: any) => (
    <div className="group flex w-full flex-col gap-2">
        <label className="ml-1 flex items-center gap-1.5 text-sm font-semibold text-zinc-700 transition-colors group-focus-within:text-zinc-900">
            {label}
            {required && <span className="text-rose-500/80">*</span>}
        </label>
        <div className="relative">
            <select
                className={`w-full appearance-none rounded-2xl border bg-zinc-50/50 px-5 py-3.5 text-zinc-900 transition-all duration-300 focus:bg-white focus:ring-4 focus:outline-none ${
                    errors[name]
                        ? 'border-rose-200 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-zinc-200 hover:border-zinc-300 focus:border-zinc-400 focus:ring-zinc-100'
                }`}
                {...register(name, { required: required ? 'This field is required' : false })}
                defaultValue=""
            >
                <option value="" disabled className="text-zinc-500">
                    {placeholder}
                </option>
                {options.map((opt: any) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-5 text-zinc-400">
                <ChevronDown size={20} />
            </div>
        </div>
        {errors[name] && (
            <span className="mt-1 ml-1 flex items-center gap-1.5 text-sm font-medium text-rose-500">
                <AlertCircle size={14} strokeWidth={2.5} /> {errors[name].message}
            </span>
        )}
    </div>
);

// ─── API functions ────────────────────────────────────────────────────────────

const registerUser = (payload: any) => axios.post('/api/mcop7-register', payload);

// ─── Main Component ───────────────────────────────────────────────────────────

export default function RegisterPage() {
    const [showOTP, setShowOTP] = useState(false);
    const [otpSent, setOtpSent] = useState(false);
    const [success, setSuccess] = useState(false);

    const { mutate: sendSms, isPending: isSmsLoading } = useSmsOtp();

    const {
        register,
        handleSubmit,
        getValues,
        setError,
        clearErrors,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: '',
            email: '',
            phone: '',
            schoolName: '',
            otp: '',
            state: '',
            city: '',
            password: '',
            confirmPassword: '',
        },
    });

    // ── Register mutation ──────────────────────────────────────────────────────
    const registerMutation = useMutation({
        mutationFn: registerUser,
        onSuccess: () => setSuccess(true),
        onError: (err) => {
            console.error('Register error:', err);
        },
    });

    const onSubmit = (data: any) => {
        const { confirmPassword, ...payload } = data;
        registerMutation.mutate(payload);
    };

    const handleSendOTP = () => {
        const mobile = getValues('phone');
        if (!mobile || !/^\d{10}$/.test(mobile)) {
            setError('phone', { type: 'manual', message: 'Enter a valid 10-digit phone number first' });
            return;
        }
        clearErrors('phone');

        // Trigger the SMS mutation
        sendSms(
            { mobile },
            {
                onSuccess: () => {
                    setOtpSent(true);
                    setShowOTP(true);
                },
                onError: () => {
                    setError('phone', { type: 'manual', message: 'Failed to send OTP. Please try again.' });
                },
            },
        );
    };

    return (
        <>
            <Head>
                <title>MODEL CONFERENCE OF PARTIES 7 | One Planet Academy | WWF-India</title>
                <meta name="description" content="MODEL CONFERENCE OF PARTIES 7 | One Planet Academy | WWF-India" />
            </Head>
            <header className="flex w-full items-center justify-center border-b border-[#e4e4e4]">
                <img src="/images/mcop7/MCOP7_Logo.png" alt="MODEL CONFERENCE OF PARTIES 7 Logo" />
            </header>

            <section className="bg-[url('/images/mcop7/form-bg.png')] bg-cover bg-no-repeat">
                <section className="relative w-full overflow-hidden">
                    <div className="relative z-10 flex flex-col items-center justify-center px-4 py-18 text-center">
                        <div className="animate-fade-in-up relative z-10 mx-auto max-w-4xl">
                            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/50 bg-white/10 px-5 py-2 text-xs font-bold tracking-wide text-[var(--wwf-primary)] uppercase shadow-sm backdrop-blur-sm">
                                <span>Model Conference Of Parties 7</span>
                            </div>
                            <h1 className="mb-2 font-wwf text-4xl leading-snug text-white md:text-7xl">
                                Registration{' '}<span className="text-[#8fb827]">Form</span>
                            </h1>
                            <p className="mx-auto text-xl leading-relaxed text-white">
                                The Model Conference of Parties (MCOP) is a unique opportunity for students to step into the shoes of global leaders
                                and decision-makers working to protect nature.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ── Form Section ──────────────────────────────────────────────── */}
                <section className="pt-8 pb-10">
                    <main className="mx-auto max-w-7xl px-4">
                        {success ? (
                            <div className="mx-auto max-w-[64rem] rounded-3xl bg-white p-10 text-center shadow-lg">
                                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
                                    <Check size={40} />
                                </div>
                                <h2 className="text-3xl font-bold text-zinc-900">Registration Successful!</h2>
                                <p className="mt-2 text-zinc-600">Thank you for registering for MCOP7.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit(onSubmit)} className="relative mx-auto max-w-[64rem]">
                                <Card title="Create Account" icon={Building2} iconBg="bg-indigo-50" iconColor="text-indigo-600">
                                    <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
                                        <InputField label="Full Name" name="name" register={register} errors={errors} placeholder="Full Name" />

                                        {/* Fixed incorrect name attribute here */}
                                        <InputField
                                            label="Email Address"
                                            type="email"
                                            name="email"
                                            register={register}
                                            errors={errors}
                                            placeholder="example@mail.com"
                                        />

                                        <InputField
                                            label="School Name"
                                            name="schoolName"
                                            register={register}
                                            errors={errors}
                                            placeholder="Full school name"
                                        />

                                        {/* Phone & OTP Block */}
                                        <div className="flex items-end gap-2">
                                            <div className="min-w-0 flex-1">
                                                <InputField
                                                    label="Phone Number"
                                                    name="phone"
                                                    register={register}
                                                    errors={errors}
                                                    placeholder="10-digit number"
                                                />
                                            </div>
                                            <button
                                                type="button"
                                                onClick={handleSendOTP}
                                                disabled={isSmsLoading || otpSent}
                                                className="mb-[2px] flex h-[52px] cursor-pointer items-center justify-center rounded-lg border-3 border-[#8bb724] px-3.5 py-3 text-xl font-semibold whitespace-nowrap text-[#8bb724] transition-all duration-300 hover:bg-[#8bb724] hover:text-white disabled:opacity-50"
                                            >
                                                {isSmsLoading ? <Loader2 className="animate-spin" size={20} /> : otpSent ? 'OTP Sent' : 'Send OTP'}
                                            </button>
                                        </div>

                                        {showOTP && (
                                            <div className="col-span-1 md:col-span-2">
                                                <InputField
                                                    label="Enter 6-digit OTP"
                                                    name="otp"
                                                    register={register}
                                                    errors={errors}
                                                    placeholder="XXXXXX"
                                                />
                                            </div>
                                        )}

                                        {/* State Dropdown */}
                                        <SelectField
                                            label="State"
                                            name="state"
                                            register={register}
                                            errors={errors}
                                            placeholder="Select your state"
                                            options={INDIAN_STATES.map((state) => ({ label: state, value: state }))}
                                        />

                                        <InputField label="City" name="city" register={register} errors={errors} placeholder="Enter your city" />

                                        {/* Passwords */}
                                        <InputField
                                            label="Password"
                                            type="password"
                                            name="password"
                                            register={register}
                                            errors={errors}
                                            placeholder="Create a strong password"
                                        />
                                        <InputField
                                            label="Confirm Password"
                                            type="password"
                                            name="confirmPassword"
                                            register={register}
                                            errors={errors}
                                            placeholder="Repeat your password"
                                        />
                                    </div>
                                </Card>
                                <div className="mt-12 flex justify-center">
                                    <button
                                        type="submit"
                                        disabled={registerMutation.isPending}
                                        className="relative z-10 m-[20px] inline-flex cursor-pointer items-center gap-4 overflow-hidden rounded-[18px] border-[5px] border-[#88b71d] bg-[#b7e057] px-[30px] py-[15px] text-[25px] font-extrabold text-[#40154A] uppercase transition-all duration-300 before:absolute before:top-full before:left-full before:-z-10 before:h-[300px] before:w-[450px] before:rounded-full before:bg-[#88b71d] before:transition-all before:duration-700 before:content-[''] hover:-translate-y-[8px] hover:text-[#491455] hover:shadow-[0_9px_30px_rgba(125,255,3,0.31)] hover:before:top-[-72px] hover:before:left-[-30px] active:before:bg-[#b7e057] active:before:duration-0"
                                    >
                                        {registerMutation.isPending ? <Loader2 className="animate-spin" size={20} /> : 'Complete Registration'}
                                        {!registerMutation.isPending && <Send size={20} />}
                                    </button>
                                </div>
                                <p className="pb-8 text-center text-white">
                                    Already have an account?{' '}
                                    <a href="/mcop7/login" className="font-medium text-[#8bb724] transition-colors hover:text-[#6b9016]">
                                        Sign in
                                    </a>
                                </p>
                            </form>
                        )}
                    </main>
                </section>
            </section>
            <footer className="bg-[3F4F3EC] px-10 py-7.5 text-slate-800 md:px-12 lg:px-24">
                <div className="container mx-auto flex flex-col items-center gap-y-12 md:flex-row md:gap-x-12">
                    {/* Left Section: WWF Logo */}
                    <div className="flex flex-shrink-0 flex-col items-center">
                        <img
                            src="/images/mcop7/logo_footer.png" // Image path from user request
                            alt="WWF Panda Logo"
                            className="mb-2 h-auto w-20 md:w-24 lg:w-26"
                        />
                    </div>

                    {/* Right Section: Text and Links */}
                    <div className="flex flex-1 flex-col">
                        {/* Main Prominent Title with generic nature-focused font */}
                        <h2 className="mb-4 font-wwf text-3xl text-black md:text-4xl lg:text-5xl">
                            Building a future in which humans live in harmony with nature.
                        </h2>

                        {/* Thin Separator Line */}
                        <hr className="my-2 border-t border-slate-300" />

                        {/* Div for Links, with wrapping for small screens */}
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-sm">
                            <a href="#" className="text-[#008f9c] hover:text-[#007b86]">
                                Contact us
                            </a>
                            {/* Pipe separator */}
                            <span className="text-slate-400">|</span>
                            <a href="#" className="text-[#008f9c] hover:text-[#007b86]">
                                Terms & Conditions
                            </a>
                        </div>

                        {/* Copyright and Licence Text in smaller font */}
                        <p className="pt-1 text-sm text-slate-700">
                            Photos and graphics © WWF or used with permission. Text available under a Creative Commons licence.
                        </p>
                    </div>
                </div>
            </footer>
        </>
    );
}
