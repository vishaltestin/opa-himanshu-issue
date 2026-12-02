import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import useForgotPassword from '@/hooks/useForgetPassword';
import { forgotPasswordSchema, ForgotPasswordSchemaType } from '@/schema/forgetPassword';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, Mail, Phone, ShieldAlert } from 'lucide-react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import Input from './form/input/Input';

type FormValues = {
    contact: 'email' | 'phone';
    emailOrPhone: string;
};

interface StepForgotProps {
    s: any; // your reducer state
    dispatch: React.Dispatch<any>; // your reducer dispatch
    goBack: () => void;
}

const StepForgot: React.FC<StepForgotProps> = ({ s, dispatch, goBack }) => {
    const forgotMutation = useForgotPassword();
    const { executeRecaptcha } = useGoogleReCaptcha();
    const {
        register,
        handleSubmit,
        control,
        watch,
        setError,
        clearErrors,
        reset,
        formState: { errors },
    } = useForm<ForgotPasswordSchemaType>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: { contact: 'email', emailOrPhone: '' },
    });

    const selectedContact = watch('contact');

    const onSubmit = async (data: FormValues) => {
        if (!data.emailOrPhone) {
            toast.error('Please enter your email or phone number.');
            return;
        }

        clearErrors('root');

        if (!executeRecaptcha) {
            setError('root.captcha', {
                type: 'manual',
                message: 'Security check is still loading. Please try again.',
            });
            return;
        }

        try {
            const token = await executeRecaptcha('forgot_password');
            if (!token) throw new Error('reCAPTCHA token empty');

            const payload =
                data.contact === 'phone'
                    ? { user: Number(data.emailOrPhone), 'g-recaptcha-response': token }
                    : { user: data.emailOrPhone, 'g-recaptcha-response': token };

            // Added 'as any' just in case your hook types aren't updated yet
            forgotMutation.mutate(payload as any, {
                onSuccess: (res: any) => {
                    // 1. Check for backend array or string errors
                    if (res.error || res.status === 0) {
                        const errorMsg = Array.isArray(res.error) ? res.error[0] : res.message || res.error;
                        const lowerMsg = String(errorMsg).toLowerCase();

                        // 2. Intercept Captcha errors
                        if (lowerMsg.includes('captcha') || lowerMsg.includes('recaptcha') || lowerMsg.includes('bot')) {
                            setError('root.captcha', {
                                type: 'server',
                                message: 'Security Validation Failed. Please try again.',
                            });
                        } else {
                            toast.error(errorMsg || 'Something went wrong');
                        }
                        return;
                    }

                    toast.success(res.message || 'Reset code sent successfully!');
                    setTimeout(() => goBack(), 2000);
                },
                onError: (err: any) => {
                    // 3. Handle Network/Axios 400 & 422 errors
                    const errorMsg = err?.response?.data?.error?.[0] || err?.response?.data?.message || err?.message || 'Failed to send reset code';
                    const lowerMsg = String(errorMsg).toLowerCase();

                    if (lowerMsg.includes('captcha') || lowerMsg.includes('recaptcha') || lowerMsg.includes('bot')) {
                        setError('root.captcha', {
                            type: 'server',
                            message: 'Security Validation Failed. Please try again.',
                        });
                    } else {
                        toast.error(errorMsg);
                    }
                },
            });
        } catch (error) {
            console.error('reCAPTCHA Error:', error);
            setError('root.captcha', {
                type: 'manual',
                message: 'Unable to verify security check. Please disable strict ad-blockers and try again.',
            });
        }
    };

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">Reset Your Password</h1>
                <p className="text-gray-600">Enter your email or phone number to receive a verification code</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Controller
                    name="contact"
                    control={control}
                    render={({ field }) => (
                        <RadioGroup value={field.value} onValueChange={field.onChange} className="gap-0 space-y-2">
                            <div className="flex items-center space-x-3 rounded-lg border p-4 hover:bg-muted/50">
                                <RadioGroupItem value="email" id="email-option" className="shrink-0" />
                                <div className="flex flex-1 items-center gap-3">
                                    <Mail className="size-4 shrink-0 text-[var(--wwf-primary)] md:size-5" />
                                    <div className="flex flex-col">
                                        <label htmlFor="email-option" className="cursor-pointer font-medium">
                                            Email address
                                        </label>
                                        <p className="text-sm text-muted-foreground">Send reset code to your email</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center space-x-3 rounded-lg border p-4 hover:bg-muted/50">
                                <RadioGroupItem value="phone" id="phone-option" className="shrink-0" />
                                <div className="flex flex-1 items-center gap-3">
                                    <Phone className="size-4 shrink-0 text-[var(--wwf-primary)] md:size-5" />
                                    <div className="flex flex-col">
                                        <label htmlFor="phone-option" className="cursor-pointer font-medium">
                                            Phone number
                                        </label>
                                        <p className="text-sm text-muted-foreground">Send reset code to your phone</p>
                                    </div>
                                </div>
                            </div>
                        </RadioGroup>
                    )}
                />

                <Input
                    autoComplete="off"
                    label={selectedContact === 'email' ? 'Enter your email' : 'Enter your phone'}
                    type={selectedContact === 'email' ? 'email' : 'tel'}
                    maxLength={selectedContact === 'phone' ? 15 : undefined} // limit phone input to 10 digits
                    inputMode={selectedContact === 'phone' ? 'numeric' : undefined} // numeric keyboard on mobile
                    pattern={selectedContact === 'phone' ? '[0-9]*' : undefined} // only digits
                    {...register('emailOrPhone', {
                        required: 'This field is required',
                        pattern:
                            selectedContact === 'email'
                                ? { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' }
                                : { value: /^[0-9]{5,15}$/, message: 'Phone number must be between 5 and 15 digits' },
                    })}
                    containerClassName="mb-4"
                />
                {errors.emailOrPhone && <p className="text-sm text-red-500">{errors.emailOrPhone.message}</p>}

                {errors.root?.captcha && (
                    <div className="flex items-center rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                        <ShieldAlert className="me-2 size-4 flex-shrink-0" />
                        {errors.root.captcha.message}
                    </div>
                )}

                <div className="flex justify-between gap-4">
                    <Button type="button" variant="outline" size="lg2" className="font-wwf text-xl" onClick={goBack}>
                        <ArrowLeft className="mt-1 size-5" /> Back
                    </Button>
                    <Button type="submit" variant="grn" size="lg2" disabled={forgotMutation.isPending || !executeRecaptcha}>
                        {forgotMutation.isPending ? 'Sending...' : 'Send reset code'}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default StepForgot;
