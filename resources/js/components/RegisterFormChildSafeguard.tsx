import { encryptPayload } from '@/lib/encryption';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleCheck, Eye, EyeOff, Loader2, ShieldAlert, XCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

// UI Components
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import Input from './form/input/Input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';

// API Hooks
import { useCheckEmail, useCheckMobile, useSignupChildSafeguard, useSmsOtp, useVerifyOtp, useWhatsappOtp } from '@/hooks/useAuth';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { toast } from 'sonner';
import { CountryCodes } from '@/lib/country';

// --- Zod Schema ---

const registerSchema = z
    .object({
        regType: z.string().min(1, 'Please select a registration type').max(100, 'Registration value cannot exceed 100 characters'),
        // fullName: z
        //     .string()
        //     .regex(/^[A-Za-z\s.]+$/, 'Only letters are allowed')
        //     .min(2, 'Name is required'),
        email: z.string().email('Please enter a correct email address.').max(255, 'Email is too long'),
        countryCode: z.string().min(1, 'Country code is required'),
        // phone: z.string().regex(/^\d{10}$/, 'Phone number must be exactly 10 digits'),
        phone: z.string().min(1, 'Phone number is required'),
        method: z.enum(['phone', 'whatsapp']),
        otp: z.string().regex(/^\d{6}$/, 'OTP must be exactly 6 digits'),
        password: z
            .string()
            .min(8, 'Password must be at least 8 characters')
            .max(72, 'Password is too long')
            .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
            .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
            .regex(/[0-9]/, 'Password must contain at least one number')
            .regex(/[@$!%*#?&]/, 'Password must contain at least one special character (@$!%*#?&)'),
        confirmPassword: z.string(),
    })
    .superRefine((data, ctx) => {
        // 2. Conditional Phone Validation
        if (data.countryCode === 'IN') {
            // Strictly 10 digits for India
            if (!/^\d{10}$/.test(data.phone)) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: 'Indian phone numbers must be exactly 10 digits',
                    path: ['phone'],
                });
            }
        } else {
            if (!/^\d{5,15}$/.test(data.phone)) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: 'Enter a valid phone number (5-15 digits)',
                    path: ['phone'],
                });
            }
        }

        if (data.password !== data.confirmPassword) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: 'Passwords do not match',
                path: ['confirmPassword'],
            });
        }
    });


type FormData = z.infer<typeof registerSchema>;
type Step = 'account' | 'verify' | 'profile' | 'complete';

