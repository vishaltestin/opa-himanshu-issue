import Input from '@/components/form/input/Input';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useEffect } from 'react';

import { getUser } from '@/api/authAPi';
import axios from '@/lib/api';
import { normalizeWelcomePayload, profileFieldRules } from '@/lib/formRoleUtils';
import { SCORE_POINTS } from '@/lib/score';
import { WelcomeProfileFormValues, welcomeProfileSchema } from '@/schema/profileSchema';
import { useAuthStore } from '@/store/authStore';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Info, ShieldAlert, TriangleAlert } from 'lucide-react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';

// Reusing your indianStates and calculateAge arrays/functions here...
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

const calculateAge = (dob: Date) => {
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
        age--;
    }
    return age.toString();
};

export function CompleteProfileForm({ onCompleted }: { onCompleted: () => void }) {
    const { role, user } = useAuthStore();
    const queryClient = useQueryClient();
    const rules = profileFieldRules[role ?? 'student'];
    const setAuth = useAuthStore((s) => s.setAuth);
    const { executeRecaptcha } = useGoogleReCaptcha();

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
    const uniqueCodeStatus = watch('unique_code');
    const selectedAge = watch('age');

    useEffect(() => {
        // if (!rules.showGrade) setValue('grade', 'N/A');
        if (!rules.showSchool) setValue('school_name', 'N/A');
        if (!rules.showOccupation) setValue('occupation', 'N/A');
    }, [role, rules, setValue]);

    const scoreMutation = useMutation({
        mutationFn: async () => {
            return axios.post('/score', {
                user_id: user?.id,
                score_type: 'profile_completed',
                score: SCORE_POINTS.profileCompleted,
            });
        },
        onSuccess() {
            queryClient.invalidateQueries({ queryKey: ['total-score', user?.id] });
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
            if (data?.status === 0) throw new Error(data.message || 'Something went wrong');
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
            await queryClient.invalidateQueries({ queryKey: ['profile-percentage'] });
            scoreMutation.mutate();
            toast.success(data?.message || 'Profile updated successfully');

            // Trigger the callback so the parent component knows it's done!
            onCompleted();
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

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-6">
            {/* The Warning Message */}
            <div className="flex items-center gap-2 rounded-md border border-amber-200 bg-amber-50 p-3 text-amber-700">
                <TriangleAlert className="size-5 shrink-0" />
                <p className="text-sm font-medium">Profile not completed. Please fill out your details to earn your profile completion points.</p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="relative space-y-2 lg:col-span-2">
                    <Controller
                        control={control}
                        name="name"
                        rules={{ required: true }}
                        render={({ field }) => (
                            <Input
                                id="name"
                                autoComplete="off"
                                label="Enter Your Username"
                                {...field}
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
                                className="!h-16 w-full justify-start border-gray-400 text-left font-normal focus:border-[var(--wwf-primary)] data-[placeholder]:text-black"
                            >
                                {selectedAge ? `${selectedAge} years` : 'Your Age'}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="z-[9999] w-auto p-0" align="start">
                            <Calendar
                                mode="single"
                                onSelect={(date) => {
                                    if (!date) return;
                                    setValue('age', calculateAge(date), { shouldValidate: true, shouldDirty: true });
                                }}
                                captionLayout="dropdown"
                                fromYear={1950}
                                toYear={new Date().getFullYear()}
                            />
                        </PopoverContent>
                    </Popover>
                    {form.formState.errors.age && (
                        <p className="flex items-center gap-1.5 text-red-500">
                            <Info className="size-4" />
                            <span className="text-sm">{form.formState.errors.age.message}</span>
                        </p>
                    )}
                </div>
                {rules.showSchool && (
                    <div className="relative space-y-2">
                        <Controller
                            control={control}
                            rules={{ required: true }}
                            name="school_name"
                            render={({ field }) => (
                                <Input autoComplete="off" id="schoolName" label="School Name" {...field} />
                            )}
                        />
                    </div>
                )}
                {!rules.showSchool && rules.showOccupation && (
                    <div className="relative space-y-2">
                        <Controller
                            control={control}
                            rules={{ required: true }}
                            name="occupation"
                            render={({ field }) => (
                                <Input autoComplete="off" id="occupation" label="Occupation" {...field} />
                            )}
                        />
                    </div>
                )}
            </div>

            {/* <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="relative space-y-2">
                    <Controller
                        control={control}
                        name="state"
                        render={({ field }) => (
                            <Select value={field.value} onValueChange={field.onChange}>
                                <SelectTrigger className="!h-16 w-full rounded-md border-gray-400 focus:border-[var(--wwf-primary)] data-[placeholder]:text-black">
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
                        <p className="flex items-center gap-1.5 text-red-500">
                            <Info className="size-4" />
                            <span className="text-sm">{form.formState.errors.state.message}</span>
                        </p>
                    )}
                </div>

                <div className="relative space-y-2">
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                                variant="outline"
                                className="!h-16 w-full justify-start border-gray-400 text-left font-normal focus:border-[var(--wwf-primary)] data-[placeholder]:text-black"
                            >
                                {selectedAge ? `${selectedAge} years` : 'Your Age'}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="z-[9999] w-auto p-0" align="start">
                            <Calendar
                                mode="single"
                                onSelect={(date) => {
                                    if (!date) return;
                                    setValue('age', calculateAge(date), { shouldValidate: true, shouldDirty: true });
                                }}
                                captionLayout="dropdown"
                                fromYear={1950}
                                toYear={new Date().getFullYear()}
                            />
                        </PopoverContent>
                    </Popover>
                    {form.formState.errors.age && (
                        <p className="flex items-center gap-1.5 text-red-500">
                            <Info className="size-4" />
                            <span className="text-sm">{form.formState.errors.age.message}</span>
                        </p>
                    )}
                </div>

                <div className="relative space-y-2">
                    <Controller
                        control={control}
                        name="gender"
                        render={({ field }) => (
                            <Select value={field.value} onValueChange={field.onChange}>
                                <SelectTrigger className="!h-16 w-full rounded-md border-gray-400 focus:border-[var(--wwf-primary)] data-[placeholder]:text-black">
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
                        <p className="flex items-center gap-1.5 text-red-500">
                            <Info className="size-4" />
                            <span className="text-sm">{form.formState.errors.gender.message}</span>
                        </p>
                    )}
                </div>

                <div className="relative space-y-2">
                    {rules.showGrade && (
                        <Controller
                            control={control}
                            name="grade"
                            render={({ field }) => (
                                <Select value={field.value} onValueChange={field.onChange}>
                                    <SelectTrigger className="!h-16 w-full rounded-md border-gray-400 focus:border-[var(--wwf-primary)] data-[placeholder]:text-black">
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
                    )}
                    {!rules.showGrade && rules.showSchool && (
                        <Controller
                            control={control}
                            name="school_name"
                            render={({ field }) => <Input autoComplete="off" id="schoolName" label="School Name" {...field} />}
                        />
                    )}
                    {!rules.showGrade && !rules.showSchool && rules.showOccupation && (
                        <Controller
                            control={control}
                            name="occupation"
                            render={({ field }) => <Input autoComplete="off" id="occupation" label="Occupation" {...field} />}
                        />
                    )}
                    {form.formState.errors.grade && (
                        <p className="flex items-center gap-1.5 text-red-500">
                            <Info className="size-4" />
                            <span className="text-sm">{form.formState.errors.grade.message}</span>
                        </p>
                    )}
                </div>
            </div>

            {rules.showGrade && rules.showSchool && (
                <div className="space-y-2">
                    <Controller
                        control={control}
                        name="school_name"
                        render={({ field }) => <Input id="schoolName" autoComplete="off" label="School Name" {...field} required />}
                    />
                </div>
            )} */}

            {/* Unique Code */}
            <div className="flex gap-4">
                <div className="relative flex-1 space-y-2">
                    <label
                        htmlFor="unique_code"
                        className="absolute top-0 left-3 translate-y-[-50%] bg-white px-2 text-sm font-light text-[var(--wwf-secondry)]"
                    >
                        Do you have unique code?
                    </label>
                    <Controller
                        control={control}
                        name="unique_code"
                        render={({ field }) => (
                            <Select
                                value={field.value}
                                onValueChange={(val) => {
                                    field.onChange(val);
                                    if (val === 'no') setValue('code', 'N/A', { shouldValidate: true });
                                    else setValue('code', '', { shouldValidate: true });
                                }}
                            >
                                <SelectTrigger className="!h-16 w-full rounded-md border-gray-400 focus:border-[var(--wwf-primary)] data-[placeholder]:text-black">
                                    <SelectValue placeholder="Select Option" />
                                </SelectTrigger>
                                <SelectContent className="z-[9999]">
                                    <SelectItem value="yes">Yes</SelectItem>
                                    <SelectItem value="no">No</SelectItem>
                                </SelectContent>
                            </Select>
                        )}
                    />
                </div>
                {uniqueCodeStatus === 'yes' && (
                    <div className="flex-1 space-y-2">
                        <Controller
                            control={control}
                            name="code"
                            render={({ field }) => <Input autoComplete="off" id="uniqueCodeText" label="Enter Unique Code" {...field} required />}
                        />
                    </div>
                )}
            </div>

            {/* Bio */}
            <div className="relative space-y-2">
                <label htmlFor="bio" className="absolute left-3 translate-y-[-50%] bg-white px-2 font-light text-[var(--wwf-secondry)]">
                    Your Bio
                </label>
                <Controller
                    control={control}
                    name="bio"
                    render={({ field }) => (
                        <Textarea
                            maxLength={500}
                            {...field}
                            rows={6}
                            className="rounded-md border-gray-400 pt-5 shadow-none focus:border-[var(--wwf-primary)]"
                        />
                    )}
                />
            </div>

            {form.formState.errors.root?.captcha && (
                <div className="mt-4 flex items-center rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                    <ShieldAlert className="me-2 size-4 flex-shrink-0" />
                    <span>{form.formState.errors.root.captcha.message}</span>
                </div>
            )}

            <Button variant="grn" size="lg2" type="submit" disabled={profileMutation.isPending}>
                {profileMutation.isPending ? 'Submitting...' : 'Submit to Complete Profile'}
            </Button>
        </form>
    );
}
