import Input from '@/components/form/input/Input';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { encryptPayload } from '@/lib/encryption';
import { VITE_APP_URL } from '@/lib/app-url';
import {
    ArrowLeft,
    Calendar as CalendarIcon,
    Camera,
    CheckCircle,
    Clock,
    Eye,
    EyeOff,
    File,
    FileCheck,
    Image,
    Info,
    Lock,
    Mail,
    Phone,
    Rocket,
    ShieldAlert,
    Upload,
    User,
} from 'lucide-react';
import type React from 'react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import Footer from '@/components/Footer';
import AppLayout from '@/layout/AppLayout';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';

import { getUser } from '@/api/authAPi';
import ChangeEmailCard from '@/components/dashboard/ChangeEmail';
import ChangePhoneCard from '@/components/dashboard/ChangePhoneNumber';
import { CompleteProfileForm } from '@/components/dashboard/CompleteProfileForm';
import { JumpingBarsLoader } from '@/components/loaders/JumpingBarsLoader';
import { useCheckMobile } from '@/hooks/useAuth';
import { useEnrolledCourses } from '@/hooks/useTotalEnrolledCourse';
import axios from '@/lib/api';
import { normalizeWelcomePayload, profileFieldRules } from '@/lib/formRoleUtils';
import { changePasswordSchema, ChangePasswordValues } from '@/schema/passwordSchema';
import { ProfileFormValues, profileSchema } from '@/schema/profileSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from '@inertiajs/react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { format } from 'date-fns';
import { motion } from 'framer-motion';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';

