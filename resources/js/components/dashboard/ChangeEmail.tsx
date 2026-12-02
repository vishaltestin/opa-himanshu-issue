import { getUser } from '@/api/authAPi';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useVerifyOtp } from '@/hooks/useAuth';
import axios from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import { useMutation } from '@tanstack/react-query';
import { ArrowLeft, CircleCheck, Loader2, Mail, ShieldAlert, XCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { toast } from 'sonner';

type Step = 1 | 2;

export default function ChangeEmailCard() {
    const { user, setAuth } = useAuthStore();
    if (!user) return null;

    const currentEmail = user.email;
    const currentMobile = user.mobile; // REQUIRED

    const [step, setStep] = useState<Step>(1);
    const [newEmail, setNewEmail] = useState('');
    const [otp, setOtp] = useState('');

    const [captchaError, setCaptchaError] = useState<string | null>(null); // Added local error state
    const { executeRecaptcha } = useGoogleReCaptcha(); // Extract hook

    const { mutate: verifyOtp, isPending: isVerifyLoading } = useVerifyOtp();

    const [emailStatus, setEmailStatus] = useState<'idle' | 'checking' | 'valid' | 'taken'>('idle');

    /* ---------------- CHECK EMAIL ---------------- */

    useEffect(() => {
        if (!newEmail || !newEmail.includes('@')) {
            setEmailStatus('idle');
            return;
        }

        const timer = setTimeout(async () => {
            try {
                setEmailStatus('checking');
                const res = await axios.post('/check-email', {
                    email: newEmail,
                });

                if (res.data?.success === true) {
                    setEmailStatus('valid');
                } else {
                    setEmailStatus('taken');
                }
            } catch {
                setEmailStatus('taken');
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [newEmail]);

    /* ---------------- SEND OTP TO CURRENT MOBILE ---------------- */

    const sendOtpMutation = useMutation({
        mutationFn: async ({ token }: { token: string }) => {
            return axios.post('/sms-otp-login-email', {
                mobile: currentMobile,
                email: currentEmail,
                'g-recaptcha-response': token,
            });
        },
        onSuccess: (res: any) => {
            if (res?.data.error) {
                toast.error(res?.data.message);
            }
            toast.success(res?.data.message);
            setStep(2);
        },
        onError: (err: any) => {
            const errorMsg = err?.response?.data?.error?.[0] || err?.message || 'Failed to send OTP';
            if (errorMsg.toLowerCase().includes('recaptcha') || errorMsg.toLowerCase().includes('captcha')) {
                setCaptchaError('Security Validation Failed. Please try again.');
            } else {
                console.log(err)
                toast.error(err?.response?.data?.message);
            }
        },
    });

    const handleSendOtp = async () => {
        if (!currentMobile) {
            toast.error('Mobile number not found');
            return;
        }

        setCaptchaError(null);
        if (!executeRecaptcha) {
            setCaptchaError('Security check is still loading. Please try again.');
            return;
        }

        try {
            const token = await executeRecaptcha('otp');
            if (!token) throw new Error('Token missing');

            sendOtpMutation.mutate({ token });
        } catch (error) {
            setCaptchaError('Unable to verify security check. Please disable ad-blockers.');
        }
    };

    /* ---------------- CHANGE EMAIL ---------------- */

    const changeEmailMutation = useMutation({
        mutationFn: async ({ token }: { token: string }) => {
            return axios.post('/email-change', {
                email: newEmail,
                'g-recaptcha-response': token,
            });
        },
        onSuccess: async (res) => {
            if (res.data?.status !== 1) {
                toast.error('Failed to update email');
                return;
            }

            const userRes = await getUser();

            const normalizedUser = {
                id: userRes.user.id,
                wwf_id: userRes.register?.id,
                email: userRes.user.email,
                mobile: userRes.register.mobile,
                first_name: userRes.user.first_name,
                last_name: userRes.user.last_name,
                avatar: userRes.register?.avatar || null,
                status: userRes.user.status,
                last_login: userRes.user.last_login,
                created_at: userRes.user.created_at,
                updated_at: userRes.user.updated_at,
            };

            setAuth(normalizedUser, userRes.role);

            toast.success(res.data.message || 'Email updated');

            setNewEmail('');
            setOtp('');
            setStep(1);
        },
        onError: (err: any) => {
            const errorMsg = err?.response?.data?.error?.[0] || err?.message || 'Failed to update email';
            if (errorMsg.toLowerCase().includes('recaptcha') || errorMsg.toLowerCase().includes('captcha')) {
                setCaptchaError('Security Validation Failed. Please try again.');
            } else {
                toast.error(errorMsg);
            }
        },
    });

    // const handleVerifyAndUpdate = () => {
    //     if (otp.length !== 6) {
    //         toast.error("Please enter valid OTP");
    //         return;
    //     }

    //     changeEmailMutation.mutate();
    // };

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

            // Assuming verifyOtp forwards all extra payload keys to your backend api
            verifyOtp(
                {
                    email: user.email,
                    mobile: currentMobile,
                    otp: Number(otp),
                    'g-recaptcha-response': token,
                } as any,
                {
                    onSuccess: (res: any) => {
                        if (res?.success) {
                            changeEmailMutation.mutate({ token });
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
                    <Mail className="h-5 w-5" />
                    Change Email Address
                </CardTitle>
            </CardHeader>

            <CardContent className="px-4 md:px-6">
                {/* ---------------- STEP 1 ---------------- */}
                {step === 1 && (
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-medium">Current Email</label>
                            <input value={currentEmail} disabled className="h-16 w-full rounded-md border border-gray-300 bg-gray-200 px-4" />
                        </div>

                        <div className="relative space-y-2">
                            <label className="block text-sm font-medium">New Email</label>
                            <input
                                value={newEmail}
                                onChange={(e) => setNewEmail(e.target.value)}
                                className="h-16 w-full rounded-md border border-gray-400 px-4 pr-10"
                                placeholder="Enter new email address"
                            />

                            {emailStatus === 'checking' && <Loader2 className="absolute top-12.5 right-3 size-5 animate-spin" />}

                            {emailStatus === 'valid' && <CircleCheck className="absolute top-12.5 right-3 size-5 text-[var(--wwf-primary)]" />}

                            {emailStatus === 'taken' && <XCircle className="absolute top-12.5 right-3 size-5 text-red-600" />}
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
                            disabled={emailStatus !== 'valid' || sendOtpMutation.isPending || !executeRecaptcha}
                            onClick={handleSendOtp}
                        >
                            {sendOtpMutation.isPending ? 'Sending OTP...' : 'Send OTP'}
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
                                size="lg2"
                                onClick={() => {
                                    setOtp('');
                                    setCaptchaError(null);
                                    setStep(1);
                                }}
                                className="font-wwf text-xl"
                            >
                                <ArrowLeft className="mt-1 size-5" />
                                Back
                            </Button>

                            <Button
                                variant="orgOutline"
                                size="lg2"
                                disabled={otp.length !== 6 || changeEmailMutation.isPending || !executeRecaptcha}
                                onClick={handleVerifyAndUpdate}
                            >
                                {changeEmailMutation.isPending ? 'Updating...' : 'Verify & Update'}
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
