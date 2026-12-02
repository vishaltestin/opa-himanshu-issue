import { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Textarea } from './ui/textarea';

import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';

import { getUser } from '@/api/authAPi';
import axios from '@/lib/api';
import { normalizeWelcomePayload, profileFieldRules } from '@/lib/formRoleUtils';
import { SCORE_POINTS } from '@/lib/score';
import { WelcomeProfileFormValues, welcomeProfileSchema } from '@/schema/profileSchema';
import { useAuthStore } from '@/store/authStore';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CheckCircle, Info, ShieldAlert } from 'lucide-react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import Input from './form/input/Input';
import { Calendar } from './ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface WelcomeDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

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
    // ✅ Optional: Union Territories
    'Andaman and Nicobar Islands',
    'Chandigarh',
    'Dadra and Nagar Haveli and Daman and Diu',
    'Delhi',
    'Jammu and Kashmir',
    'Ladakh',
    'Lakshadweep',
    'Puducherry',
];

const calculateAge = (dob: Date) => {
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
        age--;
    }
    return age.toString();
};

export function WelcomeDialog({ open, onOpenChange }: WelcomeDialogProps) {
    const { role, user } = useAuthStore();
    const queryClient = useQueryClient();
    const rules = profileFieldRules[role ?? 'student'];
    const setAuth = useAuthStore((s) => s.setAuth);
    const { executeRecaptcha } = useGoogleReCaptcha();

    const [currentView, setCurrentView] = useState<'welcome' | 'form' | 'success'>('welcome');

    const form = useForm<WelcomeProfileFormValues>({
        resolver: zodResolver(welcomeProfileSchema),
        defaultValues: {
            name: '',
            // state: '',
            // gender: '',
            age: '',
            // grade: '',
            school_name: '',
            unique_code: 'no',
            code: 'N/A',
            bio: '',
            occupation: '',
        },
    });

    const { control, handleSubmit, watch, setValue, setError, clearErrors } = form;

    // useEffect(() => {
    //   if (!rules.showGrade) {
    //     setValue("grade", "N/A");
    //   }

    //   if (!rules.showSchool) {
    //     setValue("school_name", "N/A");
    //   }

    //   if (!rules.showOccupation) {
    //     setValue("occupation", "N/A");
    //   }

    //   if (!watch("unique_code")) {
    //     setValue("unique_code", "no");
    //   }

    //   if (watch("unique_code") === "no") {
    //     setValue("code", "N/A");
    //   }
    // }, [role, watch("unique_code")]);

    useEffect(() => {
        // if (!rules.showGrade) setValue('grade', 'N/A');
        if (!rules.showSchool) setValue('school_name', 'N/A');
        if (!rules.showOccupation) setValue('occupation', 'N/A');
    }, [role, rules, setValue]);

    const uniqueCodeStatus = watch('unique_code');
    const selectedAge = watch('age');

    const scoreMutation = useMutation({
        mutationFn: async () => {
            return axios.post('/score', {
                user_id: user?.id,
                score_type: 'profile_completed',
                score: SCORE_POINTS.profileCompleted,
            });
        },
        onSuccess() {
            queryClient.invalidateQueries({
                queryKey: ['total-score', user?.id],
            });
        },
    });

    const profileMutation = useMutation({
        mutationFn: async ({ values, token }: { values: WelcomeProfileFormValues; token: string }) => {
            const payload = normalizeWelcomePayload(values, rules);

            // const finalPayload = rules.api === '/citizen-profile' ? { ...payload, name: user?.first_name ?? '' } : payload;

            const payloadWithCaptcha = {
                ...payload,
                'g-recaptcha-response': token,
            };

            const { data } = await axios.post(rules.api, payloadWithCaptcha);

            if (data?.status === 0) {
                throw new Error(data.message || 'Something went wrong');
            }

            return data;
        },

        onSuccess: async (data) => {
            const res = await getUser();

            if (!res?.success) {
                toast.error('Failed to sync profile');
                return;
            }

            const normalizedUser = {
                id: res.user.id,
                wwf_id: res.register?.id,
                email: res.user.email,
                mobile: res.register.mobile,
                first_name: res.user.first_name,
                last_name: res.user.last_name,
                avatar: res.register?.avatar || null,
                status: res.user.status,
                last_login: res.user.last_login,
                created_at: res.user.created_at,
                updated_at: res.user.updated_at,
            };

            setAuth(normalizedUser, res.role);

            await queryClient.invalidateQueries({
                queryKey: ['profile-percentage'],
            });

            scoreMutation.mutate();

            toast.success(data?.message || 'Profile updated successfully');
            setCurrentView('success');
        },

        onError: (error: any) => {
            const errorMsg = error?.message || error?.response?.data?.message || 'Failed to update profile';
            const lowerMsg = errorMsg.toLowerCase();

            // Broadened search to catch various security failure messages from the backend string
            if (lowerMsg.includes('recaptcha') || lowerMsg.includes('captcha') || lowerMsg.includes('bot')) {
                setError('root.captcha', {
                    type: 'server',
                    message: 'Security Validation Failed. Please try again.',
                });
            } else {
                // If it's a normal error (like "Name too long"), show it as a toast
                toast.error(errorMsg);
            }
        },
    });

    const onSubmit = async (values: WelcomeProfileFormValues) => {
        clearErrors('root');
        if (!executeRecaptcha) {
            setError('root.captcha', {
                type: 'manual',
                message: 'Security check is still loading. Please try again.',
            });
            return;
        }
        try {
            const token = await executeRecaptcha('welcome_profile');
            if (!token) throw new Error('reCAPTCHA token empty');

            // Pass both the form data and the token to the mutation
            profileMutation.mutate({ values, token });
        } catch (error) {
            console.error('reCAPTCHA Error:', error);
            setError('root.captcha', {
                type: 'manual',
                message: 'Unable to verify security check. Please disable ad-blockers and try again.',
            });
        }
    };

    const handleClose = () => {
        onOpenChange(false);
        setCurrentView('welcome');
    };

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="flex max-h-[90vh] flex-col gap-4 sm:max-w-[550px]">
                {currentView === 'welcome' && (
                    <>
                        <div className="no-scrollbar h-full overflow-y-scroll">
                            <DialogHeader className="space-y-4 text-center">
                                <div className="mx-auto flex h-18 w-18 items-center justify-center rounded-full bg-black/10">
                                    {/* <User className="w-8 h-8 text-primary" /> */}
                                    <img src="/images/WWF_Logo.jpg" alt="" />
                                </div>
                                <DialogTitle className="text-center font-wwf text-2xl md:text-3xl lg:text-4xl font-normal">Welcome to One Planet Academy</DialogTitle>
                            </DialogHeader>

                            <div className="space-y-6 pt-4">
                                <div className="space-y-2 text-center">
                                    <p className="text-muted-foreground">
                                        We're excited to have you on board. To get started and make the most of your experience, please take a moment
                                        to complete your profile.
                                    </p>
                                </div>
                                <div className="relative mt-4 flex flex-col items-center gap-3">
                                    <Button variant="grn" size="lg2" onClick={() => setCurrentView('form')}>
                                        Complete Your Profile
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        className="h-max cursor-pointer py-0 text-sm text-muted-foreground underline transition-colors hover:bg-transparent hover:text-black focus-visible:ring-0 focus-visible:outline-none"
                                        onClick={() => onOpenChange(false)}
                                    >
                                        Skip
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </>
                )}

                {currentView === 'form' && (
                    <>
                        <div className="no-scrollbar h-full overflow-y-scroll">
                            <DialogHeader>
                                <div className="flex items-center gap-2">
                                    <DialogTitle>Complete Your Profile</DialogTitle>
                                </div>
                            </DialogHeader>
                            <form onSubmit={handleSubmit(onSubmit)} className="py-4">
                                <div className="mb-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
                                    <div className="relative space-y-2 lg:col-span-2">
                                        <Controller
                                            control={control}
                                            name="name"
                                            rules={{ required: true }}
                                            render={({ field }) => (
                                                <Input
                                                    id="name"
                                                    autoComplete="off"
                                                    label="Enter Username"
                                                    {...field}
                                                    required
                                                />
                                            )}
                                        />
                                        {form.formState.errors.name && (
                                            <p className="flex items-center gap-1.5 text-red-500">
                                                <Info className="size-4" />
                                                <span className="text-sm">{form.formState.errors.name.message}</span>
                                            </p>
                                        )}
                                    </div>
                                    <div className="relative space-y-2">
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <Button
                                                    variant="outline"
                                                    className="!h-12 md:!h-16 w-full justify-start border-gray-400 text-left font-normal focus:border-[var(--wwf-primary)] focus:shadow-md data-[placeholder]:text-black"
                                                >
                                                    {selectedAge ? `${selectedAge} years` : 'Date of Birth'}
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="z-[9999] w-auto p-0" align="start">
                                                <Calendar
                                                    mode="single"
                                                    onSelect={(date) => {
                                                        if (!date) return;
                                                        setValue('age', calculateAge(date), {
                                                            shouldValidate: true,
                                                            shouldDirty: true,
                                                        });
                                                    }}
                                                    captionLayout="dropdown"
                                                    fromYear={1950}
                                                    toYear={new Date().getFullYear()}
                                                    className="z-[9999]"
                                                />
                                            </PopoverContent>
                                        </Popover>
                                        {form.formState.errors.age && (
                                            <p className="flex items-start gap-1.5 text-red-500">
                                                <Info className="size-3 mt-0.5 shrink-0 sm:size-4" />
                                                <span className="text-xs sm:text-sm">{form.formState.errors.age.message}</span>
                                            </p>
                                        )}
                                    </div>
                                    {rules.showSchool && (
                                        <div className="relative space-y-2">
                                            <Controller
                                                control={control}
                                                name="school_name"
                                                rules={{ required: true }}
                                                render={({ field }) => (
                                                    <Input
                                                        id="schoolName"
                                                        autoComplete="off"
                                                        label="School Name"
                                                        {...field}
                                                        required
                                                    />
                                                )}
                                            />
                                            {form.formState.errors.school_name && (
                                                <p className="flex items-center gap-1.5 text-red-500">
                                                    <Info className="size-4" />
                                                    <span className="text-sm">{form.formState.errors.school_name.message}</span>
                                                </p>
                                            )}
                                        </div>
                                    )}
                                    {/* Citizen → Occupation */}
                                    {!rules.showSchool && rules.showOccupation && (
                                        <div className="relative space-y-2">
                                            <Controller
                                                control={control}
                                                name="occupation"
                                                rules={{ required: true }}
                                                render={({ field }) => <Input autoComplete="off" id="occupation" label="Occupation" {...field} />}
                                            />
                                            {form.formState.errors.occupation && (
                                                <p className="flex items-center gap-1.5 text-red-500">
                                                    <Info className="size-4" />
                                                    <span className="text-sm">{form.formState.errors.occupation.message}</span>
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </div>
                                {/* <div className="mb-4 grid grid-cols-2 gap-4">
                                    <div className="relative space-y-2">
                                        <Controller
                                            control={control}
                                            name="state"
                                            rules={{ required: true }}
                                            render={({ field }) => (
                                                <Select value={field.value} onValueChange={field.onChange}>
                                                    <SelectTrigger
                                                        id="state"
                                                        className="!h-12 md:!h-16 w-full rounded-md border-gray-400 focus:border-[var(--wwf-primary)] focus:shadow-md data-[placeholder]:text-black"
                                                    >
                                                        <SelectValue placeholder="Select State" />
                                                    </SelectTrigger>
                                                    <SelectContent className="z-[9999]">
                                                        {indianStates.map((state) => (
                                                            <SelectItem key={state} value={state}>
                                                                {state}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            )}
                                        />
                                        {form.formState.errors.state && (
                                            <p className="flex items-start gap-1.5 text-red-500">
                                                <Info className="size-3 mt-0.5 shrink-0 sm:size-4" />
                                                <span className="text-xs sm:text-sm">{form.formState.errors.state.message}</span>
                                            </p>
                                        )}
                                    </div>
                                    <div className="relative space-y-2">
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <Button
                                                    variant="outline"
                                                    className="!h-12 md:!h-16 w-full justify-start border-gray-400 text-left font-normal focus:border-[var(--wwf-primary)] focus:shadow-md data-[placeholder]:text-black"
                                                >
                                                    {selectedAge ? `${selectedAge} years` : 'Date of Birth'}
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="z-[9999] w-auto p-0" align="start">
                                                <Calendar
                                                    mode="single"
                                                    onSelect={(date) => {
                                                        if (!date) return;
                                                        setValue('age', calculateAge(date), {
                                                            shouldValidate: true,
                                                            shouldDirty: true,
                                                        });
                                                    }}
                                                    captionLayout="dropdown"
                                                    fromYear={1950}
                                                    toYear={new Date().getFullYear()}
                                                    className="z-[9999]"
                                                />
                                            </PopoverContent>
                                        </Popover>
                                        {form.formState.errors.age && (
                                            <p className="flex items-start gap-1.5 text-red-500">
                                                <Info className="size-3 mt-0.5 shrink-0 sm:size-4" />
                                                <span className="text-xs sm:text-sm">{form.formState.errors.age.message}</span>
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <div className="mb-4 grid grid-cols-2 gap-4">
                                    <div className="relative space-y-2">
                                        <Controller
                                            control={control}
                                            name="gender"
                                            rules={{ required: true }}
                                            render={({ field }) => (
                                                <Select value={field.value} onValueChange={field.onChange}>
                                                    <SelectTrigger
                                                        id="gender"
                                                        className="!h-12 md:!h-16 w-full rounded-md border-gray-400 focus:border-[var(--wwf-primary)] focus:shadow-md data-[placeholder]:text-black"
                                                    >
                                                        <SelectValue placeholder="Gender" />
                                                    </SelectTrigger>
                                                    <SelectContent className="z-[9999]">
                                                        <SelectItem value="male">Male</SelectItem>
                                                        <SelectItem value="female">Female</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            )}
                                        />
                                        {form.formState.errors.gender && (
                                            <p className="flex items-start gap-1.5 text-red-500">
                                                <Info className="size-3 mt-0.5 shrink-0 sm:size-4" />
                                                <span className="text-xs sm:text-sm">{form.formState.errors.gender.message}</span>
                                            </p>
                                        )}
                                    </div>

                                    <div className="relative space-y-2">
                                        {rules.showGrade && (
                                            <>
                                                <Controller
                                                    control={control}
                                                    name="grade"
                                                    rules={{ required: true }}
                                                    render={({ field }) => (
                                                        <Select value={field.value} onValueChange={field.onChange}>
                                                            <SelectTrigger className="!h-12 md:!h-16 w-full rounded-md border-gray-400 focus:border-[var(--wwf-primary)] data-[placeholder]:text-black">
                                                                <SelectValue placeholder="Select Grade" />
                                                            </SelectTrigger>
                                                            <SelectContent className="z-[9999]">
                                                                <SelectItem value="1-5">Grade 1–5</SelectItem>
                                                                <SelectItem value="6-8">Grade 6–8</SelectItem>
                                                                <SelectItem value="9-12">Grade 9–12</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                    )}
                                                />
                                                {form.formState.errors.grade && (
                                                    <p className="flex items-start gap-1.5 text-red-500">
                                                        <Info className="size-3 mt-0.5 shrink-0 sm:size-4" />
                                                        <span className="text-xs sm:text-sm">{form.formState.errors.grade.message}</span>
                                                    </p>
                                                )}
                                            </>
                                        )}

                                        {!rules.showGrade && rules.showSchool && (
                                            <>
                                                <Controller
                                                    control={control}
                                                    name="school_name"
                                                    rules={{ required: true }}
                                                    render={({ field }) => (
                                                        <Input autoComplete="off" id="schoolName" label="School Name" {...field} />
                                                    )}
                                                />
                                                {form.formState.errors.school_name && (
                                                    <p className="flex items-start gap-1.5 text-red-500">
                                                        <Info className="size-3 mt-0.5 shrink-0 sm:size-4" />
                                                        <span className="text-xs sm:text-sm">{form.formState.errors.school_name.message}</span>
                                                    </p>
                                                )}
                                            </>
                                        )}

                                        {!rules.showGrade && !rules.showSchool && rules.showOccupation && (
                                            <>
                                                <Controller
                                                    control={control}
                                                    name="occupation"
                                                    rules={{ required: true }}
                                                    render={({ field }) => <Input autoComplete="off" id="occupation" label="Occupation" {...field} />}
                                                />
                                                {form.formState.errors.occupation && (
                                                    <p className="flex items-start gap-1.5 text-red-500">
                                                        <Info className="size-3 mt-0.5 shrink-0 sm:size-4" />
                                                        <span className="text-xs sm:text-sm">{form.formState.errors.occupation.message}</span>
                                                    </p>
                                                )}
                                            </>
                                        )}
                                    </div>
                                </div>
                                {rules.showGrade && rules.showSchool && (
                                    <div className="flex-1 space-y-2">
                                        <Controller
                                            control={control}
                                            name="school_name"
                                            rules={{ required: true }}
                                            render={({ field }) => (
                                                <Input
                                                    id="schoolName"
                                                    autoComplete="off"
                                                    label="School Name"
                                                    {...field}
                                                    required
                                                    containerClassName="mb-6"
                                                />
                                            )}
                                        />
                                        {form.formState.errors.school_name && (
                                            <p className="flex items-start gap-1.5 text-red-500">
                                                <Info className="size-3 mt-0.5 shrink-0 sm:size-4" />
                                                <span className="text-xs sm:text-sm">{form.formState.errors.school_name.message}</span>
                                            </p>
                                        )}
                                    </div>
                                )} */}
                                <div className="flex gap-4">
                                    {/* ✅ Unique Code select */}
                                    <div className="relative flex-1 space-y-2">
                                        <label
                                            htmlFor="unique_code"
                                            className="absolute top-0 left-3 translate-y-[-50%] bg-white px-2 text-sm font-light text-[var(--wwf-secondry)] duration-150"
                                        >
                                            Do you have unique code?
                                        </label>
                                        <Controller
                                            control={control}
                                            name="unique_code"
                                            rules={{ required: true }}
                                            // render={({ field }) => (
                                            //   <Select value={field.value} onValueChange={field.onChange}>
                                            render={({ field }) => (
                                                <Select
                                                    value={field.value}
                                                    onValueChange={(val) => {
                                                        field.onChange(val); // Update the select state
                                                        // 4. Handle the side-effect cleanly here
                                                        if (val === 'no') {
                                                            setValue('code', 'N/A', { shouldValidate: true });
                                                        } else {
                                                            setValue('code', '', { shouldValidate: true });
                                                        }
                                                    }}
                                                >
                                                    <SelectTrigger
                                                        id="uniqueCode"
                                                        className="mb-6 !h-12 md:!h-16 w-full truncate rounded-md border-gray-400 focus:border-[var(--wwf-primary)] focus:shadow-md data-[placeholder]:text-black"
                                                    >
                                                        <SelectValue placeholder="Enter Your Unique Code" />
                                                    </SelectTrigger>
                                                    <SelectContent className="z-[9999]">
                                                        <SelectItem value="yes">Yes</SelectItem>
                                                        <SelectItem value="no">No</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            )}
                                        />

                                        {form.formState.errors.unique_code && (
                                            <p className="flex items-center mt-2 gap-1.5 text-red-500">
                                                <Info className="size-3 mt-0.5 shrink-0 sm:size-4" />
                                                <span className="text-xs sm:text-sm">{form.formState.errors.unique_code.message}</span>
                                            </p>
                                        )}
                                    </div>

                                    {/* ✅ Show text field only if 'Yes' is selected */}
                                    {uniqueCodeStatus === 'yes' && (
                                        <div className="flex-1 space-y-2">
                                            <Controller
                                                control={control}
                                                name="code"
                                                rules={{
                                                    required: watch('unique_code') === 'yes' ? 'Unique code is required' : false,
                                                }}
                                                render={({ field }) => (
                                                    <Input
                                                        autoComplete="off"
                                                        id="uniqueCodeText"
                                                        label="Enter Unique Code"
                                                        {...field}
                                                        containerClassName="mb-0"
                                                        required
                                                    />
                                                )}
                                            />
                                            {form.formState.errors.code && (
                                                <p className="mb-6 flex items-start gap-1.5 text-red-500">
                                                    <Info className="size-3 mt-0.5 shrink-0 sm:size-4" />
                                                    <span className="text-xs sm:text-sm">{form.formState.errors.code.message}</span>
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </div>

                                <div className="relative space-y-2">
                                    <label
                                        htmlFor="bio"
                                        className="absolute left-3 translate-y-[-50%] bg-white px-2 font-light text-[var(--wwf-secondry)]"
                                    >
                                        Your Bio
                                    </label>
                                    <Controller
                                        control={control}
                                        name="bio"
                                        rules={{ required: true }}
                                        render={({ field }) => (
                                            <Textarea
                                                maxLength={500}
                                                {...field}
                                                rows={3}
                                                className="rounded-md border-gray-400 pt-5 shadow-none focus:border-[var(--wwf-primary)] focus:shadow-md focus-visible:border-[var(--wwf-primary)] focus-visible:ring-0"
                                            />
                                        )}
                                    />
                                    {form.formState.errors.bio && (
                                        <p className="flex items-start gap-1.5 text-red-500">
                                            <Info className="size-3 mt-0.5 shrink-0 sm:size-4" />
                                            <span className="text-xs sm:text-sm">{form.formState.errors.bio.message}</span>
                                        </p>
                                    )}
                                </div>

                                {form.formState.errors.root?.captcha && (
                                    <div className="mt-4 flex items-center rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                                        <ShieldAlert className="me-2 size-4 flex-shrink-0" />
                                        <span>{form.formState.errors.root.captcha.message}</span>
                                    </div>
                                )}

                                <div className="mt-8 flex">
                                    <Button variant="grn" size="lg2" type="submit" className="flex-1" disabled={profileMutation.isPending}>
                                        {profileMutation.isPending ? 'Submitting...' : 'Submit'}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </>
                )}

                {currentView === 'success' && (
                    <>
                        <DialogHeader className="space-y-4 text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
                                <CheckCircle className="h-8 w-8 text-green-500" />
                            </div>
                            <DialogTitle className="text-center text-2xl font-bold">Profile Complete!</DialogTitle>
                        </DialogHeader>

                        <div className="space-y-6 py-4">
                            <div className="space-y-2 text-center">
                                <p className="text-muted-foreground">
                                    Thank you for completing your profile! You're all set to explore our platform and make the most of your
                                    experience.
                                </p>
                            </div>
                            <div className="flex justify-center">
                                <Button variant="grn" size="lg2" onClick={() => onOpenChange(false)}>
                                    Get Started
                                </Button>
                            </div>
                        </div>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
