import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useCheckMobile } from '@/hooks/useAuth';
import { useOtpLogin } from '@/hooks/useOtpLogin';
import { CircleCheck, Loader2, XCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { toast } from 'sonner';
import Input from './form/input/Input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CountryCodes } from '@/lib/country';
import { cn } from '@/lib/utils';
import { useOtpLoginModal } from '@/hooks/useOtpLoginModal';

interface Props {
    s: any;
    dispatch: (action: any) => void;
    goBack: () => void;
}

const TIMER_START = 60;

export default function StepOtpLoginModal({ s, dispatch, goBack }: Props) {
    const { executeRecaptcha } = useGoogleReCaptcha();
    const [subStep, setSubStep] = useState<'request' | 'verify'>('request');
    const [timer, setTimer] = useState(0);
    // "valid" here means the user EXISTS and can proceed to login
    const [phoneStatus, setPhoneStatus] = useState<'idle' | 'checking' | 'valid' | 'notFound'>('idle');

    const [countryCode, setCountryCode] = useState('IN');

    const { mutateAsync: checkMobileAsync } = useCheckMobile();
    const { sendOtp, verifyAndLogin } = useOtpLoginModal();


    useEffect(() => {
        if (countryCode !== 'IN' && s.otpMethod === 'sms') {
            dispatch({ type: 'SET', field: 'otpMethod', value: 'whatsapp' });
        }
    }, [countryCode, s.otpMethod, dispatch]);

    // 1. Debounced Mobile Existence Check (Inverted Logic)
    useEffect(() => {
        const mobile = s.emailOrPhone;

        const isValidLength = countryCode === 'IN'
            ? mobile.length === 10
            : mobile.length >= 5 && mobile.length <= 15;

        if (!isValidLength) {
            setPhoneStatus('idle');
            return;
        }

        const checkTimer = setTimeout(async () => {
            try {
                setPhoneStatus('checking');
                const res = await checkMobileAsync(mobile);

                /**
                 * LOGIC FLIP:
                 * Your API returns success:true if the number is NOT in the DB.
                 * For Login, we need it to be IN the DB.
                 */
                if (res?.success === true) {
                    // Number doesn't exist (Available for reg, but not for login)
                    setPhoneStatus('notFound');
                } else {
                    // API likely returned an error/false because it's already taken
                    // Which means it EXISTS, so it's valid for login!
                    setPhoneStatus('valid');
                }
            } catch (error: any) {
                // If the hook throws an error because the number is "taken",
                // that is actually our "valid" state for login.
                setPhoneStatus('valid');
            }
        }, 500);

        return () => clearTimeout(checkTimer);
    }, [s.emailOrPhone, checkMobileAsync]);

    // 2. Resend Countdown Timer
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (timer > 0) {
            interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
        }
        return () => clearInterval(interval);
    }, [timer]);

    // 3. Handlers
    // const handleSend = (isResend = false) => {
    //     if (phoneStatus !== 'valid') {
    //         toast.error('Account not found with this mobile number.');
    //         return;
    //     }

    //     sendOtp.mutate(
    //         { mobile: s.emailOrPhone, method: s.otpMethod },
    //         {
    //             onSuccess: (res) => {
    //                 if (res.success || res.status === 1) {
    //                     if (!isResend) setSubStep('verify');
    //                     setTimer(TIMER_START);
    //                     toast.success(`OTP ${isResend ? 'resent' : 'sent'} via ${s.otpMethod}`);
    //                 } else {
    //                     toast.error(res.message || 'Failed to send OTP.');
    //                 }
    //             },
    //         },
    //     );
    // };
    const handleSend = async (isResend = false) => {
        if (phoneStatus !== 'valid') {
            toast.error('Account not found with this mobile number.');
            return;
        }

        if (!executeRecaptcha) {
            toast.error('Security check loading. Please try again.');
            return;
        }

        try {
            const token = await executeRecaptcha('otp');
            sendOtp.mutate(
                { mobile: s.emailOrPhone, method: s.otpMethod, 'g-recaptcha-response': token },
                {
                    onSuccess: (res) => {
                        if (res.success || res.status === 1) {
                            if (!isResend) setSubStep('verify');
                            setTimer(TIMER_START);
                            toast.success(`OTP ${isResend ? 'resent' : 'sent'} via ${s.otpMethod}`);
                        } else {
                            toast.error(res.message || 'Failed to send OTP.');
                        }
                    },
                    onError: (error: any) => {
                        // If your backend returns a 429 status code
                        if (error.response?.status === 429) {
                            toast.error('Too many requests. Please wait before trying again.');
                            // Optional: Set the timer based on a 'Retry-After' header from the backend
                            setTimer(60);
                        } else {
                            toast.error('Failed to send OTP. Please try again.');
                        }
                    },
                },
            );
        } catch (error) {
            console.error('reCAPTCHA Error:', error);
            toast.error('Security check failed. Please disable ad-blockers and try again.');
        }
    };

    const handleVerify = async () => {
        const otpString = s.otp.join('').trim();
        if (!/^\d{6}$/.test(otpString)) {
            toast.error('Please enter a valid 6-digit OTP code.');
            return;
        }
        if (!executeRecaptcha) {
            toast.error('Security check loading. Please try again.');
            return;
        }
        try {
            const token = await executeRecaptcha('otp');
            verifyAndLogin.mutate({ mobile: s.emailOrPhone, otp: otpString, 'g-recaptcha-response': token });
        } catch (error) {
            console.error('reCAPTCHA Error:', error);
            toast.error('Security check failed. Please disable ad-blockers and try again.');
        }
    };

    const handleChangeNumber = () => {
        dispatch({ type: 'SET', field: 'otp', value: Array(6).fill('') });
        setPhoneStatus('idle');
        setSubStep('request');
    };

    // --- Sub-Step: Request OTP ---
    if (subStep === 'request') {
        return (
            <div className="animate-in space-y-6 duration-300 fade-in slide-in-from-bottom-2">
                <div className="space-y-2">
                    <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">Login with OTP</h1>
                    <p className="text-gray-600">Enter your registered mobile number</p>
                </div>

                <div className="space-y-2">
                    <Label className="block text-sm font-medium">Mobile Number</Label>

                    <div className="flex">
                        {/* Country Code Dropdown */}
                        <Select value={countryCode} onValueChange={setCountryCode}>
                            <SelectTrigger className="!h-12 rounded-l-md rounded-r-none border-r-0 border-gray-400 md:!h-16 md:w-32">
                                <SelectValue placeholder="IN +91">
                                    {CountryCodes.find((c) => c.code === countryCode)
                                        ? `${countryCode} +${CountryCodes.find((c) => c.code === countryCode)?.dial_code}`
                                        : 'IN +91'}
                                </SelectValue>
                            </SelectTrigger>
                            <SelectContent className="z-[9999]">
                                {CountryCodes.map((c) => (
                                    <SelectItem key={c.code} value={c.code}>
                                        {c.code} +{c.dial_code} {c.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        {/* Mobile Input */}
                        <div className="relative flex-1">
                            <Input
                                autoComplete="off"
                                value={s.emailOrPhone}
                                // Ensure only numbers are typed
                                onChange={(e) => dispatch({ type: 'SET', field: 'emailOrPhone', value: e.target.value.replace(/\D/g, '') })}
                                // Dynamic Max Length
                                maxLength={countryCode === 'IN' ? 10 : 15}
                                placeholder="Enter mobile number"
                                className={cn(
                                    "rounded-l-none",
                                    phoneStatus === 'notFound' ? 'border-red-500 focus:border-red-600' : ''
                                )}
                            />

                            <div className="absolute top-4 right-3 mt-0.5 md:mt-1.5">
                                {phoneStatus === 'checking' && <Loader2 className="size-5 animate-spin text-gray-400" />}
                                {phoneStatus === 'valid' && <CircleCheck className="size-5 text-[var(--wwf-primary)]" />}
                                {phoneStatus === 'notFound' && <XCircle className="size-5 text-red-600" />}
                            </div>
                        </div>
                    </div>
                    {phoneStatus === 'notFound' && <p className="text-xs font-medium text-red-600">This number is not registered. Please sign up.</p>}
                </div>

                {/* <div className="relative">
                    <Input
                        autoComplete="off"
                        label="Mobile Number"
                        value={s.emailOrPhone}
                        onChange={(e) => dispatch({ type: 'SET', field: 'emailOrPhone', value: e.target.value })}
                        placeholder="e.g. 1234567890"
                        className={phoneStatus === 'notFound' ? 'border-red-500 focus:border-red-600' : ''}
                    />

                    <div className="absolute top-4 right-3 mt-1.5">
                        {phoneStatus === 'checking' && <Loader2 className="size-5 animate-spin text-gray-400" />}
                        {phoneStatus === 'valid' && <CircleCheck className="size-5 text-[var(--wwf-primary)]" />}
                        {phoneStatus === 'notFound' && <XCircle className="size-5 text-red-600" />}
                    </div>

                    {phoneStatus === 'notFound' && <p className="text-xs font-medium text-red-600">This number is not registered. Please sign up.</p>}
                </div> */}

                <div className="space-y-3">
                    <Label className="text-sm font-medium text-gray-700">Select OTP Method</Label>
                    <RadioGroup
                        value={s.otpMethod}
                        onValueChange={(v) => dispatch({ type: 'SET', field: 'otpMethod', value: v })}
                        className="flex gap-4"
                    >
                        {countryCode === 'IN' && (
                            <div
                                className={`custom-border-slate-200 flex flex-1 cursor-pointer items-center space-x-2 rounded-md p-4 transition-all ${s.otpMethod === 'sms' ? 'custom-border-primary-imp bg-green-50/30' : 'hover:bg-gray-50'}`}
                            >
                                <RadioGroupItem value="sms" id="sms" className="hidden" />
                                <Label htmlFor="sms" className="flex w-full cursor-pointer items-center justify-center gap-3 font-medium">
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
                                    SMS
                                </Label>
                            </div>
                        )}
                        <div
                            className={`custom-border-slate-200 flex flex-1 cursor-pointer items-center space-x-2 rounded-md p-4 transition-all ${s.otpMethod === 'whatsapp' ? 'custom-border-primary-imp bg-green-50/30' : 'hover:bg-gray-50'}`}
                        >
                            <RadioGroupItem value="whatsapp" id="whatsapp" className="hidden" />
                            <Label htmlFor="whatsapp" className="flex w-full cursor-pointer items-center justify-center gap-3 font-medium">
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
                            </Label>
                        </div>
                    </RadioGroup>
                </div>

                <div className="flex flex-col gap-3 pt-4">
                    <Button
                        variant="grn"
                        size="lg2"
                        onClick={() => handleSend(false)}
                        disabled={sendOtp.isPending || phoneStatus !== 'valid'}
                        className="w-full"
                    >
                        {sendOtp.isPending ? 'Sending...' : 'Send OTP'}
                    </Button>
                    <Button variant="outline" onClick={goBack} className="h-12 w-full">
                        Back to Password Login
                    </Button>
                </div>
            </div>
        );
    }

    // --- Sub-Step: Verify OTP ---
    return (
        <div className="animate-in space-y-6 duration-300 fade-in slide-in-from-bottom-2">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold text-gray-900">Verify OTP</h1>
                <p className="text-gray-600">
                    Enter the code sent to <b>{s.emailOrPhone}</b>
                </p>
            </div>

            <OtpInput value={s.otp.join('')} onChange={(v) => dispatch({ type: 'SET', field: 'otp', value: v.split('') })} />

            <div className="flex flex-col gap-3 pt-4 text-left">
                <Button variant="grn" size="lg2" onClick={handleVerify} disabled={verifyAndLogin.isPending} className="w-full">
                    {verifyAndLogin.isPending ? 'Verifying...' : 'Verify & Login'}
                </Button>

                <div className="flex items-center justify-between px-1 text-sm">
                    <button
                        onClick={handleChangeNumber}
                        className="cursor-pointer text-gray-500 underline underline-offset-4 hover:text-[var(--wwf-primary)]"
                    >
                        Change mobile number
                    </button>

                    {timer > 0 ? (
                        <span className="font-medium text-gray-400 italic">Resend in {timer}s</span>
                    ) : (
                        <button
                            onClick={() => handleSend(true)}
                            className="cursor-pointer font-bold text-[var(--wwf-primary)] hover:underline"
                            disabled={sendOtp.isPending}
                        >
                            Resend OTP
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

// --- Specialized OtpInput Component ---
function OtpInput({ value = '', onChange, length = 6 }: { value: string; onChange: (v: string) => void; length?: number }) {
    const inputsRef = useRef<HTMLInputElement[]>([]);
    const safeValue = (value || '').padEnd(length, ' ');

    const handleChange = (digit: string, index: number) => {
        digit = digit.replace(/\D/g, '');
        const chars = safeValue.split('');
        chars[index] = digit || ' ';
        const updated = chars.join('').slice(0, length);
        onChange(updated);
        if (digit && inputsRef.current[index + 1]) inputsRef.current[index + 1].focus();
    };

    const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
        if (e.key === 'Backspace' && (!safeValue[index] || safeValue[index] === ' ') && index > 0) {
            inputsRef.current[index - 1].focus();
        }
    };

    return (
        <div className="flex justify-center gap-2 py-2">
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
                    value={safeValue[i] && safeValue[i] !== ' ' ? safeValue[i] : ''}
                    onChange={(e) => handleChange(e.target.value, i)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                    className="size-12 rounded-md border border-gray-400 text-center text-lg font-bold transition-all outline-none focus:border-[var(--wwf-primary)] focus:ring-1 focus:ring-[var(--wwf-primary)] sm:size-14"
                />
            ))}
        </div>
    );
}
