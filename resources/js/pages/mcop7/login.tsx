import { useSmsOtp } from '@/hooks/useAuth';
import axios from '@/lib/api';
import { zodResolver } from '@hookform/resolvers/zod';
import { Head } from '@inertiajs/react';
import { useMutation } from '@tanstack/react-query';
import { AlertCircle, Building2, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

// ─── Zod Schema ─────────────────────────────────────────────────────────────

const registerSchema = z.object({
    email: z.string().email('Enter a valid email address'),
    password: z.string(),
});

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

// ─── API functions ────────────────────────────────────────────────────────────

const registerUser = (payload: any) => axios.post('/api/mcop7-register', payload);

// ─── Main Component ───────────────────────────────────────────────────────────

export default function RegisterPage() {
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
            email: '',
            password: '',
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
                                Login <span className="text-[#8fb827]">Form</span>
                            </h1>
                            <p className="mx-auto text-xl leading-relaxed text-white">
                                The Model Conference of Parties (MCOP) is a unique opportunity for students to step into the shoes of global leaders
                                and decision-makers working to protect nature.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ── Form Section ──────────────────────────────────────────────── */}
                <section className="pt-4 pb-10">
                    <main className="mx-auto max-w-7xl px-4">
                        <form onSubmit={handleSubmit(onSubmit)} className="relative mx-auto max-w-md">
                            <Card title="Welcome Back" icon={Building2} iconBg="bg-indigo-50" iconColor="text-indigo-600">
                                {/* Fixed incorrect name attribute here */}
                                <InputField
                                    label="Email Address"
                                    type="email"
                                    name="email"
                                    register={register}
                                    errors={errors}
                                    placeholder="example@mail.com"
                                />

                                <div className="mt-4">
                                    {/* Passwords */}
                                    <InputField
                                        label="Password"
                                        type="password"
                                        name="password"
                                        register={register}
                                        errors={errors}
                                        placeholder="Your password"
                                    />
                                </div>
                            </Card>
                            <div className="mt-8 flex justify-center">
                                <button
                                    type="submit"
                                    disabled={registerMutation.isPending}
                                    className="relative z-10 m-[20px] inline-flex cursor-pointer items-center gap-4 overflow-hidden rounded-[18px] border-[5px] border-[#88b71d] bg-[#b7e057] px-[30px] py-[15px] text-[25px] font-extrabold text-[#40154A] uppercase transition-all duration-300 before:absolute before:top-full before:left-full before:-z-10 before:h-[300px] before:w-[450px] before:rounded-full before:bg-[#88b71d] before:transition-all before:duration-700 before:content-[''] hover:-translate-y-[8px] hover:text-[#491455] hover:shadow-[0_9px_30px_rgba(125,255,3,0.31)] hover:before:top-[-72px] hover:before:left-[-30px] active:before:bg-[#b7e057] active:before:duration-0"
                                >
                                    {registerMutation.isPending ? <Loader2 className="animate-spin" size={20} /> : 'Login'}
                                </button>
                            </div>
                            <p className="pb-8 text-center text-white">
                                Don't Have an account?{' '}
                                <a href="/mcop7/register" className="font-medium text-[#8bb724] transition-colors hover:text-[#6b9016]">
                                    Register Now
                                </a>
                            </p>
                        </form>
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