export default function RegisterFormChildSafeguard() {
    const [step, setStep] = useState<Step>('account');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showOtpMethod, setShowOtpMethod] = useState(false);

    const [resendCountdown, setResendCountdown] = useState(0);
    const [isResendDisabled, setIsResendDisabled] = useState(false);

    const [email, setEmail] = useState('');
    const [emailMessage, setEmailMessage] = useState('');
    const [emailStatus, setEmailStatus] = useState<null | 'valid' | 'taken' | 'invalid'>(null);
    const [isCheckingEmail, setIsCheckingEmail] = useState(false);

    const [phone, setPhone] = useState('');
    const [phoneMessage, setPhoneMessage] = useState('');
    const [isCheckingPhone, setIsCheckingPhone] = useState(false);
    const [phoneStatus, setPhoneStatus] = useState<'valid' | 'invalid' | 'taken' | null>(null);

    const { executeRecaptcha } = useGoogleReCaptcha();

    useEffect(() => {
        if (resendCountdown === 0) {
            setIsResendDisabled(false);
            return;
        }
        const timer = setInterval(() => setResendCountdown((prev) => prev - 1), 1000);
        return () => clearInterval(timer);
    }, [resendCountdown]);

    // API Mutations
    const { mutate: sendSms, isPending: isSmsLoading } = useSmsOtp();
    const { mutate: sendWhatsapp, isPending: isWhatsappLoading } = useWhatsappOtp();
    const { mutate: verifyOtp, isPending: isVerifyLoading } = useVerifyOtp();
    const { mutate: signup, isPending: isSignupLoading } = useSignupChildSafeguard();

    const { mutateAsync: checkEmailAsync } = useCheckEmail();
    const { mutateAsync: checkMobileAsync } = useCheckMobile();

    const form = useForm<FormData>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            regType: 'student',
            countryCode: 'IN',
            method: 'phone',
            // fullName: '',
            email: '',
            phone: '',
            otp: '',
            password: '',
            confirmPassword: '',
        },
        mode: 'onChange',
    });

    const {
        register,
        control,
        watch,
        trigger,
        setValue,
        getValues,
        setError,
        clearErrors,
        formState: { errors },
    } = form;

    // Watch phone for UI logic
    const phoneValue = watch('phone');
    const countryCode = watch('countryCode');
    const method = watch('method');

    const validateEmailFormat = (email: string) => {
        try {
            // This only validates Email field from your Zod schema
            registerSchema.pick({ email: true }).parse({ email });
            return true;
        } catch {
            return false;
        }
    };

    const validatePhoneFormat = (phone: string, currentCountryCode: string) => {
        if (currentCountryCode === 'IN') {
            return /^\d{10}$/.test(phone);
        }
        return /^\d{5,15}$/.test(phone);
    };

    const DEBOUNCE_DELAY = 2000; // ms

    const checkUniqueEmail = async () => {
        setEmailMessage('');
        setEmailStatus(null);

        if (!email) return;

        // Validate format first
        if (!validateEmailFormat(email)) {
            setEmailStatus('invalid');
            setEmailMessage('Please enter a valid email address.');
            return;
        }

        setIsCheckingEmail(true);

        try {
            const res = await checkEmailAsync(email);

            if (res.success) {
                setEmailStatus('valid');
                setEmailMessage('');
                toast.success('Great! Email is available.', { duration: 5000 });
            } else {
                setEmailStatus('taken');
                setEmailMessage(res.error);
                toast.error(res.error, { duration: 5000 });
            }
        } catch (err) {
            setEmailStatus('invalid');
            setEmailMessage('Unable to check email right now.');
        } finally {
            setIsCheckingEmail(false);
        }
    };

    const checkUniquePhone = async () => {
        setPhoneMessage('');
        setPhoneStatus(null);

        // 1️⃣ Empty — do nothing
        if (!phone) return;

        // 2️⃣ Invalid format — block API call
        if (!validatePhoneFormat(phone, countryCode)) {
            setPhoneStatus('invalid');
            // Dynamically set the hint message
            setPhoneMessage(countryCode === 'IN' 
                ? 'Please enter a valid 10-digit phone number.' 
                : 'Please enter a valid phone number.'
            );
            return;
        }

        // 3️⃣ Valid → now call API
        setIsCheckingPhone(true);

        try {
            const res = await checkMobileAsync(phone); // <-- Your API function

            if (res.success) {
                setPhoneStatus('valid');
                setPhoneMessage('');
                toast.success('Great! Phone is available.', { duration: 10000 });
            } else {
                setPhoneStatus('taken');
                setPhoneMessage(res.error);
                toast.error(res.error, { duration: 10000 });
            }
        } catch (err) {
            setPhoneStatus('invalid');
            setPhoneMessage('Unable to check Phone right now.');
        } finally {
            setIsCheckingPhone(false);
        }
    };

    useEffect(() => {
        // If the country is not India and the method is currently 'phone' (Text SMS)
        // Force the method to 'whatsapp'
        if (countryCode !== 'IN' && method === 'phone') {
            setValue('method', 'whatsapp', { shouldValidate: true });
        }
    }, [countryCode, method, setValue]);

    useEffect(() => {
        const handler = setTimeout(() => {
            checkUniqueEmail();
        }, DEBOUNCE_DELAY);

        return () => clearTimeout(handler); // cleanup on each keystroke
    }, [email]);

    useEffect(() => {
        const handler = setTimeout(() => {
            checkUniquePhone();
        }, DEBOUNCE_DELAY);

        return () => clearTimeout(handler);
    }, [phone]);

    useEffect(() => {
        if (emailStatus === 'valid' && phoneStatus === 'valid') {
            setShowOtpMethod(true);
        } else {
            setShowOtpMethod(false);
        }
    }, [emailStatus, phoneStatus]);

    const handleSendOtp = async () => {
        clearErrors('root'); // Clear previous inline errors

        const isValid = await trigger(['regType', 'email', 'countryCode', 'phone', 'method']);
        if (!isValid) return;

        if (!executeRecaptcha) {
            setError('root.captcha', {
                type: 'manual',
                message: 'Security check is still loading. Please wait a moment and try again.',
            });
            return;
        }

        const data = getValues();
        const actualDialCode = CountryCodes.find((c) => c.code === data.countryCode)?.dial_code || '91';

        try {
            const emailRes = await checkEmailAsync(data.email);
            if (emailRes.error) {
                toast.error(emailRes.error[0]);
                return;
            }

            const mobileRes = await checkMobileAsync(data.phone);
            if (mobileRes.error) {
                toast.error(mobileRes.error[0]);
                return;
            }

            const token = await executeRecaptcha('otp');
            if (!token) throw new Error('reCAPTCHA token missing');

            const payload = {
                email: data.email,
                mobile: Number(data.phone),
                country_code: actualDialCode,
                'g-recaptcha-response': token,
            };

            const commonSuccessHandler = (res: any) => {
                if (res.error) {
                    let isCaptcha = false;
                    if (Array.isArray(res.error)) {
                        isCaptcha = res.error.some((msg: string) => msg.toLowerCase().includes('captcha') || msg.toLowerCase().includes('recaptcha'));
                    } else if (typeof res.error === 'string') {
                        isCaptcha = res.error.toLowerCase().includes('captcha') || res.error.toLowerCase().includes('recaptcha');
                    }

                    if (isCaptcha) {
                        setError('root.captcha', { type: 'server', message: 'Security Validation Failed. Please try again.' });
                    } else {
                        toast.error(Array.isArray(res.error) ? res.error[0] : res.error);
                    }
                    return;
                }
                setStep('verify');
                setResendCountdown(60);
                setIsResendDisabled(true);
            };

            const commonErrorHandler = (err: any) => {
                const errorMsg = err?.response?.data?.error?.[0] || err?.response?.data?.message || err?.message || 'Something went wrong';
                if (errorMsg.toLowerCase().includes('captcha') || errorMsg.toLowerCase().includes('recaptcha')) {
                    setError('root.captcha', { type: 'server', message: 'Security Validation Failed. Please try again.' });
                } else {
                    toast.error(errorMsg);
                }
            };

            if (data.method === 'phone') {
                sendSms(payload as any, { onSuccess: commonSuccessHandler, onError: commonErrorHandler });
            } else {
                sendWhatsapp(payload as any, { onSuccess: commonSuccessHandler, onError: commonErrorHandler });
            }
        } catch (err: any) {
            console.error(err);
            setError('root.captcha', {
                type: 'manual',
                message: 'Unable to verify security check. Please disable strict ad-blockers.',
            });
        }
    };

    const handleResendOtp = async () => {
        clearErrors('root');

        if (!executeRecaptcha) {
            setError('root.captcha', {
                type: 'manual',
                message: 'Security check is still loading. Please wait a moment and try again.',
            });
            return;
        }

        try {
            const token = await executeRecaptcha('otp');
            if (!token) throw new Error('reCAPTCHA token missing');

            const data = getValues();
            const actualDialCode = CountryCodes.find((c) => c.code === data.countryCode)?.dial_code || '91';

            const payload = {
                email: data.email,
                mobile: Number(data.phone),
                country_code: actualDialCode,
                'g-recaptcha-response': token,
            };

            const onSuccess = (res: any) => {
                setResendCountdown(60);
                setIsResendDisabled(true);
            };

            const onError = (err: any) => {
                const errorMsg = err?.response?.data?.error?.[0] || err?.response?.data?.message || err?.message || 'Something went wrong';
                if (errorMsg.toLowerCase().includes('captcha') || errorMsg.toLowerCase().includes('recaptcha')) {
                    setError('root.captcha', { type: 'server', message: 'Security Validation Failed. Please try again.' });
                } else {
                    toast.error(errorMsg);
                }
            };

            if (data.method === 'phone') {
                sendSms(payload as any, { onSuccess, onError });
            } else {
                sendWhatsapp(payload as any, { onSuccess, onError });
            }
        } catch (error) {
            console.error(error);
            setError('root.captcha', {
                type: 'manual',
                message: 'Unable to verify security check. Please disable strict ad-blockers.',
            });
        }
    };

    const handleVerifySubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        clearErrors('root');

        const isValid = await trigger('otp');
        if (!isValid) return;

        if (!executeRecaptcha) {
            setError('root.captcha', {
                type: 'manual',
                message: 'Security check is still loading. Please wait a moment and try again.',
            });
            return;
        }

        try {
            const token = await executeRecaptcha('otp');
            if (!token) throw new Error('reCAPTCHA token missing');

            const data = getValues();

            verifyOtp(
                {
                    email: data.email,
                    mobile: Number(data.phone),
                    otp: Number(data.otp),
                    'g-recaptcha-response': token,
                } as any,
                {
                    onSuccess: (res: any) => {
                        if (res?.success) {
                            toast.success(res.message);
                            setStep('profile');
                        } else {
                            const errorMsg = res?.message || 'Invalid or expired OTP';
                            if (errorMsg.toLowerCase().includes('captcha') || errorMsg.toLowerCase().includes('recaptcha')) {
                                setError('root.captcha', { type: 'server', message: 'Security Validation Failed. Please try again.' });
                            } else {
                                setError('otp', { message: errorMsg });
                                toast.error(errorMsg, { duration: 10000 });
                            }
                        }
                    },
                    onError: (err: any) => {
                        const errorMsg = err?.response?.data?.message || 'Something went wrong. Try again.';
                        if (errorMsg.toLowerCase().includes('captcha') || errorMsg.toLowerCase().includes('recaptcha')) {
                            setError('root.captcha', { type: 'server', message: 'Security Validation Failed. Please try again.' });
                        } else {
                            setError('otp', { message: errorMsg });
                            toast.error(errorMsg, { duration: 10000 });
                        }
                    },
                },
            );
        } catch (error) {
            console.error(error);
            setError('root.captcha', {
                type: 'manual',
                message: 'Unable to verify security check. Please disable strict ad-blockers.',
            });
        }
    };

    // Inside RegisterForm component
    // const handleProfileSubmit = async (e: React.FormEvent) => {
    //     e.preventDefault();
    //     const isValid = await trigger(['password', 'confirmPassword']);
    //     if (!isValid) return;

    //     const data = getValues();

    //     signup({
    //         first_name: data.fullName,
    //         email: data.email,
    //         country_code: data.countryCode,
    //         mobile: data.phone,
    //         password: data.password,
    //         password_confirmation: data.confirmPassword,
    //         role: data.regType,
    //         status: 1,
    //         'g-recaptcha-response': token,
    //     });
    // };
    const handleProfileSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        clearErrors('root');

        const isValid = await trigger(['password', 'confirmPassword']);
        if (!isValid) return;

        if (!executeRecaptcha) {
            setError('root.captcha', {
                type: 'manual',
                message: 'Security check is still loading. Please wait a moment and try again.',
            });
            return;
        }

        try {
            const token = await executeRecaptcha('signup');
            if (!token) throw new Error('reCAPTCHA token generation returned empty.');

            const data = getValues();

            const actualDialCode = CountryCodes.find((c) => c.code === data.countryCode)?.dial_code || '91';

            const encryptedPassword = await encryptPayload(data.password);
            const encryptedConfirm = await encryptPayload(data.confirmPassword);

            signup(
                {
                    // first_name: data.fullName,
                    email: data.email,
                    country_code: actualDialCode,
                    mobile: data.phone,
                    password: encryptedPassword,
                    password_confirmation: encryptedConfirm,
                    role: data.regType,
                    status: 1,
                    'g-recaptcha-response': token,
                },
                {
                    onSuccess: (responseData) => {
                        if (responseData?.error && Array.isArray(responseData.error)) {
                            const isCaptchaError = responseData.error.some((msg: string) => {
                                const lowerMsg = msg.toLowerCase();
                                return lowerMsg.includes('recaptcha') || lowerMsg.includes('captcha') || lowerMsg.includes('bot');
                            });

                            if (isCaptchaError) {
                                setError('root.captcha', {
                                    type: 'server',
                                    message: 'Security Validation Failed. Please try again.',
                                });
                                return;
                            }
                        }
                    },
                    onError: (error: any) => {
                        console.error('Server/Network Error:', error);
                        const errorMsg = error?.response?.data?.message || 'A network error occurred. Please try again later.';

                        if (errorMsg.toLowerCase().includes('captcha') || errorMsg.toLowerCase().includes('recaptcha')) {
                            setError('root.captcha', { type: 'server', message: 'Security Validation Failed. Please try again.' });
                        } else {
                            setError('root.server', { type: 'server', message: errorMsg });
                            toast.error(errorMsg);
                        }
                    },
                },
            );
        } catch (error) {
            console.error('Failed to execute reCAPTCHA:', error);
            setError('root.captcha', {
                type: 'manual',
                message: 'Unable to verify security check. If you are using a strict ad-blocker, please disable it for this site.',
            });
        }
    };

    const regTypes = [
        {
            value: 'student',
            label: 'Student',
            icon: (
                <svg width="512" height="512" x="0" y="0" viewBox="0 0 682.667 682.667" xmlSpace="preserve" className="h-full w-full object-contain">
                    <g>
                        <defs>
                            <clipPath id="a" clipPathUnits="userSpaceOnUse">
                                <path d="M0 512h512V0H0Z" fill="#000000" opacity="1" data-original="#000000"></path>
                            </clipPath>
                            <clipPath id="b" clipPathUnits="userSpaceOnUse">
                                <path d="M0 512h512V0H0Z" fill="#000000" opacity="1" data-original="#000000"></path>
                            </clipPath>
                        </defs>
                        <g clip-path="url(#a)" transform="matrix(1.33333 0 0 -1.33333 0 682.667)">
                            <path
                                d="M0 0v-39.827"
                                style={{
                                    strokeWidth: 15,
                                    strokeLinecap: 'round',
                                    strokeLinejoin: 'round',
                                    strokeMiterlimit: 10,
                                    strokeDasharray: 'none',
                                    strokeOpacity: 1,
                                }}
                                transform="translate(125.751 47.316)"
                                fill="none"
                                stroke="#000000"
                                stroke-width="15"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-miterlimit="10"
                                stroke-dasharray="none"
                                stroke-opacity=""
                                data-original="#000000"
                                className=""
                            ></path>
                            <path
                                d="M0 0v-39.827"
                                style={{
                                    strokeWidth: 15,
                                    strokeLinecap: 'round',
                                    strokeLinejoin: 'round',
                                    strokeMiterlimit: 10,
                                    strokeDasharray: 'none',
                                    strokeOpacity: 1,
                                }}
                                transform="translate(386.2 47.316)"
                                fill="none"
                                stroke="#000000"
                                stroke-width="15"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-miterlimit="10"
                                stroke-dasharray="none"
                                stroke-opacity=""
                                data-original="#000000"
                                className=""
                            ></path>
                        </g>
                        <path
                            d="M0 0v-52.593"
                            style={{
                                strokeWidth: 15,
                                strokeLinecap: 'round',
                                strokeLinejoin: 'round',
                                strokeMiterlimit: 10,
                                strokeDasharray: 'none',
                                strokeOpacity: 1,
                            }}
                            transform="matrix(1.33333 0 0 -1.33333 135.393 97.01)"
                            fill="none"
                            stroke="#000000"
                            stroke-width="15"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-miterlimit="10"
                            stroke-dasharray="none"
                            stroke-opacity=""
                            data-original="#000000"
                            className=""
                        ></path>
                        <g clip-path="url(#b)" transform="matrix(1.33333 0 0 -1.33333 0 682.667)">
                            <path
                                d="M0 0v-15.021C0-28.468 10.901-39.37 24.35-39.37h341.529c13.447 0 24.349 10.902 24.349 24.349v72.439c0 30.535-20.125 57.417-49.423 66.019l-31.109 9.132-114.582-68.087-114.575 68.083-31.111-9.131C20.127 114.834 0 87.951 0 57.414V35.062"
                                style={{
                                    strokeWidth: 15,
                                    strokeLinecap: 'round',
                                    strokeLinejoin: 'round',
                                    strokeMiterlimit: 10,
                                    strokeDasharray: 'none',
                                    strokeOpacity: 1,
                                }}
                                transform="translate(60.878 46.86)"
                                fill="none"
                                stroke="#000000"
                                stroke-width="15"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-miterlimit="10"
                                stroke-dasharray="none"
                                stroke-opacity=""
                                data-original="#000000"
                                className=""
                            ></path>
                            <path
                                d="m0 0-69.704 45.528c0-29.129-8.456-57.632-24.341-82.048l-20.537-31.567"
                                style={{
                                    strokeWidth: 15,
                                    strokeLinecap: 'round',
                                    strokeLinejoin: 'round',
                                    strokeMiterlimit: 10,
                                    strokeDasharray: 'none',
                                    strokeOpacity: 1,
                                }}
                                transform="translate(370.574 179.429)"
                                fill="none"
                                stroke="#000000"
                                stroke-width="15"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-miterlimit="10"
                                stroke-dasharray="none"
                                stroke-opacity=""
                                data-original="#000000"
                                className=""
                            ></path>
                            <path
                                d="m0 0 69.705 45.528c0-29.129 8.455-57.632 24.34-82.048l20.538-31.567"
                                style={{
                                    strokeWidth: 15,
                                    strokeLinecap: 'round',
                                    strokeLinejoin: 'round',
                                    strokeMiterlimit: 10,
                                    strokeDasharray: 'none',
                                    strokeOpacity: 1,
                                }}
                                transform="translate(141.41 179.429)"
                                fill="none"
                                stroke="#000000"
                                stroke-width="15"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-miterlimit="10"
                                stroke-dasharray="none"
                                stroke-opacity=""
                                data-original="#000000"
                                className=""
                            ></path>
                            <path
                                d="M0 0v-22.646c0-9.086-7.366-16.453-16.453-16.453h-16.338v-26.904c0-6.875 5.573-12.448 12.448-12.448 2.169 0 3.934-1.699 4.071-3.864 2.625-41.617 37.188-74.562 79.466-74.562h.001c42.279 0 76.842 32.945 79.467 74.562.137 2.165 1.901 3.864 4.07 3.864 6.875 0 12.449 5.573 12.449 12.448v26.904h-16.338c-9.087 0-16.453 7.367-16.453 16.453V0"
                                style={{
                                    strokeWidth: 15,
                                    strokeLinecap: 'round',
                                    strokeLinejoin: 'round',
                                    strokeMiterlimit: 10,
                                    strokeDasharray: 'none',
                                    strokeOpacity: 1,
                                }}
                                transform="translate(192.797 385.613)"
                                fill="none"
                                stroke="#000000"
                                stroke-width="15"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-miterlimit="10"
                                stroke-dasharray="none"
                                stroke-opacity=""
                                data-original="#000000"
                                className=""
                            ></path>
                            <path
                                d="M0 0v-17.691l.033.021"
                                style={{
                                    strokeWidth: 15,
                                    strokeLinecap: 'round',
                                    strokeLinejoin: 'round',
                                    strokeMiterlimit: 10,
                                    strokeDasharray: 'none',
                                    strokeOpacity: 1,
                                }}
                                transform="translate(211.081 242.627)"
                                fill="none"
                                stroke="#000000"
                                stroke-width="15"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-miterlimit="10"
                                stroke-dasharray="none"
                                stroke-opacity=""
                                data-original="#000000"
                                className=""
                            ></path>
                            <path
                                d="M0 0v17.651"
                                style={{
                                    strokeWidth: 15,
                                    strokeLinecap: 'round',
                                    strokeLinejoin: 'round',
                                    strokeMiterlimit: 10,
                                    strokeDasharray: 'none',
                                    strokeOpacity: 1,
                                }}
                                transform="translate(300.87 224.953)"
                                fill="none"
                                stroke="#000000"
                                stroke-width="15"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-miterlimit="10"
                                stroke-dasharray="none"
                                stroke-opacity=""
                                data-original="#000000"
                                className=""
                            ></path>
                            <path
                                d="m0 0-29.372 3.634a146.239 146.239 0 0 1-35.901-.001l-66.333-8.208-17.854-2.209v-37.517c0-3.652 2.663-6.675 6.151-7.253a7.415 7.415 0 0 1 1.209-.107H47.485c.403 0 .794.041 1.178.102 3.504.566 6.184 3.595 6.184 7.258v37.517L36.958-4.571l-2.103.259"
                                style={{
                                    strokeWidth: 15,
                                    strokeLinecap: 'round',
                                    strokeLinejoin: 'round',
                                    strokeMiterlimit: 10,
                                    strokeDasharray: 'none',
                                    strokeOpacity: 1,
                                }}
                                transform="translate(303.299 437.274)"
                                fill="none"
                                stroke="#000000"
                                stroke-width="15"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-miterlimit="10"
                                stroke-dasharray="none"
                                stroke-opacity=""
                                data-original="#000000"
                                className=""
                            ></path>
                            <path
                                d="M0 0v39.201"
                                style={{
                                    strokeWidth: 15,
                                    strokeLinecap: 'round',
                                    strokeLinejoin: 'round',
                                    strokeMiterlimit: 10,
                                    strokeDasharray: 'none',
                                    strokeOpacity: 1,
                                }}
                                transform="translate(351.962 346.515)"
                                fill="none"
                                stroke="#000000"
                                stroke-width="15"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-miterlimit="10"
                                stroke-dasharray="none"
                                stroke-opacity=""
                                data-original="#000000"
                                className=""
                            ></path>
                            <path
                                d="m0 0 .016-39.206"
                                style={{
                                    strokeWidth: 15,
                                    strokeLinecap: 'round',
                                    strokeLinejoin: 'round',
                                    strokeMiterlimit: 10,
                                    strokeDasharray: 'none',
                                    strokeOpacity: 1,
                                }}
                                transform="translate(159.99 385.72)"
                                fill="none"
                                stroke="#000000"
                                stroke-width="15"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-miterlimit="10"
                                stroke-dasharray="none"
                                stroke-opacity=""
                                data-original="#000000"
                                className=""
                            ></path>
                            <path
                                d="m0 0 51.376 8.75c8.778 1.495 9.634 13.771 1.148 16.469l-152.1 48.379a8.493 8.493 0 0 1-5.15 0l-152.101-48.379c-8.485-2.698-7.629-14.974 1.149-16.469l51.39-8.752"
                                style={{
                                    strokeWidth: 15,
                                    strokeLinecap: 'round',
                                    strokeLinejoin: 'round',
                                    strokeMiterlimit: 10,
                                    strokeDasharray: 'none',
                                    strokeOpacity: 1,
                                }}
                                transform="translate(358.127 430.492)"
                                fill="none"
                                stroke="#000000"
                                stroke-width="15"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-miterlimit="10"
                                stroke-dasharray="none"
                                stroke-opacity=""
                                data-original="#000000"
                                className=""
                            ></path>
                            <path
                                d="m0 0-10.133-59.476c-.957-5.614 3.368-10.738 9.064-10.738H32.88c5.694 0 10.019 5.124 9.063 10.738L31.811 0"
                                style={{
                                    strokeWidth: 15,
                                    strokeLinecap: 'round',
                                    strokeLinejoin: 'round',
                                    strokeMiterlimit: 10,
                                    strokeDasharray: 'none',
                                    strokeOpacity: 1,
                                }}
                                transform="translate(85.64 357.734)"
                                fill="none"
                                stroke="#000000"
                                stroke-width="15"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-miterlimit="10"
                                stroke-dasharray="none"
                                stroke-opacity=""
                                data-original="#000000"
                                className=""
                            ></path>
                            <path
                                d="M0 0a8.034 8.034 0 0 1-8.034 8.034h-15.743A8.034 8.034 0 0 1-31.811 0v-20.881H0Z"
                                style={{
                                    strokeWidth: 15,
                                    strokeLinecap: 'round',
                                    strokeLinejoin: 'round',
                                    strokeMiterlimit: 10,
                                    strokeDasharray: 'none',
                                    strokeOpacity: 1,
                                }}
                                transform="translate(117.45 378.615)"
                                fill="none"
                                stroke="#000000"
                                stroke-width="15"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-miterlimit="10"
                                stroke-dasharray="none"
                                stroke-opacity=""
                                data-original="#000000"
                                className=""
                            ></path>
                            <path
                                d="M0 0c-11.784-2.595-24.698-4.033-38.247-4.033-13.55 0-26.463 1.438-38.247 4.033"
                                style={{
                                    strokeWidth: 15,
                                    strokeLinecap: 'round',
                                    strokeLinejoin: 'round',
                                    strokeMiterlimit: 10,
                                    strokeDasharray: 'none',
                                    strokeOpacity: 1,
                                }}
                                transform="translate(294.24 180.847)"
                                fill="none"
                                stroke="#000000"
                                stroke-width="15"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-miterlimit="10"
                                stroke-dasharray="none"
                                stroke-opacity=""
                                data-original="#000000"
                                className=""
                            ></path>
                        </g>
                    </g>
                </svg>
            ),
        },
        {
            value: 'teacher',
            label: 'Teacher',
            icon: (
                <svg
                    width="512"
                    height="512"
                    x="0"
                    y="0"
                    viewBox="0 0 605.625 605.625"
                    xmlSpace="preserve"
                    className="hovered-paths h-full w-full object-contain"
                >
                    <g>
                        <g fill-rule="evenodd" clip-rule="evenodd">
                            <path
                                d="M166.228 137.355V56.399a9.68 9.68 0 0 1 9.678-9.677h400.917c2.569 0 5.03 1.02 6.84 2.837a9.651 9.651 0 0 1 2.837 6.84v306.077c0 2.569-1.02 5.03-2.837 6.84a9.651 9.651 0 0 1-6.84 2.837H376.769c-5.279 0-9.562 4.284-9.562 9.562s4.284 9.562 9.562 9.562h200.054a28.826 28.826 0 0 0 20.368-8.434 28.822 28.822 0 0 0 8.434-20.368V56.399a28.822 28.822 0 0 0-8.434-20.368 28.822 28.822 0 0 0-20.368-8.434H175.906a28.815 28.815 0 0 0-20.368 8.434 28.822 28.822 0 0 0-8.434 20.368v80.956c0 5.278 4.284 9.562 9.562 9.562s9.562-4.283 9.562-9.562zM371.879 432.594v135.87c0 5.279 4.29 9.562 9.562 9.562 5.279 0 9.562-4.284 9.562-9.562v-135.87c0-5.279-4.284-9.562-9.562-9.562-5.272 0-9.562 4.284-9.562 9.562z"
                                fill="#000000"
                                opacity="1"
                                data-original="#000000"
                                className="hovered-path"
                            ></path>
                            <path
                                d="M596.062 316.295H488.618c-12.368 0-22.389 10.021-22.389 22.389v43.031c0 5.279 4.284 9.562 9.562 9.562 5.279 0 9.562-4.284 9.562-9.562v-43.031a3.262 3.262 0 0 1 3.264-3.264h107.444c5.279 0 9.562-4.284 9.562-9.562s-4.282-9.563-9.561-9.563zM223.265 111.211h132.039c5.272 0 9.562-4.284 9.562-9.562 0-5.279-4.29-9.562-9.562-9.562H223.265c-5.278 0-9.562 4.284-9.562 9.562-.001 5.278 4.283 9.562 9.562 9.562zM223.265 160.624h316.359c5.279 0 9.562-4.284 9.562-9.562 0-5.272-4.284-9.562-9.562-9.562H223.265c-5.278 0-9.562 4.29-9.562 9.562-.001 5.278 4.283 9.562 9.562 9.562zM281.137 210.043h62.398c5.279 0 9.562-4.284 9.562-9.562 0-5.279-4.284-9.562-9.562-9.562h-62.398c-5.272 0-9.562 4.284-9.562 9.562s4.29 9.562 9.562 9.562zM434.36 277.548h98.698c5.279 0 9.562-4.284 9.562-9.562 0-5.272-4.284-9.562-9.562-9.562H434.36c-5.279 0-9.562 4.29-9.562 9.562 0 5.278 4.284 9.562 9.562 9.562zM457.98 210.043h80.115c5.279 0 9.562-4.284 9.562-9.562 0-5.279-4.284-9.562-9.562-9.562H457.98c-5.272 0-9.562 4.284-9.562 9.562-.001 5.278 4.29 9.562 9.562 9.562zM152.534 157.927c-48.546 0-87.956 39.41-87.956 87.956s39.41 87.956 87.956 87.956c48.539 0 87.956-39.41 87.956-87.956s-39.416-87.956-87.956-87.956zm0 19.125c37.989 0 68.831 30.842 68.831 68.831s-30.842 68.831-68.831 68.831-68.831-30.842-68.831-68.831 30.843-68.831 68.831-68.831zM312.419 325.947l-35.77 34.317a9.678 9.678 0 0 1-6.7 2.69H104.384c-42.317 0-78.457 30.543-85.514 72.273-6.362 37.6-13.993 82.735-18.468 109.197a28.827 28.827 0 0 0 6.4 23.39 28.807 28.807 0 0 0 22 10.213h177.225c15.912 0 28.809-12.897 28.809-28.802v-90.493c0-.867.338-1.696.95-2.308a3.286 3.286 0 0 1 2.314-.956h42.483a75.738 75.738 0 0 0 52.434-21.082c12.693-12.176 29.497-28.292 43.446-41.68a46.239 46.239 0 0 0 14.223-32.417 46.255 46.255 0 0 0-13.132-33.258 46.274 46.274 0 0 0-32.155-13.955 46.258 46.258 0 0 0-32.98 12.871zm-22.529 48.112 35.77-34.317a27.113 27.113 0 0 1 19.342-7.542 27.115 27.115 0 0 1 18.857 8.179c.051.057.261.274.312.331a27.12 27.12 0 0 1-.95 38.193c-13.949 13.387-30.753 29.503-43.446 41.68a56.612 56.612 0 0 1-39.194 15.759h-42.483a22.389 22.389 0 0 0-22.389 22.389v90.493c-.006 5.342-4.335 9.677-9.677 9.677H28.801a9.671 9.671 0 0 1-7.389-3.43 9.69 9.69 0 0 1-2.155-7.86l18.468-109.197c5.502-32.525 33.673-56.336 66.657-56.336h165.565a28.816 28.816 0 0 0 19.943-8.019z"
                                fill="#000000"
                                opacity="1"
                                data-original="#000000"
                                className="hovered-path"
                            ></path>
                            <path
                                d="m85.877 570.058 16.722-98.908c.88-5.202-2.627-10.143-7.835-11.022-5.202-.88-10.143 2.633-11.022 7.835L67.02 566.871c-.88 5.202 2.626 10.143 7.835 11.022 5.202.88 10.143-2.633 11.022-7.835z"
                                fill="#000000"
                                opacity="1"
                                data-original="#000000"
                                className="hovered-path"
                            ></path>
                            <path
                                d="M86.311 519.696h57.528a3.262 3.262 0 0 1 3.264 3.264v45.505c0 5.279 4.284 9.562 9.562 9.562 5.279 0 9.562-4.284 9.562-9.562V522.96c0-12.368-10.028-22.389-22.389-22.389H86.31c-5.278 0-9.562 4.284-9.562 9.562 0 5.279 4.284 9.563 9.563 9.563zM364.407 327.19l39.608-123.796c1.606-5.03-1.167-10.41-6.197-12.023-5.023-1.606-10.41 1.167-12.023 6.197l-39.602 123.796c-1.607 5.023 1.167 10.41 6.19 12.023 5.031 1.606 10.418-1.174 12.024-6.197z"
                                fill="#000000"
                                opacity="1"
                                data-original="#000000"
                                className="hovered-path"
                            ></path>
                        </g>
                    </g>
                </svg>
            ),
        },
        {
            value: 'citizen',
            label: 'Citizen/ Parent',
            icon: (
                <svg width="512" height="512" x="0" y="0" viewBox="0 0 128 128" xmlSpace="preserve" className="h-full w-full object-contain">
                    <g>
                        <path
                            d="M64 74a17 17 0 1 0-17-17 17.019 17.019 0 0 0 17 17Zm0-30a13 13 0 1 1-13 13 13.015 13.015 0 0 1 13-13ZM32 41.75A16.75 16.75 0 1 0 15.25 25 16.77 16.77 0 0 0 32 41.75Zm0-29.5A12.75 12.75 0 1 1 19.25 25 12.765 12.765 0 0 1 32 12.25ZM97.335 42a17 17 0 1 0-17-17 17.019 17.019 0 0 0 17 17Zm0-30a13 13 0 1 1-13 13 13.015 13.015 0 0 1 13-13ZM87.247 43.409a21.078 21.078 0 0 1-3.904-2.794 31.952 31.952 0 0 0-4.008 2.085 21.104 21.104 0 0 1 2.46 3.203 27.873 27.873 0 0 1 5.452-2.494Z"
                            fill="#000000"
                            opacity="1"
                            data-original="#000000"
                            className=""
                        ></path>
                        <path
                            d="M77.548 73.019a21.055 21.055 0 0 1-3.997 2.66A28.047 28.047 0 0 1 92 102v12a2.003 2.003 0 0 1-2 2H38a2.002 2.002 0 0 1-2-2v-12a28.047 28.047 0 0 1 18.45-26.32 21.053 21.053 0 0 1-3.998-2.661A32.037 32.037 0 0 0 32 102v12a6.007 6.007 0 0 0 6 6h52a6.007 6.007 0 0 0 6-6v-12a32.038 32.038 0 0 0-18.452-28.981ZM41.213 43.565a27.873 27.873 0 0 1 4.989 2.342 21.103 21.103 0 0 1 2.45-3.193 31.953 31.953 0 0 0-3.352-1.807 20.804 20.804 0 0 1-4.087 2.658ZM110.38 41.427a21.023 21.023 0 0 1-4.09 2.54A28.039 28.039 0 0 1 124 70v12a2.003 2.003 0 0 1-2 2H95.157a35.889 35.889 0 0 1 2.01 4H122a6.007 6.007 0 0 0 6-6V70a32.029 32.029 0 0 0-17.62-28.573ZM6 84a2.002 2.002 0 0 1-2-2V70a28.043 28.043 0 0 1 18.787-26.435 20.804 20.804 0 0 1-4.087-2.658A32.036 32.036 0 0 0 0 70v12a6.007 6.007 0 0 0 6 6h24.834a35.889 35.889 0 0 1 2.01-4Z"
                            fill="#000000"
                            opacity="1"
                            data-original="#000000"
                            className=""
                        ></path>
                    </g>
                </svg>
            ),
        },
    ];

    return (
        <div className="mx-auto w-full max-w-xl">
            <div className="mb-4 space-y-2">
                <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">Create Account</h1>
                <p className="text-gray-600 md:text-lg">Join us today and get started with your journey</p>
            </div>

            {/* --- Step 1 Form --- */}
            <form>
                <div className="mb-8 md:mb-5">
                    <Label className="mb-2 text-base font-normal text-black">Select Register as</Label>
                    <Controller
                        name="regType"
                        control={control}
                        render={({ field }) => (
                            <RadioGroup value={field.value} onValueChange={field.onChange} className="grid grid-cols-3 gap-3">
                                {regTypes.map((opt) => (
                                    <label
                                        key={opt.value}
                                        className={cn(
                                            'flex flex-1 cursor-pointer items-center justify-center rounded-md border p-1.5 md:justify-start md:p-3',
                                            field.value === opt.value
                                                ? 'border-[var(--wwf-primary)] bg-[var(--wwf-primary)]/10 text-black'
                                                : 'border-gray-300 bg-white text-gray-700 hover:border-[var(--wwf-primary)]',
                                        )}
                                    >
                                        <RadioGroupItem disabled={step == 'profile'} value={opt.value} className="hidden" />
                                        <div className="flex flex-col items-center justify-center gap-3 text-center md:flex-row md:justify-start md:text-start">
                                            <div className="flex size-6 shrink-0 items-center justify-center md:size-7">{opt.icon}</div>
                                            <p className="flex flex-col text-sm md:text-base">
                                                <span className="text-xs md:text-sm">I'm a</span> <span>{opt.label}</span>
                                            </p>
                                        </div>
                                    </label>
                                ))}
                            </RadioGroup>
                        )}
                    />
                </div>

                <div className="space-y-5">
                    {/* <div>
                        <Input
                            autoComplete="off"
                            {...register('fullName')}
                            label="Full Name"
                            error={errors.fullName?.message}
                            labelClassName="top-0 left-3 text-[var(--wwf-secondry)] text-sm"
                        />
                    </div> */}
                    <div className="relative">
                        <Controller
                            name="email"
                            control={control}
                            render={({ field }) => (
                                <>
                                    <Input
                                        {...field}
                                        autoComplete="off"
                                        label="Email Address"
                                        type="email"
                                        disabled={step === 'profile'}
                                        error={errors.email?.message}
                                        onChange={(e) => {
                                            field.onChange(e);
                                            setEmail(e.target.value);
                                        }}
                                        labelClassName="top-0 left-3 text-[var(--wwf-secondry)] text-sm"
                                    />

                                    {isCheckingEmail && <Loader2 className="absolute top-3.5 right-3 size-5 animate-spin md:top-5.5" />}

                                    {!isCheckingEmail && emailStatus === 'valid' && (
                                        <CircleCheck size={18} className="absolute top-3.5 right-3 size-5 text-[var(--wwf-primary)] md:top-5.5" />
                                    )}

                                    {!isCheckingEmail && emailStatus === 'taken' && (
                                        <XCircle size={18} className="absolute top-3.5 right-3 size-5 text-red-600 md:top-5.5" />
                                    )}
                                </>
                            )}
                        />
                    </div>

                    <div>
                        <div className="flex">
                            <Controller
                                name="countryCode"
                                control={control}
                                disabled={step == 'profile'}
                                render={({ field }) => {
                                    const selectedCountry = CountryCodes.find((c) => c.code === field.value);
                                    return (
                                        <Select value={field.value} onValueChange={field.onChange} disabled={step == 'profile'}>
                                            <SelectTrigger className="!h-12 rounded-l-md rounded-r-none border-r-0 border-gray-400 md:!h-16 md:w-28">
                                                <SelectValue placeholder="Country Code">
                                                    {selectedCountry
                                                        ? `${selectedCountry.code} +${selectedCountry.dial_code}`
                                                        : 'IN +91'}
                                                </SelectValue>
                                            </SelectTrigger>
                                            <SelectContent className='z-[9999]'>
                                                {CountryCodes.map((c) => (
                                                    <SelectItem key={c.code} value={c.code}>
                                                        {c.code} +{c.dial_code} {c.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    )
                                }}
                            />

                            <div className="relative flex-1">
                                <Controller
                                    name="phone"
                                    control={control}
                                    render={({ field }) => (
                                        <>
                                            <Input
                                                {...field}
                                                label="Phone Number"
                                                autoComplete="off"
                                                type="tel"
                                                className="flex-1 rounded-l-none"
                                                maxLength={countryCode === 'IN' ? 10 : 15}
                                                containerClassName="mb-2"
                                                // error={errors.phone?.message}
                                                disabled={step == 'profile'}
                                                onInput={(e) => {
                                                    e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '');
                                                }}
                                                onChange={(e) => {
                                                    field.onChange(e);
                                                    setPhone(e.target.value);
                                                }}
                                                labelClassName="top-0 left-3 text-[var(--wwf-secondry)] text-sm"
                                            />

                                            {isCheckingPhone && <Loader2 className="absolute top-3.5 right-3 size-5 animate-spin md:top-5.5" />}

                                            {!isCheckingPhone && phoneStatus === 'valid' && (
                                                <CircleCheck
                                                    size={18}
                                                    className="absolute top-3.5 right-3 size-5 text-[var(--wwf-primary)] md:top-5.5"
                                                />
                                            )}

                                            {!isCheckingPhone && phoneStatus === 'taken' && (
                                                <XCircle size={18} className="absolute top-3.5 right-3 size-5 text-red-600 md:top-5.5" />
                                            )}
                                        </>
                                    )}
                                />
                            </div>
                        </div>
                        {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
                    </div>
                </div>

                {showOtpMethod && (
                    <div className="mt-6 space-y-4">
                        <h2 className="text-base font-normal text-black">Choose Otp Delivery Method</h2>
                        <Controller
                            name="method"
                            control={control}
                            render={({ field }) => (
                                <div className="flex gap-3">
                                    {countryCode === 'IN' && (
                                        <button
                                            type="button"
                                            onClick={() => field.onChange('phone')}
                                            disabled={step == 'profile'}
                                            className={cn(
                                                'flex flex-1 items-center justify-center gap-2 rounded-md border px-4 py-3 md:py-4',
                                                field.value === 'phone' && 'border-[var(--wwf-secondry)] bg-[var(--wwf-secondry)]/10',
                                            )}
                                        >
                                            <span className="inline-flex h-7 w-7">
                                                <svg
                                                    width="512"
                                                    height="512"
                                                    x="0"
                                                    y="0"
                                                    viewBox="0 0 512 512"
                                                    xmlSpace="preserve"
                                                    className="hovered-paths h-full w-full object-contain"
                                                >
                                                    <g>
                                                        <path
                                                            fill="#f27b6b"
                                                            d="M438.4 6H144.3C110 6 82.1 33.8 82.1 68.2v183.2c0 34.3 27.8 62.2 62.2 62.2h294.2c34.3 0 62.2-27.8 62.2-62.2V68.2C500.6 33.8 472.8 6 438.4 6z"
                                                            opacity="1"
                                                            data-original="#f27b6b"
                                                        ></path>
                                                        <path
                                                            fill="#f2c53f"
                                                            d="M367.7 133.9H73.6c-34.3 0-62.2 27.8-62.2 62.2v183.2c0 34.3 27.8 62.2 62.2 62.2h294.2c34.3 0 62.2-27.8 62.2-62.2V196.1c-.1-34.3-27.9-62.2-62.3-62.2z"
                                                            opacity="1"
                                                            data-original="#f2c53f"
                                                            className="hovered-path"
                                                        ></path>
                                                        <path
                                                            fill="#f2c53f"
                                                            d="M359.1 395.5 373.8 506l-90.5-65.7z"
                                                            opacity="1"
                                                            data-original="#f2c53f"
                                                            className="hovered-path"
                                                        ></path>
                                                        <g fill="#fff">
                                                            <path
                                                                d="M128.8 313c0-4.1-1.4-7.3-4.2-9.8s-7.8-4.8-14.9-7c-12.2-3.7-21.4-8-27.8-13-6.3-5-9.5-11.8-9.5-20.4 0-8.7 3.6-15.7 10.7-21.2s16.2-8.2 27.2-8.2c11.7 0 21.1 3 28.3 8.9 7.1 5.9 10.6 13.6 10.3 23.2l-.1.4h-20.5c0-5.3-1.6-9.3-4.8-12.2-3.2-2.8-7.7-4.2-13.4-4.2-5.2 0-9.3 1.3-12.1 3.8-2.9 2.5-4.3 5.7-4.3 9.6 0 3.6 1.5 6.5 4.6 8.8s8.4 4.7 16 7.3c11.6 3.3 20.5 7.6 26.6 12.9s9.1 12.3 9.1 20.9c0 9-3.5 16.2-10.6 21.4s-16.4 7.8-28 7.8c-11.4 0-21.1-2.8-29.3-8.5S70 319.4 70.2 308.2l.1-.4h20.5c0 6.2 1.8 10.8 5.5 13.8s8.7 4.4 14.9 4.4c5.7 0 10-1.2 13-3.6 3.1-2.3 4.6-5.4 4.6-9.4zM220.2 312.8h.4l27.1-77.9h27.6v105.6h-21.2v-72.1l-.4-.1-26.1 72.2h-14.4l-26.1-72.3-.4.1v72.3h-21.2V234.9h27.8zM349.9 313c0-4.1-1.4-7.3-4.2-9.8s-7.8-4.8-14.9-7c-12.2-3.7-21.4-8-27.8-13-6.3-5-9.5-11.8-9.5-20.4 0-8.7 3.6-15.7 10.7-21.2s16.2-8.2 27.2-8.2c11.7 0 21.1 3 28.3 8.9 7.1 5.9 10.6 13.6 10.3 23.2l-.1.4h-20.5c0-5.3-1.6-9.3-4.8-12.2-3.2-2.8-7.7-4.2-13.4-4.2-5.2 0-9.3 1.3-12.1 3.8-2.9 2.5-4.3 5.7-4.3 9.6 0 3.6 1.5 6.5 4.6 8.8s8.4 4.7 16 7.3c11.6 3.3 20.5 7.6 26.6 12.9s9.1 12.3 9.1 20.9c0 9-3.5 16.2-10.6 21.4s-16.4 7.8-28 7.8c-11.4 0-21.1-2.8-29.3-8.5s-12.1-14.1-11.9-25.3l.1-.4H312c0 6.2 1.8 10.8 5.5 13.8s8.7 4.4 14.9 4.4c5.7 0 10-1.2 13-3.6 3-2.3 4.5-5.4 4.5-9.4z"
                                                                fill="#ffffff"
                                                                opacity="1"
                                                                data-original="#ffffff"
                                                            ></path>
                                                        </g>
                                                    </g>
                                                </svg>
                                            </span>{' '}
                                            Text SMS
                                        </button>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => field.onChange('whatsapp')}
                                        disabled={step == 'profile'}
                                        className={cn(
                                            'flex flex-1 items-center justify-center gap-2 rounded-md border px-4 py-3 md:py-4',
                                            field.value === 'whatsapp' && 'border-[var(--wwf-primary)] bg-[var(--wwf-primary)]/10',
                                        )}
                                    >
                                        <span className="inline-flex h-7 w-7">
                                            <svg
                                                width="512"
                                                height="512"
                                                x="0"
                                                y="0"
                                                viewBox="0 0 176 176"
                                                xmlSpace="preserve"
                                                className="h-full w-full object-contain"
                                            >
                                                <g>
                                                    <g data-name="Layer 2">
                                                        <g data-name="09.whatsapp">
                                                            <circle
                                                                cx="88"
                                                                cy="88"
                                                                r="88"
                                                                fill="#29a71a"
                                                                opacity="1"
                                                                data-original="#29a71a"
                                                                className=""
                                                            ></circle>
                                                            <g fill="#fff">
                                                                <path
                                                                    d="M126.8 49.2a54.57 54.57 0 0 0-87.42 63.13l-5.79 28.11a2.08 2.08 0 0 0 .33 1.63 2.11 2.11 0 0 0 2.24.87l27.55-6.53A54.56 54.56 0 0 0 126.8 49.2zm-8.59 68.56a42.74 42.74 0 0 1-49.22 8l-3.84-1.9-16.89 4 .05-.21 3.5-17-1.88-3.71a42.72 42.72 0 0 1 7.86-49.59 42.73 42.73 0 0 1 60.42 0 2.28 2.28 0 0 0 .22.22 42.72 42.72 0 0 1-.22 60.19z"
                                                                    fill="#ffffff"
                                                                    opacity="1"
                                                                    data-original="#ffffff"
                                                                    className=""
                                                                ></path>
                                                                <path
                                                                    d="M116.71 105.29c-2.07 3.26-5.34 7.25-9.45 8.24-7.2 1.74-18.25.06-32-12.76l-.17-.15C63 89.41 59.86 80.08 60.62 72.68c.42-4.2 3.92-8 6.87-10.48a3.93 3.93 0 0 1 6.15 1.41l4.45 10a3.91 3.91 0 0 1-.49 4l-2.25 2.92a3.87 3.87 0 0 0-.35 4.32c1.26 2.21 4.28 5.46 7.63 8.47 3.76 3.4 7.93 6.51 10.57 7.57a3.82 3.82 0 0 0 4.19-.88l2.61-2.63a4 4 0 0 1 3.9-1l10.57 3a4 4 0 0 1 2.24 5.91z"
                                                                    fill="#ffffff"
                                                                    opacity="1"
                                                                    data-original="#ffffff"
                                                                    className=""
                                                                ></path>
                                                            </g>
                                                        </g>
                                                    </g>
                                                </g>
                                            </svg>
                                        </span>{' '}
                                        WhatsApp
                                    </button>
                                </div>
                            )}
                        />

                        {errors.root?.captcha && step === 'account' && (
                            <div className="mb-4 flex items-center rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                                <ShieldAlert className="me-2 size-4 flex-shrink-0" />
                                <span>{errors.root.captcha.message}</span>
                            </div>
                        )}

                        <Button
                            variant="grn"
                            size="lg2"
                            type="button"
                            onClick={handleSendOtp}
                            disabled={step !== 'account' || isSmsLoading || isWhatsappLoading}
                        >
                            {isSmsLoading || isWhatsappLoading ? 'Sending...' : 'Send OTP'}
                        </Button>
                    </div>
                )}
            </form>

            {/* --- Step 2: Verify OTP --- */}
            {['verify', 'profile', 'complete'].includes(step) && step !== 'account' && (
                <form onSubmit={handleVerifySubmit} className="mt-6 space-y-2">
                    <h2 className="mb-4 text-base font-normal text-black">Enter Otp to Verify</h2>
                    <div className="flex w-full flex-col items-start justify-between gap-5 md:flex-row">
                        <Controller
                            name="otp"
                            control={control}
                            render={({ field }) => <OtpInput value={field.value || ''} onChange={field.onChange} />}
                        />
                        {step !== 'profile' && (
                            <div className="flex flex-1 items-center justify-between gap-4 md:flex-col md:items-start md:gap-0">
                                {errors.root?.captcha && step === 'verify' && (
                                    <div className="flex items-center rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                                        <ShieldAlert className="me-2 size-4 flex-shrink-0" />
                                        <span>{errors.root.captcha.message}</span>
                                    </div>
                                )}
                                <Button type="submit" variant="grn" size="lg2" disabled={step !== 'verify' || isVerifyLoading}>
                                    {isVerifyLoading ? 'Verifying...' : 'Verify OTP'}
                                </Button>
                                <button
                                    type="button"
                                    disabled={step !== 'verify' || isResendDisabled}
                                    onClick={handleResendOtp}
                                    className={cn(
                                        'mt-1 text-sm font-semibold underline',
                                        isResendDisabled ? 'cursor-not-allowed text-gray-400' : 'cursor-pointer text-gray-500 hover:text-gray-900',
                                    )}
                                >
                                    Resend OTP
                                </button>
                            </div>
                        )}
                    </div>
                    {/* {errors.otp && <p className="text-sm text-red-500">{errors.otp.message}</p>} */}
                    {step !== 'profile' && isResendDisabled && <span className="text-sm text-gray-500">Resend OTP in {resendCountdown}s</span>}
                </form>
            )}

            {/* --- Step 3: Profile (Password) --- */}
            {['profile', 'complete'].includes(step) && step !== 'verify' && step !== 'account' && (
                <form onSubmit={handleProfileSubmit} className="mt-6 space-y-4">
                    <h2 className="text-base font-normal text-black">Setup Your Password</h2>

                    <div className="relative">
                        <Input
                            autoComplete="off"
                            maxLength={72}
                            {...register('password')}
                            label="Password"
                            type={showPassword ? 'text' : 'password'}
                            error={errors.password?.message}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute top-8 right-3 -translate-y-1/2 cursor-pointer text-muted-foreground transition-colors hover:text-black"
                        >
                            {showPassword ? <EyeOff /> : <Eye />}
                        </button>
                    </div>

                    <div className="relative">
                        <Input
                            autoComplete="off"
                            maxLength={72}
                            {...register('confirmPassword')}
                            label="Confirm Password"
                            type={showConfirmPassword ? 'text' : 'password'}
                            error={errors.confirmPassword?.message}
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute top-8 right-3 -translate-y-1/2 cursor-pointer text-muted-foreground transition-colors hover:text-black"
                        >
                            {showConfirmPassword ? <EyeOff /> : <Eye />}
                        </button>
                    </div>

                    {errors.root?.captcha && (
                        <div className="mb-4 flex items-center rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                            <ShieldAlert className="me-2 size-4 flex-shrink-0" />
                            <span>{errors.root.captcha.message}</span>
                        </div>
                    )}

                    <Button type="submit" variant="grn" size="lg2" disabled={isSignupLoading}>
                        {isSignupLoading ? 'Creating Account...' : 'Submit'}
                    </Button>
                </form>
            )}
        </div>
    );
}

function OtpInput({ value = '', onChange, length = 6 }: { value: string; onChange: (v: string) => void; length?: number }) {
    const inputsRef = useRef<HTMLInputElement[]>([]);

    const safeValue = value.padEnd(length, ''); // always maintain fixed length

    const handleChange = (digit: string, index: number) => {
        digit = digit.replace(/\D/g, ''); // allow only numbers

        const chars = safeValue.split('');
        chars[index] = digit;
        const updated = chars.join('').slice(0, length);

        onChange(updated);

        // Auto move to next input
        if (digit && inputsRef.current[index + 1]) {
            inputsRef.current[index + 1].focus();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
        if (e.key === 'Backspace' && !safeValue[index] && index > 0) {
            inputsRef.current[index - 1].focus();
        }
    };

    return (
        <div className="flex gap-2">
            {Array.from({ length }).map((_, i) => (
                <input
                    autoComplete="off"
                    key={i}
                    ref={(el) => {
                        if (el) inputsRef.current[i] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={safeValue[i] ?? ''}
                    onChange={(e) => handleChange(e.target.value, i)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                    className="h-12 w-full flex-1 rounded-md border border-gray-400 text-center text-lg focus:border-[var(--wwf-primary)] focus:shadow-md md:h-16 md:w-16 md:flex-auto"
                />
            ))}
        </div>
    );
}
