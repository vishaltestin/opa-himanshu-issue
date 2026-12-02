import { getUser } from '@/api/authAPi';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCheckMobile, useSmsOtp, useVerifyOtp, useWhatsappOtp } from '@/hooks/useAuth';
import axios from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import { useMutation } from '@tanstack/react-query';
import { ArrowLeft, CircleCheck, Loader2, Phone, ShieldAlert, XCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { toast } from 'sonner';
import { CountryCodes } from '@/lib/country';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { cn } from '@/lib/utils';

type Step = 1 | 2;

export default function ChangePhoneCard() {
    const { user, setAuth } = useAuthStore();

    const currentPhone = user?.mobile ?? '';

    const [step, setStep] = useState<Step>(1);
    const [newPhone, setNewPhone] = useState('');
    const [otp, setOtp] = useState('');

    const [countryCode, setCountryCode] = useState('IN');
    const [method, setMethod] = useState<'phone' | 'whatsapp'>('phone');

    useEffect(() => {
        if (countryCode === 'IN') {
            setMethod('phone');
        } else {
            setMethod('whatsapp');
        }
    }, [countryCode]);

    const [captchaError, setCaptchaError] = useState<string | null>(null); // Added local error state
    const { executeRecaptcha } = useGoogleReCaptcha(); // Extract hook

    const { mutate: verifyOtp, isPending: isVerifyLoading } = useVerifyOtp();

    const [phoneStatus, setPhoneStatus] = useState<'idle' | 'checking' | 'valid' | 'taken'>('idle');

    /* ---------------- CHECK MOBILE ---------------- */

    const { mutateAsync: checkMobileAsync } = useCheckMobile();

    useEffect(() => {
        if (newPhone.length < 5) {
            setPhoneStatus('idle');
            return;
        }

        const timer = setTimeout(async () => {
            try {
                setPhoneStatus('checking');
                const res = await checkMobileAsync(newPhone);

                if (res?.success === true) {
                    setPhoneStatus('valid');
                } else {
                    setPhoneStatus('taken');
                }
            } catch {
                setPhoneStatus('taken');
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [newPhone, checkMobileAsync]);

    /* ---------------- SEND OTP ---------------- */

    const { mutate: sendSms, isPending: isSmsLoading } = useSmsOtp();
    const { mutate: sendWhatsapp, isPending: isWhatsappLoading } = useWhatsappOtp();

    const handleSendOtp = async () => {
        if (!user?.email) {
            toast.error('User email not found');
            return;
        }

        setCaptchaError(null);
        if (!executeRecaptcha) {
            setCaptchaError('Security check is still loading. Please try again.');
            return;
        }

        try {
            const token = await executeRecaptcha('otp');

            const actualDialCode = CountryCodes.find((c) => c.code === countryCode)?.dial_code || '91';

            const payload = {
                mobile: newPhone,
                email: user.email,
                country_code: actualDialCode,
                'g-recaptcha-response': token,
            };

            const onSuccess = () => setStep(2);
            const onError = (err: any) => {
                const errorMsg = err?.response?.data?.error?.[0] || err?.message || 'Failed to send OTP';
                if (errorMsg.toLowerCase().includes('recaptcha') || errorMsg.toLowerCase().includes('captcha')) {
                    setCaptchaError('Security Validation Failed. Please try again.');
                }
            };

            // sendSms(
            //     {
            //         mobile: newPhone,
            //         email: user.email,
            //         country_code: actualDialCode,
            //         'g-recaptcha-response': token,
            //     } as any,
            //     {
            //         onSuccess: () => {
            //             setStep(2);
            //         },
            //         onError: (err: any) => {
            //             const errorMsg = err?.response?.data?.error?.[0] || err?.message || 'Failed to send OTP';
            //             const errorMsgNew = err?.message;
            //             if (errorMsg.toLowerCase().includes('recaptcha') || errorMsg.toLowerCase().includes('captcha')) {
            //                 setCaptchaError('Security Validation Failed. Please try again.');
            //             }
            //         },
            //     },
            // );
            if (method === 'phone') {
                sendSms(payload as any, { onSuccess, onError });
            } else {
                sendWhatsapp(payload as any, { onSuccess, onError });
            }

        } catch (error) {
            setCaptchaError('Unable to verify security check. Please disable ad-blockers.');
        }
    };

    /* ---------------- CHANGE PHONE ---------------- */

    const changePhoneMutation = useMutation({
        mutationFn: async ({ token }: { token: string }) => {
            const actualDialCode = CountryCodes.find((c) => c.code === countryCode)?.dial_code || '91';

            return axios.post('/phone-change', {
                mobile: newPhone,
                country_code: actualDialCode,
                'g-recaptcha-response': token,
            });
        },
        onSuccess: async (res) => {
            if (res.data?.status !== 1) {
                toast.error('Failed to update phone');
                return;
            }

            const userRes = await getUser();

            const normalizedUser = {
                id: userRes.user.id,
                wwf_id: userRes.register?.id,
                email: userRes.user.email,
                mobile: userRes.register?.mobile,
                first_name: userRes.user.first_name,
                last_name: userRes.user.last_name,
                avatar: userRes.register?.avatar || null,
                status: userRes.user.status,
                last_login: userRes.user.last_login,
                created_at: userRes.user.created_at,
                updated_at: userRes.user.updated_at,
            };

            setAuth(normalizedUser, userRes.role);

            toast.success(res.data.message || 'Phone updated');

            setOtp('');
            setNewPhone('');
            setCaptchaError(null);
            setStep(1);
        },
        onError: (err: any) => {
            const errorMsg = err?.response?.data?.error?.[0] || err?.message || 'Failed to update phone';
            if (errorMsg.toLowerCase().includes('recaptcha') || errorMsg.toLowerCase().includes('captcha')) {
                setCaptchaError('Security Validation Failed. Please try again.');
            } else {
                toast.error(errorMsg);
            }
        },
    });

    const handleVerifyAndUpdate = async () => {
        if (otp.length !== 6) {
            toast.error('Please enter valid OTP');
            return;
        }

        setCaptchaError(null);
        if (!executeRecaptcha) {
            setCaptchaError('Security check is still loading. Please try again.');
            return;
        }

        try {
            const token = await executeRecaptcha('otp');

            verifyOtp(
                {
                    email: user?.email,
                    mobile: newPhone,
                    otp: Number(otp),
                    'g-recaptcha-response': token,
                } as any,
                {
                    onSuccess: (res: any) => {
                        if (res?.success) {
                            changePhoneMutation.mutate({ token });
                        } else {
                            toast.error(res?.message || 'Invalid or expired OTP');
                        }
                    },
                    onError: () => {
                        toast.error('OTP verification failed');
                    },
                },
            );
        } catch (error) {
            setCaptchaError('Unable to verify security check. Please disable ad-blockers.');
        }
    };

    /* ================================================= */

    return (
        <Card className="border-gray-400 bg-gray-100">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    Change Phone Number
                </CardTitle>
            </CardHeader>

            <CardContent className="px-4 md:px-6">
                {/* ---------------- STEP 1 ---------------- */}
                {step === 1 && (
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-medium">Current Phone</label>
                            <input value={currentPhone} disabled className="h-16 w-full rounded-md border border-gray-300 bg-gray-200 px-4" />
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-medium">New Phone</label>

                            <div className="flex">
                                {/* Country Code Dropdown */}
                                <Select value={countryCode} onValueChange={setCountryCode}>
                                    <SelectTrigger className="!h-16 rounded-l-md rounded-r-none border-r-0 border-gray-400 bg-white md:w-28">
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

                                {/* Phone Input */}
                                <div className="relative flex-1">
                                    <input
                                        value={newPhone}
                                        onChange={(e) => setNewPhone(e.target.value.replace(/\D/g, ''))}
                                        maxLength={15}
                                        className="h-16 w-full rounded-md rounded-l-none border border-gray-400 px-4 pr-10 focus:border-[var(--wwf-primary)]"
                                        placeholder="Enter new mobile number"
                                    />

                                    {phoneStatus === 'checking' && <Loader2 className="absolute top-5.5 right-3 size-5 animate-spin" />}
                                    {phoneStatus === 'valid' && <CircleCheck className="absolute top-5.5 right-3 size-5 text-[var(--wwf-primary)]" />}
                                    {phoneStatus === 'taken' && <XCircle className="absolute top-5.5 right-3 size-5 text-red-600" />}
                                </div>
                            </div>
                        </div>

                        {captchaError && (
                            <div className="flex items-center rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                                <ShieldAlert className="me-2 size-4 flex-shrink-0" />
                                <span>{captchaError}</span>
                            </div>
                        )}

                        <Button
                            variant="orgOutline"
                            size="lg2"
                            disabled={newPhone.length < 7 || phoneStatus !== 'valid' || isSmsLoading || isWhatsappLoading || !executeRecaptcha}
                            onClick={handleSendOtp}
                        >
                            {isSmsLoading || isWhatsappLoading ? 'Sending OTP...' : 'Send OTP'}
                        </Button>
                    </div>
                )}

                {/* ---------------- STEP 2 ---------------- */}
                {step === 2 && (
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <h2 className="text-xl font-bold text-gray-900">Verify OTP</h2>
                            <p className="text-sm text-gray-500">
                                Enter the 6-digit OTP sent to your registered mobile number to confirm this change.
                            </p>
                        </div>
                        <OtpInput value={otp} onChange={setOtp} length={6} />

                        {captchaError && (
                            <div className="flex items-center rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                                <ShieldAlert className="me-2 size-4 flex-shrink-0" />
                                <span>{captchaError}</span>
                            </div>
                        )}

                        <div className="flex w-full justify-between gap-3">
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setOtp('');
                                    setCaptchaError(null);
                                    setStep(1);
                                }}
                                size="lg2"
                                className="font-wwf text-xl"
                            >
                                <ArrowLeft className="mt-1 size-5" />
                                Back
                            </Button>

                            <Button
                                variant="orgOutline"
                                size="lg2"
                                disabled={otp.length !== 6 || changePhoneMutation.isPending || !executeRecaptcha}
                                onClick={handleVerifyAndUpdate}
                            >
                                {changePhoneMutation.isPending ? 'Updating...' : 'Verify & Update'}
                            </Button>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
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
                    className="size-13 rounded-md border border-gray-400 text-center text-lg focus:border-[var(--wwf-primary)] focus:shadow-md"
                />
            ))}
        </div>
    );
}
