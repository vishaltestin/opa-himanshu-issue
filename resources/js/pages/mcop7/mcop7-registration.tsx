import { Head } from '@inertiajs/react';

import { useMutation } from '@tanstack/react-query';
import { AlertCircle, BookOpen, Briefcase, Building2, CheckCircle2, ChevronDown, FileCheck, UserCircle2, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

const INDIAN_STATES = [
    'Andaman and Nicobar Islands',
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',
    'Bihar',
    'Chandigarh',
    'Chhattisgarh',
    'Dadra and Nagar Haveli and Daman and Diu',
    'Delhi',
    'Goa',
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jammu and Kashmir',
    'Jharkhand',
    'Karnataka',
    'Kerala',
    'Ladakh',
    'Lakshadweep',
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
].map((s) => ({ value: s, label: s }));

const STUDENT_GRADES = ['6th', '7th', '8th', '9th', '10th', '11th', '12th'].map((g) => ({ value: g, label: g }));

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
                    : 'border-zinc-200 hover:border-zinc-300 focus:border-zinc-400 focus:ring-zinc-100'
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
                {options.map((opt) => (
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

const CheckboxField = ({ label, register, name, errors }: any) => (
    <label className="group flex cursor-pointer items-start gap-4 pb-2 last:pb-0">
        <div className="pt-0.5">
            <input
                type="checkbox"
                className="h-5 w-5 cursor-pointer rounded-lg border-zinc-300 text-zinc-900 transition-colors focus:ring-zinc-900 focus:ring-offset-2"
                {...register(name, { required: 'You must agree to this condition' })}
            />
        </div>
        <div className="flex flex-col gap-1.5">
            <span className="text-base leading-snug font-medium text-zinc-700 group-hover:text-zinc-900">{label}</span>
            {errors[name] && (
                <span className="flex items-center gap-1.5 text-sm font-medium text-rose-500">
                    <AlertCircle size={14} strokeWidth={2.5} /> {errors[name].message}
                </span>
            )}
        </div>
    </label>
);

const StudentSection = ({ count, groupName, register, errors, watch, progressive = false }: any) => {
    const formValues = watch ? watch(groupName) : [];

    let totalFullyFilled = 0;
    let sequentialFilled = 0;
    let highestDataIndex = -1;
    let isSequential = true;

    if (progressive && formValues) {
        for (let i = 0; i < count; i++) {
            const s = formValues[i] || {};
            const isFullyFilled = !!(s.name?.trim() && s.contact?.trim() && s.email?.trim() && s.grade?.trim());
            const hasAnyData = !!(s.name?.trim() || s.contact?.trim() || s.email?.trim() || s.grade?.trim());

            if (isFullyFilled) {
                totalFullyFilled++;
                if (isSequential) sequentialFilled++;
            } else {
                isSequential = false;
            }

            if (hasAnyData) {
                highestDataIndex = i;
            }
        }
    }

    // Determine how many forms to show:
    // - Reveal next empty form if current sequence is completed (sequentialFilled + 1)
    // - Never hide a form that the user has already typed in (highestDataIndex + 1)
    const visibleCount = progressive ? Math.min(Math.max(sequentialFilled + 1, highestDataIndex + 1, 1), count) : count;
    return (
        <div className="space-y-6">
            {progressive && (
                <div className="mb-2 flex items-center gap-4 rounded-2xl border border-blue-100 bg-blue-50/50 px-5 py-4">
                    <span className="text-sm font-bold whitespace-nowrap text-blue-800">
                        {totalFullyFilled} of {count} Students Added
                    </span>
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-blue-200/50">
                        <div
                            className="h-full rounded-full bg-blue-600 transition-all duration-500 ease-out"
                            style={{ width: `${(totalFullyFilled / count) * 100}%` }}
                        ></div>
                    </div>
                </div>
            )}

            {Array.from({ length: visibleCount }).map((_, index) => (
                <div
                    key={index}
                    className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-[0_2px_10px_rgb(0,0,0,0.02)] transition-all hover:border-zinc-300 md:p-8"
                >
                    <div className="mb-6 flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-sm font-bold text-zinc-600">
                            {index + 1}
                        </span>
                        <h4 className="text-sm font-bold tracking-widest text-zinc-900 uppercase">Student Details</h4>
                    </div>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                        <InputField
                            label="Full Name"
                            name={`${groupName}.${index}.name`}
                            register={register}
                            errors={errors[groupName]?.[index] || {}}
                            placeholder="Student Name"
                        />
                        <InputField
                            label="Contact Number"
                            name={`${groupName}.${index}.contact`}
                            register={register}
                            errors={errors[groupName]?.[index] || {}}
                            placeholder="Phone / WhatsApp"
                            rules={{
                                pattern: {
                                    value: /^[0-9+\-\s()]{10,15}$/,
                                    message: 'Enter a valid phone number',
                                },
                            }}
                        />
                        <InputField
                            label="Email Address"
                            name={`${groupName}.${index}.email`}
                            type="email"
                            register={register}
                            errors={errors[groupName]?.[index] || {}}
                            placeholder="Email"
                            rules={{
                                pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: 'Enter a valid email',
                                },
                            }}
                        />
                        <SelectField
                            label="Grade"
                            name={`${groupName}.${index}.grade`}
                            options={STUDENT_GRADES}
                            register={register}
                            errors={errors[groupName]?.[index] || {}}
                            placeholder="Select Grade"
                        />
                    </div>
                </div>
            ))}
        </div>
    );
};

// --- MAIN FORM COMPONENT ---

const RegistrationForm = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        watch,
    } = useForm({
        defaultValues: {
            delegates: Array(2).fill({ name: '', contact: '', email: '', grade: '' }),
            taskForce: Array(8).fill({ name: '', contact: '', email: '', grade: '' }),
            consentTrue: true,
            consentWhatsapp: true,
            consentContact: true,
            consentEngage: true,
            consentTravel: true,
        },
    });

    const [isSuccess, setIsSuccess] = useState(false);

    // Tanstack Query Mutation for dummy submit
    const submitMutation = useMutation({
        mutationFn: async (formData) => {
            // Simulate API call delay
            await new Promise((resolve) => setTimeout(resolve, 2000));
            console.log('Submitted Data:', formData);
            return formData;
        },
        onSuccess: () => {
            setIsSuccess(true);
            reset();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        },
    });

    const onSubmit = (data) => {
        submitMutation.mutate(data);
    };

    if (isSuccess) {
        return (
            <section className="bg-[url('/images/mcop7/ONE-PLANET-ACADEMY.jpg')] bg-cover bg-repeat py-28 md:bg-size-[100%_100%] md:bg-no-repeat">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center rounded-3xl border border-zinc-100 bg-white p-12 text-center shadow-[0_20px_60px_rgb(0,0,0,0.05)]">
                        <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-emerald-100 bg-emerald-50 text-emerald-500 shadow-sm">
                            <CheckCircle2 size={48} strokeWidth={2} />
                        </div>
                        <h2 className="mb-4 font-wwf text-5xl text-zinc-900">Application Submitted</h2>
                        <p className="mb-10 max-w-lg text-lg text-black">
                            Thank you for registering for MCOP7. Your application has been securely submitted. A confirmation will be sent to the
                            designated emails shortly.
                        </p>
                        <button
                            onClick={() => setIsSuccess(false)}
                            className="cursor-pointer rounded-2xl bg-zinc-900 px-8 py-4 font-semibold text-white shadow-xl shadow-zinc-900/20 transition-all hover:-translate-y-0.5 hover:bg-zinc-800 focus:ring-4 focus:ring-zinc-200"
                        >
                            Submit Another Application
                        </button>
                    </div>
                </div>
            </section>
        );
    }

    return (
            <div className="mx-auto max-w-7xl">
                {/* <h2 className="mb-8 text-center text-[38px] font-extrabold text-white uppercase">Registration Form</h2> */}
                <form onSubmit={handleSubmit(onSubmit)} className="relative mx-auto max-w-[64rem] space-y-10">
                    {/* 1. School Information */}
                    <Card title="School Information" icon={Building2} iconBg="bg-indigo-50" iconColor="text-indigo-600">
                        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
                            <SelectField
                                label="State"
                                name="state"
                                options={INDIAN_STATES}
                                register={register}
                                errors={errors}
                                placeholder="Select State"
                            />
                            <InputField label="Town/City" name="city" register={register} errors={errors} placeholder="Enter city" />
                            {/* <div className="md:col-span-2"> */}
                            <InputField label="School Name" name="schoolName" register={register} errors={errors} placeholder="Full school name" />
                            {/* </div> */}
                            {/* <div className="md:col-span-2"> */}
                            <InputField
                                label="School Address (City & Pincode)"
                                name="schoolAddress"
                                register={register}
                                errors={errors}
                                placeholder="Complete address with pincode"
                            />
                            {/* </div> */}
                            <InputField
                                label="School's Email Address"
                                type="email"
                                name="schoolEmail"
                                register={register}
                                errors={errors}
                                placeholder="school@domain.com"
                                rules={{ pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Valid email required' } }}
                            />
                            <InputField
                                label="School's Contact Number"
                                name="schoolContact"
                                register={register}
                                errors={errors}
                                placeholder="Landline or mobile"
                                rules={{ pattern: { value: /^[0-9+\-\s()]{10,15}$/, message: 'Valid contact number required' } }}
                            />
                        </div>
                    </Card>

                    {/* 2. Principal Details */}
                    <Card title="Principal's Details" icon={UserCircle2} iconBg="bg-violet-50" iconColor="text-violet-600">
                        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-3">
                            <InputField label="Principal's Name" name="principalName" register={register} errors={errors} placeholder="Full name" />
                            <InputField
                                label="Principal's Email Address"
                                type="email"
                                name="principalEmail"
                                register={register}
                                errors={errors}
                                placeholder="principal@domain.com"
                                rules={{ pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Valid email required' } }}
                            />
                            <InputField
                                label="Principal's Contact Number"
                                name="principalContact"
                                register={register}
                                errors={errors}
                                placeholder="Direct contact"
                                rules={{ pattern: { value: /^[0-9+\-\s()]{10,15}$/, message: 'Valid contact number required' } }}
                            />
                        </div>
                    </Card>

                    {/* 3. Coordinating Teacher */}
                    <Card title="Coordinating Teacher" icon={BookOpen} iconBg="bg-teal-50" iconColor="text-teal-600">
                        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
                            <InputField
                                label="Name of the Coordinating Teacher"
                                name="teacherName"
                                register={register}
                                errors={errors}
                                placeholder="Full name"
                            />
                            <InputField
                                label="Designation"
                                name="teacherDesignation"
                                register={register}
                                errors={errors}
                                placeholder="e.g., Science HOD"
                            />
                            <InputField
                                label="Contact Number (Incl. WhatsApp)"
                                name="teacherContact"
                                register={register}
                                errors={errors}
                                placeholder="Primary contact number"
                                rules={{ pattern: { value: /^[0-9+\-\s()]{10,15}$/, message: 'Valid contact number required' } }}
                            />
                            <InputField
                                label="Teacher's Email Address"
                                type="email"
                                name="teacherEmail"
                                register={register}
                                errors={errors}
                                placeholder="For further details"
                                rules={{ pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Valid email required' } }}
                            />
                            <InputField label="In Group" name="inGroup" register={register} errors={errors} placeholder="Group info" />
                            <InputField
                                label="Registration Email"
                                type="email"
                                name="registrationEmail"
                                register={register}
                                errors={errors}
                                placeholder="Registration confirmation email"
                                rules={{ pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Valid email required' } }}
                            />
                        </div>
                    </Card>

                    {/* 4. Delegate Students */}
                    <Card title="Delegate Student Details" icon={Users} iconBg="bg-amber-50" iconColor="text-amber-600">
                        <p className="pb-6 text-base text-slate-900">
                            Please provide precise details for the <strong className="text-zinc-800">2 Delegate Students</strong> representing your
                            school.
                        </p>
                        <StudentSection count={2} groupName="delegates" register={register} errors={errors} />
                    </Card>

                    {/* 5. Task Force Students */}
                    <Card title="Task Force Student Details" icon={Briefcase} iconBg="bg-blue-50" iconColor="text-blue-600">
                        <p className="pb-6 text-base text-slate-900">
                            Please provide accurate details for the <strong className="text-zinc-800">8 Task Force Students</strong>.
                        </p>
                        <StudentSection count={8} groupName="taskForce" register={register} errors={errors} watch={watch} progressive={true} />
                    </Card>

                    {/* 6. Consent & Signature */}
                    <Card title="Consent & Declaration" icon={FileCheck} iconBg="bg-rose-50" iconColor="text-rose-600">
                        <div className="space-y-4">
                            <CheckboxField
                                name="consentTrue"
                                label="I ensure the information provided is true to the best of my knowledge."
                                register={register}
                                errors={errors}
                            />
                            <CheckboxField
                                name="consentWhatsapp"
                                label="I consent to join an MCOP6 Participants WhatsApp group for easy communication."
                                register={register}
                                errors={errors}
                            />
                            <CheckboxField
                                name="consentContact"
                                label="I consent to be contacted by either phone/email by a WWF-India representative for coordination."
                                register={register}
                                errors={errors}
                            />
                            <CheckboxField
                                name="consentEngage"
                                label="I agree that the students will engage in online sessions, implement an action plan, and submit project documentation by the deadline."
                                register={register}
                                errors={errors}
                            />
                            <CheckboxField
                                name="consentTravel"
                                label="I consent that our school team will travel to Delhi if selected for nationals."
                                register={register}
                                errors={errors}
                            />
                        </div>

                        {/* <div className="grid grid-cols-1 gap-8 border-t border-zinc-200/80 pt-8 md:grid-cols-2">
                    <InputField
                        label="Signature of Coordinating Teacher"
                        name="signature"
                        register={register}
                        errors={errors}
                        placeholder="Type Full Name to digitally sign"
                    />
                    <InputField label="Date of Submission" type="date" name="submissionDate" register={register} errors={errors} />
                </div> */}
                    </Card>

                    {/* Submit Action */}
                    <div className="mt-12 mb-8 flex justify-center">
                        <button
                            type="submit"
                            disabled={submitMutation.isPending}
                            className="group relative z-10 m-[20px] inline-block cursor-pointer overflow-hidden rounded-[18px] border-[5px] border-[#88b71d] bg-[#b7e057] px-[30px] py-[15px] text-[25px] font-extrabold text-[#40154A] uppercase transition-all duration-300 before:absolute before:top-full before:left-full before:-z-10 before:h-[300px] before:w-[450px] before:rounded-full before:bg-[#88b71d] before:transition-all before:duration-700 before:content-[''] hover:-translate-y-[8px] hover:text-[#491455] hover:shadow-[0_9px_30px_rgba(125,255,3,0.31)] hover:before:top-[-72px] hover:before:left-[-30px] active:before:bg-[#b7e057] active:before:duration-0"
                        >
                            {submitMutation.isPending ? 'Submitting...' : 'Submit'}
                        </button>
                    </div>
                </form>
            </div>
    );
};

export default function McopRegistration() {
    useEffect(() => {
        // Find the PWA manifest link injected by @PwaHead
        const manifestLink = document.querySelector('link[rel="manifest"]');
        let originalHref = '';

        if (manifestLink) {
            // Save the original href and remove it to disable PWA prompt
            originalHref = manifestLink.getAttribute('href') || '';
            manifestLink.removeAttribute('href');
        }

        // Cleanup function: Restore the manifest when leaving the page
        return () => {
            if (manifestLink && originalHref) {
                manifestLink.setAttribute('href', originalHref);
            }
        };
    }, []);
    return (
        <>
            <Head>
                <title>MODEL CONFERENCE OF PARTIES 7 | One Planet Academy | WWF-India</title>
                <meta name="description" content="MODEL CONFERENCE OF PARTIES 7 | One Planet Academy | WWF-India" />
            </Head>
            <header className="flex w-full items-center justify-center" style={{ border: '1px solid #e4e4e4' }}>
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
                                School{' '}<span className="text-[#8fb827]">Registration</span>{' '} Form
                            </h1>
                            <p className="mx-auto text-xl leading-relaxed text-white">
                                The Model Conference of Parties (MCOP) is a unique opportunity for students to step into the shoes of global leaders
                                and decision-makers working to protect nature.
                            </p>
                        </div>
                    </div>
                </section>
                <div className="w-full pt-8 pb-10">
                    <RegistrationForm />
                </div>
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