const PREDEFINED_AVATARS = [
    'photos/Avatars/avatar-1.png',
    'photos/Avatars/avatar-2.png',
    'photos/Avatars/avatar-3.png',
    'photos/Avatars/avatar-4.png',
    'photos/Avatars/avatar-5.png',
    'photos/Avatars/avatar-6.png',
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

export default function EditProfilePage() {
    const [open, setOpen] = useState(false);
    const [agePopoverOpen, setAgePopoverOpen] = useState(false);
    const [dob, setDob] = useState<Date | undefined>(undefined);

    const [showOldPassword, setShowOldPassword] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [imageCaptchaError, setImageCaptchaError] = useState<string | null>(null);

    const [activeCard, setActiveCard] = useState('phone');

    const queryClient = useQueryClient();

    const [isNewlyCompleted, setIsNewlyCompleted] = useState(false);

    const [newPhone, setNewPhone] = useState('');
    const [phoneStatus, setPhoneStatus] = useState<'idle' | 'checking' | 'valid' | 'taken'>('idle');

    // const [newProfileImage, setNewProfileImage] = useState<string | null>(null);
    // const [isDragOver, setIsDragOver] = useState(false);
    // const fileInputRef = useRef<HTMLInputElement>(null);
    // const [profileImageFile, setProfileImageFile] = useState<File | null>(null);

    const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);

    const { role, user, _hasHydrated } = useAuthStore();
    const setAuth = useAuthStore((s) => s.setAuth);
    const rules = profileFieldRules[role ?? 'student'];

    const { executeRecaptcha } = useGoogleReCaptcha();

    const authUserId = user?.id;

    // console.log('user', user);

    // const profileImageUrl =
    //     user?.avatar ? user.avatar : "/images/user-img-2.png";
    const profileImageUrl = user?.avatar ? user.avatar : role === 'teacher' ? '/images/user-img-3.png' : '/images/user-img-2.png';

    const { data: profileRes, isLoading: isProfileLoading } = useQuery({
        queryKey: ['edit-profile-user'],
        queryFn: async () => {
            const res = await axios.get('/get-user');
            return res.data;
        },
        enabled: !!user, // session-based guard
    });

    const {
        data: profilePercentage,
        refetch: refetchPercentage,
        isLoading: percentageLoading,
    } = useQuery({
        queryKey: ['profile-percentage', authUserId],
        queryFn: async () => {
            const res = await axios.get('/completion_percentage');
            return res.data;
        },
        enabled: !!authUserId,
    });

    const handleProfileCompleted = async () => {
        // 1. Instantly hide the welcome form
        setIsNewlyCompleted(true);

        // 2. Force the Edit form to fetch the data you JUST saved so the inputs aren't empty
        await queryClient.invalidateQueries({ queryKey: ['edit-profile-user'] });
        await queryClient.invalidateQueries({ queryKey: ['profile-percentage'] });
    };

    const completion = profilePercentage?.completion_percentage ?? 0;
    const isProfileCompleteStatus = completion === 100;

    const isProfileIncomplete = profilePercentage && profilePercentage.completion_percentage < 75;
    const showWelcomeForm = isProfileIncomplete && !isNewlyCompleted;
    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            name: '',
            // gender: undefined,
            // age: undefined,
            // grade: undefined,
            // school_name: '',
            // state: undefined,
            unique_code: undefined,
            code: '',
            // bio: '',
            occupation: '',
        },
    });

    useEffect(() => {
        if (!profileRes?.success) return;

        const register = profileRes.register;
        const userData = profileRes.user;

        // const ageValue = register?.age;

        form.reset({
            name: userData.first_name ?? '',
            // gender: register?.Gender ?? undefined,
            // age: ageValue ?? undefined,
            // grade: register?.grade ?? undefined,
            // school_name: register?.school_name ?? '',
            // state: register?.State ?? undefined,
            unique_code: register?.unique_code ?? undefined,
            code: register?.code ?? '',
            // bio: register?.bio ?? '',
            occupation: register?.occupation ?? '',
        });
        // if (ageValue) {
        //     const year = new Date().getFullYear() - Number(ageValue);
        //     setDob(new Date(year, 0, 1));
        // }
    }, [profileRes, form]);

    const passwordForm = useForm<ChangePasswordValues>({
        resolver: zodResolver(changePasswordSchema),
        defaultValues: {
            old_password: '',
            password: '',
            password_confirmation: '',
        },
    });

    const {
        control: passwordControl,
        handleSubmit: handlePasswordSubmit,
        reset: resetPasswordForm,
        setError: setPasswordError,
        clearErrors: clearPasswordErrors,
        formState: { errors: passwordErrors },
    } = passwordForm;

    const {
        control,
        handleSubmit,
        watch,
        setValue,
        setError,
        clearErrors,
        formState: { errors },
    } = form;


    const { data: badges } = useQuery({
        queryKey: ['badge', authUserId],
        queryFn: async () => {
            const res = await axios.post('/badge', {
                user_id: authUserId,
            });
            return res.data;
        },
        enabled: !!authUserId,
    });
    const { data: myScore } = useQuery({
        queryKey: ['total-score', authUserId],
        queryFn: async () => {
            const res = await axios.post('/total-score', {
                user_id: authUserId,
            });
            return res.data;
        },
        enabled: !!authUserId,
    });
    const { data: certificate } = useQuery({
        queryKey: ['certificates', authUserId],
        queryFn: async () => {
            const res = await axios.post('/certificates', {
                user_id: authUserId,
            });
            return res.data;
        },
        enabled: !!authUserId,
    });

    const { courses, totalEnroll, isLoading } = useEnrolledCourses(authUserId, _hasHydrated);

    const completedCourses = useMemo(() => {
        return courses.filter((course: any) => course.lessons?.length > 0 && course.lessons.every((l: any) => l.progress_percentage === 100)).length;
    }, [courses]);

    // const buildBaseProfilePayload = (register: any) => ({
    //     state: register?.State ?? "",
    //     gender: register?.Gender ?? "",
    //     age: register?.age ?? "",

    //     grade: register?.grade ?? "",
    //     school_name: register?.school_name ?? "",
    //     occupation: register?.occupation ?? "",

    //     unique_code: register?.unique_code ?? "no",
    //     code: register?.code ?? "",

    //     bio: register?.bio ?? "",
    // });

    const buildBaseProfilePayload = (register: any) => ({
        // state: register?.State ?? '',
        // gender: register?.Gender ?? '',
        // age: register?.age ?? '',
        // grade: register?.grade ?? '',
        // school_name: register?.school_name ?? '',
        occupation: register?.occupation ?? '',
        unique_code: register?.unique_code ?? 'no',
        code: register?.code ?? '',
        // bio: register?.bio ?? '',
    });

    const profileMutation = useMutation({
        mutationFn: async ({ values, token }: { values: ProfileFormValues; token: string }) => {
            const base = buildBaseProfilePayload(profileRes?.register);

            // 2. merge edited values
            const mergedValues = {
                ...base,
                ...values,
            };

            // normalize exactly like Welcome
            const payload = normalizeWelcomePayload(mergedValues, rules);

            // Edit profile APIs
            const api = role === 'citizen' ? '/citizen-profile' : '/profile';

            const finalPayload = {
                ...payload,
                name: values.name,
                'g-recaptcha-response': token,
            };

            const { data } = await axios.post(api, finalPayload);

            if (data?.status === 0) {
                throw new Error(data.message);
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

            toast.success(data.message || 'Profile updated');
        },

        onError: (err: any) => {
            const errorMsg = err?.message || 'Profile update failed';
            const lowerMsg = errorMsg.toLowerCase();

            if (lowerMsg.includes('recaptcha') || lowerMsg.includes('captcha') || lowerMsg.includes('bot')) {
                setError('root.captcha', {
                    type: 'server',
                    message: 'Security Validation Failed. Please try again.',
                });
            } else {
                toast.error(errorMsg);
            }
        },
    });

    const changePasswordMutation = useMutation({
        mutationFn: async ({ values, token }: { values: ChangePasswordValues; token: string }) => {
            const payloadWithCaptcha = {
                ...values,
                'g-recaptcha-response': token,
            };
            const { data } = await axios.post('/changepassword', payloadWithCaptcha);

            if (data?.status === 0) {
                throw new Error(data.message);
            }

            return data;
        },

        onSuccess: (data) => {
            toast.success(data?.message || 'Password updated successfully');
            resetPasswordForm();

            setShowOldPassword(false);
            setShowPassword(false);
            setShowConfirmPassword(false);
        },

        onError: (err: any) => {
            const errorMsg = err?.response?.data?.message || err?.message || 'Failed to update password';
            const lowerMsg = errorMsg.toLowerCase();

            // Catch backend Captcha string errors
            if (lowerMsg.includes('recaptcha') || lowerMsg.includes('captcha') || lowerMsg.includes('bot')) {
                setPasswordError('root.captcha', {
                    type: 'server',
                    message: 'Security Validation Failed. Please try again.',
                });
            } else {
                toast.error(errorMsg);
            }
        },
    });

    const profileImageMutation = useMutation({
        mutationFn: async ({ avatar, token }: { avatar: string; token: string }) => {
            const formData = new FormData();
            formData.append('profile_img', avatar);

            formData.append('g-recaptcha-response', token);

            const { data } = await axios.post('/profile-img', formData);

            if (data?.status === 0) {
                throw new Error(data.message);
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

            toast.success(data.message || 'Profile image updated');
            // clearNewImage();
            setSelectedAvatar(null);
            setImageCaptchaError(null);
            setOpen(false);
        },

        onError: (err: any) => {
            const errorMsg = err?.message || 'Failed to update profile image';
            const lowerMsg = errorMsg.toLowerCase();

            // Catch backend Captcha string errors
            if (lowerMsg.includes('recaptcha') || lowerMsg.includes('captcha') || lowerMsg.includes('bot')) {
                setImageCaptchaError('Security Validation Failed. Please try again.');
            } else {
                toast.error(errorMsg);
            }
        },
    });

    const { mutateAsync: checkMobileAsync } = useCheckMobile();

    useEffect(() => {
        if (newPhone.length !== 10) {
            setPhoneStatus('idle');
            return;
        }

        const timeout = setTimeout(async () => {
            try {
                setPhoneStatus('checking');
                const res = await checkMobileAsync(newPhone);

                if (res?.status === 1) {
                    setPhoneStatus('valid');
                } else {
                    setPhoneStatus('taken');
                }
            } catch {
                setPhoneStatus('taken');
            }
        }, 500); // debounce

        return () => clearTimeout(timeout);
    }, [newPhone, checkMobileAsync]);

    const onSubmit = async (values: ProfileFormValues) => {
        clearErrors('root');

        if (!executeRecaptcha) {
            setError('root.captcha', {
                type: 'manual',
                message: 'Security check is still loading. Please try again.',
            });
            return;
        }

        try {
            // Using 'welcome_profile' action as requested
            const token = await executeRecaptcha('welcome_profile');
            if (!token) throw new Error('reCAPTCHA token empty');

            profileMutation.mutate({ values, token });
        } catch (error) {
            console.error('reCAPTCHA Error:', error);
            setError('root.captcha', {
                type: 'manual',
                message: 'Unable to verify security check. Please disable ad-blockers and try again.',
            });
        }
    };

    const onError = (errors: any) => {
        console.log('FORM ERRORS', errors);
    };

    const onPasswordSubmit = async (values: ChangePasswordValues) => {
        clearPasswordErrors('root');

        if (!executeRecaptcha) {
            setPasswordError('root.captcha', {
                type: 'manual',
                message: 'Security check is still loading. Please try again.',
            });
            return;
        }

        try {
            const token = await executeRecaptcha('change_password');
            if (!token) throw new Error('reCAPTCHA token empty');

            const encryptedValues = {
                old_password: await encryptPayload(values.old_password),
                password: await encryptPayload(values.password),
                password_confirmation: await encryptPayload(values.password_confirmation),
            };

            changePasswordMutation.mutate({ values: encryptedValues, token });
        } catch (error) {
            console.error('reCAPTCHA Error:', error);
            setPasswordError('root.captcha', {
                type: 'manual',
                message: 'Unable to verify security check. Please disable ad-blockers and try again.',
            });
        }
    };

    // const handleFiles = useCallback(
    //     (fileList: FileList) => {
    //         const file = fileList[0];

    //         if (file && file.type.startsWith('image/')) {
    //             if (newProfileImage) {
    //                 URL.revokeObjectURL(newProfileImage);
    //             }

    //             setProfileImageFile(file); // ✅ store file
    //             const preview = URL.createObjectURL(file);
    //             setNewProfileImage(preview);
    //         }

    //         // setOpen(false);
    //     },
    //     [newProfileImage],
    // );

    // const handleDragOver = useCallback((e: React.DragEvent) => {
    //     e.preventDefault();
    //     setIsDragOver(true);
    // }, []);

    // const handleDragLeave = useCallback((e: React.DragEvent) => {
    //     e.preventDefault();
    //     setIsDragOver(false);
    // }, []);

    // const handleDrop = useCallback(
    //     (e: React.DragEvent) => {
    //         e.preventDefault();
    //         setIsDragOver(false);

    //         const droppedFiles = e.dataTransfer.files;
    //         if (droppedFiles.length > 0) {
    //             handleFiles(droppedFiles);
    //         }
    //     },
    //     [handleFiles],
    // );

    // const handleClick = () => {
    //     fileInputRef.current?.click();
    // };

    // const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    //     const selectedFiles = e.target.files;
    //     if (selectedFiles && selectedFiles.length > 0) {
    //         handleFiles(selectedFiles);
    //     }
    // };

    // const clearNewImage = () => {
    //     if (newProfileImage) {
    //         URL.revokeObjectURL(newProfileImage);
    //         setNewProfileImage(null);
    //     }
    // };

    const updateProfilePicture = async () => {
        if (!selectedAvatar) return;
        setImageCaptchaError(null);

        if (!executeRecaptcha) {
            setImageCaptchaError('Security check is still loading. Please try again.');
            return;
        }

        try {
            const token = await executeRecaptcha('profile_image');
            if (!token) throw new Error('reCAPTCHA token empty');

            profileImageMutation.mutate({ avatar: selectedAvatar, token });
        } catch (error) {
            console.error('reCAPTCHA Error:', error);
            setImageCaptchaError('Unable to verify security check. Please disable ad-blockers and try again.');
        }
    };

    const formatMonthYear = (dateStr: any) => {
        const d = new Date(dateStr);
        const month = d.toLocaleString('en-US', { month: 'short' });
        const year = d.getFullYear();
        return `${month} ${year}`;
    };

    // const defaultCalendarMonth = watch('age') ? new Date(new Date().getFullYear() - Number(watch('age')), new Date().getMonth()) : new Date(2000, 0);

    if (!user) {
        return <JumpingBarsLoader />;
    }
    return (
        <>
            {/* <HeaderStudent /> */}
            <div className="pb-16 md:pb-28">
                <section>
                    <div className="border-t-2 border-b-2">
                        <div className="mx-auto max-w-7xl">
                            <div className="flex w-full flex-col items-center justify-between gap-4 px-4 py-5 md:flex-row md:gap-0">
                                <h1 className="flex items-center gap-3 font-wwf text-2xl font-normal md:text-4xl">
                                    <Rocket strokeWidth={1} className="hidden flex-shrink-0 md:block md:size-8" />
                                    <span className="mb-2">Start your learning today and level up your skills</span>
                                </h1>
                                <div className="flex items-center gap-10">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10">
                                            <svg
                                                width="512"
                                                height="512"
                                                x="0"
                                                y="0"
                                                viewBox="0 0 512.159 512.159"
                                                xmlSpace="preserve"
                                                className="h-full w-full object-contain"
                                            >
                                                <g>
                                                    <path
                                                        fill="#ff9e01"
                                                        d="m125.55 206.131 9.81 57.22-.41.3-51.39-27.02-51.39 27.02-.41-.3 9.81-57.22L0 165.601l.16-.49 57.45-8.34 25.69-52.06h.52l25.69 52.06 57.45 8.34.16.5z"
                                                        opacity="1"
                                                        data-original="#ff9e01"
                                                    ></path>
                                                    <path
                                                        fill="#f57e01"
                                                        d="m125.55 206.131 9.81 57.22-.41.3-51.39-27.02v-131.92h.26l25.69 52.06 57.45 8.34.16.5z"
                                                        opacity="1"
                                                        data-original="#f57e01"
                                                    ></path>
                                                    <path
                                                        fill="#ff9e01"
                                                        d="m470.427 206.131 9.81 57.22-.41.3-51.39-27.02-51.39 27.02-.41-.3 9.81-57.22-41.57-40.53.16-.49 57.45-8.34 25.69-52.06h.52l25.69 52.06 57.45 8.34.16.5z"
                                                        opacity="1"
                                                        data-original="#ff9e01"
                                                    ></path>
                                                    <path
                                                        fill="#f57e01"
                                                        d="m470.427 206.131 9.81 57.22-.41.3-51.39-27.02v-131.92h.26l25.69 52.06 57.45 8.34.16.5z"
                                                        opacity="1"
                                                        data-original="#f57e01"
                                                    ></path>
                                                    <path
                                                        fill="#01ab5d"
                                                        d="m493.72 403.324 18.439-69.831h-118.55v139.662h118.55z"
                                                        opacity="1"
                                                        data-original="#01ab5d"
                                                    ></path>
                                                    <path
                                                        fill="#8cbb41"
                                                        d="m.126 333.493 18.438 69.831L.125 473.155h118.551V333.493z"
                                                        opacity="1"
                                                        data-original="#8cbb41"
                                                        className=""
                                                    ></path>
                                                    <path
                                                        fill="#ff9e01"
                                                        d="m297.987 140.425 9.81 57.22-.41.3-51.39-27.02-51.39 27.02-.41-.3 9.81-57.22-41.57-40.53.16-.49 57.45-8.34 25.69-52.06h.52l25.69 52.06 57.45 8.34.16.5z"
                                                        opacity="1"
                                                        data-original="#ff9e01"
                                                    ></path>
                                                    <path
                                                        fill="#bbe23a"
                                                        d="M88.676 299.893h334.933v139.661H88.676z"
                                                        opacity="1"
                                                        data-original="#bbe23a"
                                                    ></path>
                                                    <path
                                                        fill="#8cbb41"
                                                        d="M256.143 299.893h167.466v139.661H256.143z"
                                                        opacity="1"
                                                        data-original="#8cbb41"
                                                        className=""
                                                    ></path>
                                                    <path
                                                        fill="#f57e01"
                                                        d="m297.987 140.425 9.81 57.22-.41.3-51.39-27.02V39.005h.26l25.69 52.06 57.45 8.34.16.5z"
                                                        opacity="1"
                                                        data-original="#f57e01"
                                                    ></path>
                                                </g>
                                            </svg>
                                        </div>
                                        <div className="flex flex-col items-start">
                                            <p className="text-2xl leading-6 font-bold text-green-600">{badges?.Data.length || 0}</p>
                                            <p className="text-foreground">{(badges?.Data.length ?? 0) < 2 ? 'Badge' : 'Badges'}</p>
                                        </div>
                                    </div>
                                    <div className="h-6 w-[1px] bg-gray-300" />
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center gap-1">
                                            <p className="font-semibold">My Score</p>
                                            <Tooltip>
                                                <TooltipTrigger>
                                                    <Info className="size-4" />
                                                </TooltipTrigger>

                                                <TooltipContent side="bottom" className="max-w-sm border bg-white p-5">
                                                    <p className="mb-3 text-lg font-semibold text-black">How to Improve Your Score</p>

                                                    <div className="relative space-y-4">
                                                        {[
                                                            {
                                                                title: 'Complete Your Profile',
                                                                desc: 'Finish your profile details to earn quick bonus points.',
                                                            },
                                                            {
                                                                title: 'Enroll and Complete Courses',
                                                                desc: 'Completing courses and earning certificates gives you the highest points.',
                                                            },
                                                            {
                                                                title: 'Stay Consistent',
                                                                desc: 'Log in regularly and maintain learning streaks to earn extra points.',
                                                            },
                                                            {
                                                                title: 'Complete Lessons and Course on Time',
                                                                desc: 'Finish modules and assessments without skipping content.',
                                                            },
                                                            {
                                                                title: 'Earn Certificates and Badges',
                                                                desc: 'Successfully completing courses and certifications increases your score.',
                                                            },
                                                            {
                                                                title: 'Give Feedback and Reviews',
                                                                desc: 'Share course feedback to earn small bonus points.',
                                                            },
                                                        ].map((item, i) => (
                                                            <div key={i} className="relative pl-5">
                                                                {/* Bullet Dot */}
                                                                <div className="absolute top-1.5 left-0 h-1.5 w-1.5 rounded-full bg-blue-500 ring-4 ring-white" />
                                                                <p className="mb-1 text-sm leading-none font-semibold text-gray-800">{item.title}</p>
                                                                <p className="text-xs leading-snug text-gray-500">{item.desc}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </TooltipContent>
                                            </Tooltip>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Progress value={40} className="h-3 w-24 md:w-40" />
                                            <span className="text-sm">
                                                <span className="font-bold">{myScore?.total_score}</span>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-[#f7f8fa]">
                            <div className="mx-auto max-w-7xl">
                                <div className="flex flex-col items-center justify-between gap-12 px-3 py-8 md:flex-row md:py-4">
                                    <div className="flex flex-col items-center gap-4 md:flex-row">
                                        {/* <div className="flex flex-col">
                                            <div className="relative h-32 w-32 rounded-lg bg-gray-200 p-2">
                                                <img src={profileImageUrl} alt="Profile picture" className="h-full w-full object-cover" />

                                                <Dialog open={open} onOpenChange={setOpen}>
                                                    <DialogTrigger>
                                                        <span className="absolute right-1 bottom-1 flex h-8 w-8 items-center justify-center rounded-full border bg-white">
                                                            <Tooltip>
                                                                <TooltipTrigger className="cursor-pointer">
                                                                    <Camera className="size-4 text-black" />
                                                                </TooltipTrigger>

                                                                <TooltipContent>
                                                                    <p>Edit your profile</p>
                                                                </TooltipContent>
                                                            </Tooltip>
                                                        </span>
                                                    </DialogTrigger>
                                                    <DialogContent>
                                                        <div className="h-full space-y-4 p-0">
                                                            {imageCaptchaError && (
                                                                <div className="mt-4 flex items-center rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                                                                    <ShieldAlert className="me-2 size-4 flex-shrink-0" />
                                                                    <span>{imageCaptchaError}</span>
                                                                </div>
                                                            )}
                                                            {newProfileImage && (
                                                                <div className="relative mx-auto h-40 w-40">
                                                                    <img
                                                                        src={newProfileImage}
                                                                        alt="Preview"
                                                                        className="h-full w-full rounded-lg border object-cover"
                                                                    />
                                                                </div>
                                                            )}

                                                            {!newProfileImage && (
                                                                <Card
                                                                    className={cn(
                                                                        'h-full cursor-pointer border-2 border-dashed transition-colors',
                                                                        isDragOver
                                                                            ? 'border-primary bg-primary/5'
                                                                            : 'border-muted-foreground/25 hover:border-primary/50',
                                                                    )}
                                                                    onDragOver={handleDragOver}
                                                                    onDragLeave={handleDragLeave}
                                                                    onDrop={handleDrop}
                                                                    onClick={handleClick}
                                                                >
                                                                    <div className="p-6 text-center">
                                                                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                                                                            <Upload className="h-8 w-8 text-muted-foreground" />
                                                                        </div>

                                                                        <h4 className="mb-2 text-lg font-semibold">Upload Profile Image</h4>

                                                                        <p className="mb-4 text-muted-foreground">
                                                                            Drag & drop your image here or click to browse
                                                                        </p>

                                                                        <p className="text-xs text-muted-foreground">Supports JPG, PNG, WebP</p>
                                                                    </div>
                                                                </Card>
                                                            )}

                                                            <input
                                                                autoComplete="off"
                                                                ref={fileInputRef}
                                                                type="file"
                                                                accept="image/*"
                                                                onChange={handleFileInput}
                                                                className="hidden"
                                                            />
                                                            {newProfileImage && (
                                                                <div className="flex justify-center gap-2 pt-4">
                                                                    <Button
                                                                        variant="orgOutline"
                                                                        onClick={() => {
                                                                            clearNewImage();
                                                                            setImageCaptchaError(null);
                                                                            setOpen(false);
                                                                        }}
                                                                        size="lg"
                                                                        className="pb-[4px]"
                                                                    >
                                                                        Cancel
                                                                    </Button>

                                                                    <Button
                                                                        variant="org"
                                                                        size="lg"
                                                                        className="pb-[4px]"
                                                                        onClick={updateProfilePicture}
                                                                        disabled={profileImageMutation.isPending || !executeRecaptcha}
                                                                    >
                                                                        {profileImageMutation.isPending ? 'Updating...' : 'Update'}
                                                                    </Button>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </DialogContent>
                                                </Dialog>
                                            </div>
                                        </div> */}
                                        <div className="flex flex-col">
                                            <div className="relative h-32 w-32 rounded-lg bg-gray-200 p-2">
                                                <img src={profileImageUrl} alt="Profile picture" className="h-full w-full object-cover" />
                                                <span
                                                    className={cn(
                                                        'absolute -top-2 -right-2 flex items-center justify-center rounded-full border p-1',
                                                        isProfileCompleteStatus ? 'bg-green-100' : 'bg-red-200',
                                                    )}
                                                >
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            {isProfileCompleteStatus ? (
                                                                <CheckCircle className="size-4 text-green-600" />
                                                            ) : (
                                                                <Info className="size-4 text-red-600" />
                                                            )}
                                                        </TooltipTrigger>

                                                        <TooltipContent side="top" className="border bg-white p-3 shadow-lg">
                                                            {!isProfileCompleteStatus ? (
                                                                <div className="text-center text-sm">
                                                                    <p className="font-semibold text-black">Complete your profile</p>
                                                                    <p className="text-muted-foreground">
                                                                        Your profile is <span className="bold">{completion}%</span> complete
                                                                    </p>
                                                                </div>
                                                            ) : (
                                                                <div className="text-center text-sm">
                                                                    <p className="font-semibold text-green-500">Profile completed</p>
                                                                    <p className="text-muted-foreground">You’ve unlocked all profile benefits</p>
                                                                </div>
                                                            )}
                                                        </TooltipContent>
                                                    </Tooltip>
                                                </span>

                                                <Dialog open={open} onOpenChange={setOpen}>
                                                    <DialogTrigger asChild>
                                                        <span className="absolute right-1 bottom-1 flex h-8 w-8 items-center justify-center rounded-full border bg-white">
                                                            <Tooltip>
                                                                <TooltipTrigger className="cursor-pointer">
                                                                    <Image className="size-4 text-black" />
                                                                </TooltipTrigger>

                                                                <TooltipContent>
                                                                    <p>Edit your avatar</p>
                                                                </TooltipContent>
                                                            </Tooltip>
                                                        </span>
                                                    </DialogTrigger>
                                                    <DialogContent>
                                                        <div className="h-full space-y-4 p-0">
                                                            {imageCaptchaError && (
                                                                <div className="mt-4 flex items-center rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                                                                    <ShieldAlert className="me-2 size-4 flex-shrink-0" />
                                                                    <span>{imageCaptchaError}</span>
                                                                </div>
                                                            )}
                                                            {selectedAvatar ? (
                                                                <div className="relative mx-auto h-40 w-40 bg-gray-200 p-2 rounded-lg">
                                                                    <img
                                                                        src={selectedAvatar}
                                                                        alt="Preview"
                                                                        className="h-full w-full rounded-lg border object-cover"
                                                                    />
                                                                </div>
                                                            ) : (
                                                                <div className="relative mx-auto h-40 w-40 bg-gray-200 p-2 rounded-lg">
                                                                    <img
                                                                        src={profileImageUrl}
                                                                        alt="Preview"
                                                                        className="h-full w-full rounded-lg border object-cover"
                                                                    />
                                                                </div>
                                                            )}
                                                            <div className="grid grid-cols-3 sm:grid-cols-6 place-items-center gap-6 mt-6">
                                                                {PREDEFINED_AVATARS.map((avatar, idx) => (
                                                                    <button
                                                                        key={idx}
                                                                        type="button"
                                                                        onClick={() => setSelectedAvatar(avatar)}
                                                                        className={cn(
                                                                            'relative flex h-14 w-14 cursor-pointer items-center justify-center overflow-hidden rounded-full ring-2 ring-border transition-all md:h-16 md:w-16',
                                                                            selectedAvatar === avatar
                                                                                ? 'scale-105 ring-[var(--wwf-primary)] shadow-lg'
                                                                                : 'border-transparent hover:bg-gray-100',
                                                                        )}
                                                                    >
                                                                        <img
                                                                            src={`${VITE_APP_URL}/${avatar}`}
                                                                            alt={`Avatar option ${idx + 1}`}
                                                                            className="h-full w-full object-cover"
                                                                        />
                                                                    </button>
                                                                ))}
                                                            </div>
                                                            {/* {newProfileImage && (
                                                                <div className="relative mx-auto h-40 w-40">
                                                                    <img
                                                                        src={newProfileImage}
                                                                        alt="Preview"
                                                                        className="h-full w-full rounded-lg border object-cover"
                                                                    />
                                                                </div>
                                                            )}

                                                            {!newProfileImage && (
                                                                <Card
                                                                    className={cn(
                                                                        'h-full cursor-pointer border-2 border-dashed transition-colors',
                                                                        isDragOver
                                                                            ? 'border-primary bg-primary/5'
                                                                            : 'border-muted-foreground/25 hover:border-primary/50',
                                                                    )}
                                                                    onDragOver={handleDragOver}
                                                                    onDragLeave={handleDragLeave}
                                                                    onDrop={handleDrop}
                                                                    onClick={handleClick}
                                                                >
                                                                    <div className="p-6 text-center">
                                                                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                                                                            <Upload className="h-8 w-8 text-muted-foreground" />
                                                                        </div>

                                                                        <h4 className="mb-2 text-lg font-semibold">Upload Profile Image</h4>

                                                                        <p className="mb-4 text-muted-foreground">
                                                                            Drag & drop your image here or click to browse
                                                                        </p>

                                                                        <p className="text-xs text-muted-foreground">Supports JPG, PNG, WebP</p>
                                                                    </div>
                                                                </Card>
                                                            )}

                                                            <input
                                                                autoComplete="off"
                                                                ref={fileInputRef}
                                                                type="file"
                                                                accept="image/*"
                                                                onChange={handleFileInput}
                                                                className="hidden"
                                                            /> 
                                                            {newProfileImage && (
                                                                <div className="flex justify-center gap-2 pt-4">
                                                                    <Button
                                                                        variant="orgOutline"
                                                                        onClick={() => {
                                                                            clearNewImage();
                                                                            setImageCaptchaError(null);
                                                                            setOpen(false);
                                                                        }}
                                                                        size="lg"
                                                                        className="pb-[4px]"
                                                                    >
                                                                        Cancel
                                                                    </Button>

                                                                    <Button
                                                                        variant="org"
                                                                        size="lg"
                                                                        className="pb-[4px]"
                                                                        onClick={updateProfilePicture}
                                                                        disabled={profileImageMutation.isPending || !executeRecaptcha}
                                                                    >
                                                                        {profileImageMutation.isPending ? 'Updating...' : 'Update'}
                                                                    </Button>
                                                                </div>
                                                            )}*/}
                                                            <div className="flex justify-center gap-3 pt-4">
                                                                <Button
                                                                    variant="orgOutline"
                                                                    onClick={() => {
                                                                        setSelectedAvatar(null);
                                                                        setImageCaptchaError(null);
                                                                        setOpen(false);
                                                                    }}
                                                                    size="lg"
                                                                    className="pb-[4px]"
                                                                >
                                                                    Cancel
                                                                </Button>

                                                                <Button
                                                                    variant="org"
                                                                    size="lg"
                                                                    className="pb-[4px]"
                                                                    onClick={updateProfilePicture}
                                                                    disabled={profileImageMutation.isPending || !executeRecaptcha || !selectedAvatar}
                                                                >
                                                                    {profileImageMutation.isPending ? 'Updating...' : 'Save Avatar'}
                                                                </Button>
                                                            </div>
                                                        </div>
                                                    </DialogContent>
                                                </Dialog>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-center gap-1 text-center md:items-start md:text-start">
                                            <div className="flex items-center gap-6">
                                                <div className="flex items-center flex-wrap justify-center sm:justify-start gap-1">
                                                    <span className="text-2xl font-semibold">Hi!</span>
                                                    <h2 className="mx-2 text-2xl font-semibold">{user?.first_name || user?.email?.split('@')[0]}</h2>
                                                    <img src="/images/hy.gif" alt="" className="hidden h-8 w-8 object-contain md:block" />
                                                </div>
                                            </div>
                                            <p className="text-sm">
                                                <span className="font-semibold">My Id:</span> WWF-INOPA#{user?.wwf_id}{' '}
                                                <span className="font-semibold capitalize">{role}</span>
                                            </p>
                                            <div className="flex items-center flex-col md:flex-row gap-2">
                                                <p className="text-sm">{user?.email}</p>
                                                <div className="hidden md:block h-3 w-px bg-gray-400" />
                                                <p className="text-sm">Phone: {user?.mobile}</p>
                                            </div>
                                            <p className="text-xs text-muted-foreground">
                                                Joined One Planet Academy in{' '}
                                                <span className="font-semibold">{formatMonthYear(user?.created_at)}</span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex w-full flex-col items-center gap-4 md:w-auto md:flex-row">
                                        <div className="flex h-full w-full flex-col gap-1 rounded-lg bg-white p-4 shadow-md md:w-40 md:gap-3">
                                            <div className="flex items-center justify-between">
                                                <p className="lg:4xl text-2xl font-bold text-accent-foreground md:text-3xl">{totalEnroll}</p>
                                                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[var(--wwf-primary)]/10 p-1 md:h-12 md:w-12">
                                                    <File className="size-size-6 md:8 text-[var(--wwf-primary)]" />
                                                </div>
                                            </div>
                                            <p className="text-sm font-medium">Course Enrolled</p>
                                        </div>
                                        <div className="flex h-full w-full flex-col gap-1 rounded-lg bg-white p-4 shadow-md md:w-40 md:gap-3">
                                            <div className="flex items-center justify-between">
                                                <p className="lg:4xl text-2xl font-bold text-accent-foreground md:text-3xl">{completedCourses}</p>
                                                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[var(--wwf-secondry)]/10 p-1 md:h-12 md:w-12">
                                                    <FileCheck className="size-6 text-[var(--wwf-secondry)] md:size-8" />
                                                </div>
                                            </div>
                                            <p className="text-sm font-medium text-accent-foreground">Course Completed</p>
                                        </div>
                                        <div className="flex h-full w-full flex-col gap-1 rounded-lg bg-white p-4 shadow-md md:w-40 md:gap-3">
                                            <div className="flex items-center justify-between">
                                                <p className="lg:4xl text-2xl font-bold text-accent-foreground md:text-3xl">
                                                    {certificate?.Data.length || 0}
                                                </p>
                                                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-black/10 p-1 md:h-12 md:w-12">
                                                    {/* <FileText classNamsize-6 md:e="text-black size-8" /> */}
                                                    <svg
                                                        width="512"
                                                        height="512"
                                                        x="0"
                                                        y="0"
                                                        viewBox="0 0 512.022 512.022"
                                                        xmlSpace="preserve"
                                                        className="size-6 text-black md:size-8"
                                                    >
                                                        <g>
                                                            <path
                                                                d="M396.011 213.044V34.745C396.011 15.586 380.424 0 361.265 0H78.756C59.597 0 44.011 15.586 44.011 34.745v370.51c0 19.159 15.586 34.745 34.745 34.745h213.255v56c0 12.236 13.25 19.998 23.938 13.892l48.062-27.464c53.084 30.334 50.309 29.572 56 29.572 8.836 0 16-7.174 16-16V386.974c56.948-54.71 34.391-149.816-40-173.93zM78.756 408a2.748 2.748 0 0 1-2.745-2.745V34.745A2.748 2.748 0 0 1 78.756 32h282.51a2.748 2.748 0 0 1 2.745 2.745V208c-57.346 0-104 46.654-104 104 0 29.428 12.288 56.037 32 74.974V408zm325.255 60.429-32.062-18.321a16 16 0 0 0-15.877 0l-32.062 18.321v-60.434c25.513 10.671 54.453 10.685 80 0v60.434zm-40-84.429c-39.701 0-72-32.299-72-72s32.299-72 72-72 72 32.299 72 72-32.299 72-72 72z"
                                                                fill="#000000"
                                                                opacity="1"
                                                                data-original="#000000"
                                                                className=""
                                                            ></path>
                                                            <path
                                                                d="M355.996 353.002c-6.25 0-7.046-1.479-32.86-18.689-7.353-4.902-9.34-14.836-4.438-22.188 4.902-7.353 14.836-9.339 22.188-4.438l10.688 7.125 23.125-34.687c4.901-7.353 14.837-9.339 22.188-4.438 7.353 4.902 9.34 14.836 4.438 22.188l-32 48c-3.085 4.625-8.159 7.127-13.329 7.127zM276.011 112h-136c-8.836 0-16-7.164-16-16s7.164-16 16-16h136c8.837 0 16 7.164 16 16s-7.164 16-16 16zM276.011 176h-136c-8.836 0-16-7.164-16-16s7.164-16 16-16h136c8.837 0 16 7.164 16 16s-7.164 16-16 16zM220.011 240h-80c-8.836 0-16-7.164-16-16s7.164-16 16-16h80c8.836 0 16 7.164 16 16s-7.164 16-16 16z"
                                                                fill="#000000"
                                                                opacity="1"
                                                                data-original="#000000"
                                                                className=""
                                                            ></path>
                                                        </g>
                                                    </svg>
                                                </div>
                                            </div>
                                            <p className="text-sm font-medium text-accent-foreground">Certificates Earned</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <div className="mx-auto max-w-7xl space-y-8 px-4 pt-10 md:pt-16">
                    {/* Header */}
                    <div className="mb-8 flex items-center justify-between">
                        <div className="">
                            <h1 className="mb-3 font-wwf text-3xl md:text-4xl">Edit Profile</h1>
                            <p className="mt-2 text-muted-foreground">Update your personal information and settings</p>
                        </div>
                        <Button variant="grn" size="lg2" asChild className="hidden md:inline-flex">
                            <Link href={`${role}-dashboard`}>
                                <ArrowLeft className="mt-1 inline" />
                                Back to My Account
                            </Link>
                        </Button>
                    </div>
                    <div className="flex flex-col gap-10 md:flex-row">
                        {/* Personal Information Section */}
                        <Card className="w-full px-3 md:lg:w-2/3">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <User className="h-5 w-5" />
                                    Personal Information
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="px-2 md:px-6 flex flex-col items-start h-full">
                                {/* {percentageLoading ? (
                                    <div className="py-10 text-center text-muted-foreground">Checking profile status...</div>
                                ) : showWelcomeForm ? (
                                    <CompleteProfileForm onCompleted={handleProfileCompleted} />
                                ) : ( */}
                                <form className="w-full space-y-6 flex-1 h-full" onSubmit={handleSubmit(onSubmit, onError)}>
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div className="space-y-2 col-span-2">
                                            <Controller
                                                control={control}
                                                name="name"
                                                render={({ field }) => (
                                                    <Input
                                                        autoComplete="off"
                                                        id="name"
                                                        label="Your Username"
                                                        placeholder=""
                                                        type="text"
                                                        {...field}
                                                        containerClassName="mb-0"
                                                    />
                                                )}
                                            />
                                        </div>
                                        {/* Unhide in Future ✅ */}

                                        {/* <div className="relative space-y-2">
                                            <label
                                                htmlFor="type"
                                                className="absolute left-3 translate-y-[-50%] bg-white px-2 font-light text-[var(--wwf-secondry)]"
                                            >
                                                Your Age
                                            </label>
                                            <Popover open={agePopoverOpen} onOpenChange={setAgePopoverOpen}>
                                                <PopoverTrigger asChild>
                                                    <Button
                                                        variant="outline"
                                                        className="!h-16 w-full justify-start border-gray-400 text-left font-normal"
                                                    >
                                                        {watch('age') ? `${watch('age')} years` : 'Select Date of Birth'}
                                                    </Button>
                                                </PopoverTrigger>

                                                <PopoverContent className="w-auto p-0" align="start">
                                                    <Calendar
                                                        mode="single"
                                                        selected={dob}
                                                        defaultMonth={dob ?? defaultCalendarMonth}
                                                        onSelect={(date) => {
                                                            if (!date) return;

                                                            setDob(date);
                                                            setValue('age', calculateAge(date), { shouldValidate: true, shouldDirty: true });
                                                            setAgePopoverOpen(false);
                                                        }}
                                                        captionLayout="dropdown"
                                                        fromYear={1950}
                                                        toYear={new Date().getFullYear()}
                                                        disabled={(date) => date > new Date()}
                                                    />
                                                </PopoverContent>
                                            </Popover>
                                        </div> */}
                                        {/* <div className="relative space-y-2">
                                                <label
                                                    htmlFor="state"
                                                    className="absolute left-3 translate-y-[-50%] bg-white px-2 font-light text-[var(--wwf-secondry)]"
                                                >
                                                    State
                                                </label>
                                                <Controller
                                                    control={control}
                                                    name="state"
                                                    render={({ field }) => (
                                                        <Select value={field.value} onValueChange={field.onChange}>
                                                            <SelectTrigger
                                                                id="state"
                                                                className="!h-16 w-full rounded-md border-gray-400 focus:border-[var(--wwf-primary)] focus:shadow-md"
                                                            >
                                                                <SelectValue placeholder="Select State" />
                                                            </SelectTrigger>
                                                            <SelectContent>
                                                                {indianStates.map((state) => (
                                                                    <SelectItem key={state} value={state}>
                                                                        {state}
                                                                    </SelectItem>
                                                                ))}
                                                            </SelectContent>
                                                        </Select>
                                                    )}
                                                />
                                            </div> */}
                                        {/* <div className="relative space-y-2">
                                                <label
                                                    htmlFor="gender"
                                                    className="absolute left-3 translate-y-[-50%] bg-white px-2 font-light text-[var(--wwf-secondry)]"
                                                >
                                                    Gender
                                                </label>

                                                <Controller
                                                    control={control}
                                                    name="gender"
                                                    render={({ field }) => (
                                                        <Select value={field.value} onValueChange={field.onChange}>
                                                            <SelectTrigger className="!h-16 w-full rounded-md border-gray-400 focus:border-[var(--wwf-primary)] focus:shadow-md">
                                                                <SelectValue placeholder="Select Gender" />
                                                            </SelectTrigger>
                                                            <SelectContent>
                                                                <SelectItem value="male">Male</SelectItem>
                                                                <SelectItem value="female">Female</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                    )}
                                                />
                                            </div> */}
                                        {/* {rules.showGrade && (
                                                <div className="relative space-y-2">
                                                    <label
                                                        htmlFor="grade"
                                                        className="absolute left-3 translate-y-[-50%] bg-white px-2 font-light text-[var(--wwf-secondry)]"
                                                    >
                                                        Grade
                                                    </label>
                                                    <Controller
                                                        control={control}
                                                        name="grade"
                                                        render={({ field }) => (
                                                            <Select value={field.value} onValueChange={field.onChange}>
                                                                <SelectTrigger className="!h-16 w-full rounded-md border-gray-400 focus:border-[var(--wwf-primary)]">
                                                                    <SelectValue placeholder="Select Grade" />
                                                                </SelectTrigger>
                                                                <SelectContent>
                                                                    <SelectItem value="1-5">Grade 1–5</SelectItem>
                                                                    <SelectItem value="6-8">Grade 6–8</SelectItem>
                                                                    <SelectItem value="9-12">Grade 9–12</SelectItem>
                                                                </SelectContent>
                                                            </Select>
                                                        )}
                                                    />
                                                </div>
                                            )} */}

                                        {/* Unhide in Future ✅ */}

                                        {/* {rules.showSchool && (
                                                <div className="space-y-2 lg:col-span-2">
                                                    <Controller
                                                        control={control}
                                                        name="school_name"
                                                        render={({ field }) => (
                                                            <Input
                                                                autoComplete="off"
                                                                id="schoolName"
                                                                label="School Name"
                                                                {...field}
                                                                containerClassName="mb-0"
                                                            />
                                                        )}
                                                    />
                                                </div>
                                            )} */}

                                        {rules.showOccupation && (
                                            <div className="space-y-2 lg:col-span-2">
                                                <Controller
                                                    control={control}
                                                    name="occupation"
                                                    render={({ field }) => (
                                                        <Input
                                                            autoComplete="off"
                                                            id="occupation"
                                                            label="Occupation"
                                                            {...field}
                                                            containerClassName="mb-0"
                                                        />
                                                    )}
                                                />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex flex-col gap-4">
                                        <div className="relative flex-1 space-y-2">
                                            <label
                                                htmlFor="unique_code"
                                                className="absolute left-3 translate-y-[-50%] bg-white px-2 font-light text-[var(--wwf-secondry)]"
                                            >
                                                Do you have unique code?
                                            </label>

                                            <Controller
                                                control={control}
                                                name="unique_code"
                                                render={({ field }) => (
                                                    <Select value={field.value} onValueChange={field.onChange}>
                                                        <SelectTrigger className="!h-12 md:!h-16 w-full rounded-md border-gray-400 focus:border-[var(--wwf-primary)]">
                                                            <SelectValue placeholder="Select Option" />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="yes">Yes</SelectItem>
                                                            <SelectItem value="no">No</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                )}
                                            />
                                        </div>
                                        {watch('unique_code') === 'yes' && (
                                            <div className="flex-1 space-y-2">
                                                <Controller
                                                    control={control}
                                                    name="code"
                                                    render={({ field }) => (
                                                        <Input autoComplete="off" id="uniqueCodeText" label="Enter Unique Code" {...field} />
                                                    )}
                                                />
                                            </div>
                                        )}
                                    </div>
                                    {/* <div className="space-y-2">
                                        <Label htmlFor="biography" className="text-[14px]">
                                            Biography
                                        </Label>
                                        <Controller
                                            control={control}
                                            name="bio"
                                            render={({ field }) => (
                                                <Textarea
                                                    id="biography"
                                                    {...field}
                                                    rows={6}
                                                    className="min-h-40 resize-none border-gray-400 shadow-none focus:border-[var(--wwf-primary)] focus:shadow-md focus-visible:border-[var(--wwf-primary)] focus-visible:ring-0 md:text-lg"
                                                />
                                            )}
                                        />
                                    </div> */}
                                    {errors.root?.captcha && (
                                        <div className="mt-4 flex items-center rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                                            <ShieldAlert className="me-2 size-4 flex-shrink-0" />
                                            <span>{errors.root.captcha.message}</span>
                                        </div>
                                    )}
                                    <Button
                                        variant="orgOutline"
                                        size="lg2"
                                        type="submit"
                                        disabled={profileMutation.isPending || !executeRecaptcha}
                                    >
                                        {profileMutation.isPending ? 'Updating...' : 'Update Profile'}
                                    </Button>
                                </form>
                                {/* )} */}

                                <div className="hidden text-card-foreground w-full mb-4 md:flex flex-col gap-6 rounded-xl border py-6 shadow-sm border-gray-400 bg-gray-100 mt-8">
                                    <div className="px-4 md:px-6 space-y-3">
                                        <div className="flex gap-4">
                                            <span className="flex justify-center items-center size-12 rounded-md bg-white ring ring-gray-300 shrink-0">
                                                <CalendarIcon className="mt-1 size-5 flex-shrink-0" />
                                            </span>
                                            <p className="text-lg mt-2">
                                                <span className="font-semibold">Registration Date:</span>{' '}
                                                <span>{format(user?.created_at, 'dd MMMM yyyy, hh:mm a')}</span>
                                            </p>
                                        </div>
                                        <div className="flex gap-4 pt-2">
                                            <span className="flex justify-center items-center size-12 rounded-md bg-white ring ring-gray-300 shrink-0">
                                                <Clock className="mt-1 size-5 flex-shrink-0" />
                                            </span>
                                            <p className="text-foreground text-lg mt-2">
                                                <span>You last logged in on:</span>{' '}
                                                <span className="font-semibold text-card-foreground">
                                                    {format(new Date(user?.last_login), "dd MMM yyyy 'at' hh:mm a")}
                                                </span>
                                            </p>
                                        </div>
                                    </div>
                                </div>

                            </CardContent>
                        </Card>

                        <div className="flex w-full flex-col gap-8 md:lg:w-1/3">
                            {/* <ChangePhoneCard />
                            <ChangeEmailCard /> */}
                            <div className="space-y-6">
                                {/* Switch Buttons */}
                                {/* <div className="flex gap-2">
                                    <button
                                        onClick={() => setActiveCard("phone")}
                                        className={`px-4 py-2 rounded-lg font-medium transition
                                                ${activeCard === "phone"
                                                ? "bg-black text-white"
                                                : "bg-gray-100 text-gray-600"}`}
                                    >
                                        Change Phone
                                    </button>

                                    <button
                                        onClick={() => setActiveCard("email")}
                                        className={`px-4 py-2 rounded-lg font-medium transition
                                                ${activeCard === "email"
                                                ? "bg-black text-white"
                                                : "bg-gray-100 text-gray-600"}`}
                                    >
                                        Change Email
                                    </button>
                                </div> */}
                                <div className="relative flex w-full rounded-xl bg-gray-100 p-1">
                                    {[
                                        { name: 'phone', icon: <Phone size={16} /> },
                                        { name: 'email', icon: <Mail size={16} /> },
                                    ].map((tab) => (
                                        <button
                                            key={tab.name}
                                            onClick={() => setActiveCard(tab.name)}
                                            className={`relative z-10 flex-1 cursor-pointer px-2 py-3 text-sm font-medium transition-colors duration-300 md:px-6 ${activeCard === tab.name ? 'text-white' : 'text-gray-600'
                                                }`}
                                        >
                                            <span className="flex items-center justify-center gap-2 text-sm capitalize md:text-sm">
                                                {tab.icon} Change {tab.name}
                                            </span>

                                            {activeCard === tab.name && (
                                                <motion.div
                                                    layoutId="active-pill"
                                                    className="absolute inset-0 rounded-lg bg-[var(--wwf-text-dark)] shadow-lg"
                                                    transition={{ type: 'spring', duration: 0.5 }}
                                                    style={{ zIndex: -1 }}
                                                />
                                            )}
                                        </button>
                                    ))}
                                </div>

                                {/* Card */}
                                {activeCard === 'phone' && <ChangePhoneCard />}
                                {activeCard === 'email' && <ChangeEmailCard />}
                            </div>
                            {/* Password Update Section */}
                            <Card className="border-gray-400 bg-gray-100">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Lock className="h-5 w-5" />
                                        Change Password
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="px-4 md:px-6">
                                    <form className="w-full space-y-6" onSubmit={handlePasswordSubmit(onPasswordSubmit)}>
                                        <Controller
                                            control={passwordControl}
                                            name="old_password"
                                            render={({ field, fieldState }) => (
                                                <div className="space-y-1">
                                                    <label htmlFor="currentPassword" className="block text-sm font-medium">
                                                        Current Password
                                                    </label>
                                                    <div className="relative">
                                                        <input
                                                            autoComplete="off"
                                                            id="currentPassword"
                                                            type={showOldPassword ? 'text' : 'password'}
                                                            {...field}
                                                            className={`h-16 w-full rounded-md border px-4 pr-10 focus:outline-none ${fieldState.error
                                                                ? 'border-red-500 focus:border-red-500'
                                                                : 'border-gray-400 focus:border-[var(--wwf-primary)]'
                                                                } `}
                                                            placeholder="Enter current password"
                                                            required
                                                        />

                                                        <button
                                                            type="button"
                                                            onClick={() => setShowOldPassword(!showOldPassword)}
                                                            className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                                                        >
                                                            {showOldPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                                                        </button>
                                                    </div>

                                                    {fieldState.error && <p className="text-xs text-red-500">{fieldState.error.message}</p>}
                                                </div>
                                            )}
                                        />
                                        <Controller
                                            control={passwordControl}
                                            name="password"
                                            render={({ field, fieldState }) => (
                                                <div className="space-y-1">
                                                    <label htmlFor="newPassword" className="block text-sm font-medium">
                                                        New Password
                                                    </label>
                                                    <div className="relative">
                                                        <input
                                                            autoComplete="off"
                                                            id="newPassword"
                                                            type={showPassword ? 'text' : 'password'}
                                                            {...field}
                                                            className={`h-16 w-full rounded-md border px-4 focus:outline-none ${fieldState.error
                                                                ? 'border-red-500 focus:border-red-500'
                                                                : 'border-gray-400 focus:border-[var(--wwf-primary)]'
                                                                } `}
                                                            placeholder="Enter new password"
                                                            required
                                                        />

                                                        <button
                                                            type="button"
                                                            onClick={() => setShowPassword(!showPassword)}
                                                            className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                                                        >
                                                            {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                                                        </button>
                                                    </div>

                                                    {fieldState.error && <p className="text-xs text-red-500">{fieldState.error.message}</p>}
                                                </div>
                                            )}
                                        />
                                        <Controller
                                            control={passwordControl}
                                            name="password_confirmation"
                                            render={({ field, fieldState }) => (
                                                <div className="space-y-1">
                                                    <label htmlFor="confirmPassword" className="block text-sm font-medium">
                                                        Confirm Password
                                                    </label>
                                                    <div className="relative">
                                                        <input
                                                            autoComplete="off"
                                                            id="confirmPassword"
                                                            type={showConfirmPassword ? 'text' : 'password'}
                                                            {...field}
                                                            className={`h-16 w-full rounded-md border px-4 focus:outline-none ${fieldState.error
                                                                ? 'border-red-500 focus:border-red-500'
                                                                : 'border-gray-400 focus:border-[var(--wwf-primary)]'
                                                                } `}
                                                            placeholder="Re-enter new password"
                                                            required
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                            className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                                                        >
                                                            {showConfirmPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                                                        </button>
                                                    </div>

                                                    {fieldState.error && <p className="text-xs text-red-500">{fieldState.error.message}</p>}
                                                </div>
                                            )}
                                        />

                                        {passwordErrors.root?.captcha && (
                                            <div className="mt-4 flex items-center rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                                                <ShieldAlert className="me-2 size-4 flex-shrink-0" />
                                                <span>{passwordErrors.root.captcha.message}</span>
                                            </div>
                                        )}

                                        <Button
                                            variant="orgOutline"
                                            size="lg2"
                                            type="submit"
                                            disabled={changePasswordMutation.isPending || !executeRecaptcha}
                                        >
                                            {changePasswordMutation.isPending ? 'Updating...' : 'Update Password'}
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>
                            {/* Registration Date */}
                            <Card className="md:hidden border-gray-400 bg-gray-100">
                                <CardContent className="px-4 md:px-6">
                                    <div className="flex gap-2">
                                        <CalendarIcon className="mt-1 size-5 flex-shrink-0" />
                                        <p className="flex flex-col">
                                            <span className="font-semibold">Registration Date:</span>{' '}
                                            <span>{format(user?.created_at, 'dd MMMM yyyy, hh:mm a')}</span>
                                        </p>
                                    </div>
                                    <div className="flex gap-2 pt-2">
                                        <Clock className="mt-1 size-5 flex-shrink-0" />
                                        <p className="flex flex-col text-foreground">
                                            <span>You last logged in on:</span>{' '}
                                            <span className="font-semibold text-card-foreground">
                                                {format(new Date(user?.last_login), "dd MMM yyyy 'at' hh:mm a")}
                                            </span>
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

EditProfilePage.layout = (page: React.ReactNode) => <AppLayout children={page} />;
