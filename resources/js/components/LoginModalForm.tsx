import { Eye, EyeOff, Mail, Phone } from 'lucide-react';
import { JSX, useEffect, useReducer } from 'react';

import { Button } from '@/components/ui/button';

import { useLoginModal } from '@/hooks/useLoginModal';
import { loginSchema, LoginSchemaType } from '@/schema/loginSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { useForm } from 'react-hook-form';
import Input from './form/input/Input';
import StepForgot from './stepForget';
import StepOtpLogin from './StepOtpLogin';
import { encryptPayload } from '@/lib/encryption';
import StepOtpLoginModal from './StepOtpLoginModal';

// ---------- Types ----------
type Step = 'login' | 'forgot' | 'otp';
type Contact = 'email' | 'phone';
type OtpMethod = 'sms' | 'whatsapp';
type InputType = 'email' | 'phone' | 'unknown';

interface State {
    step: Step;
    emailOrPhone: string;
    password: string;
    contact: Contact;
    otpMethod: OtpMethod;
    countryCode: string;
    newPassword: string;
    confirmPassword: string;
    otp: string[];
    show: { password: boolean; newPass: boolean; confirm: boolean };
    inputType: InputType;
    loading: boolean;
}

// ---------- Reducer ----------
type Action = { type: 'SET'; field: keyof State; value: any } | { type: 'STEP'; step: Step } | { type: 'TOGGLE'; field: keyof State['show'] };

const initialState: State = {
    step: 'login',
    emailOrPhone: '',
    password: '',
    contact: 'email',
    otpMethod: 'sms',
    countryCode: '',
    newPassword: '',
    confirmPassword: '',
    otp: Array(6).fill(''),
    show: { password: false, newPass: false, confirm: false },
    inputType: 'unknown',
    loading: false,
};

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case 'SET':
            return { ...state, [action.field]: action.value };
        case 'STEP':
            return { ...state, step: action.step };
        case 'TOGGLE':
            return {
                ...state,
                show: { ...state.show, [action.field]: !state.show[action.field] },
            };
        default:
            return state;
    }
}

// ---------- Component ----------
export default function LoginModalForm() {
    const { executeRecaptcha } = useGoogleReCaptcha();
    const [s, dispatch] = useReducer(reducer, initialState);

    const loginFormMutation = useLoginModal();

    const {
        register,
        handleSubmit,
        setError,
        clearErrors,
        formState: { errors },
    } = useForm<LoginSchemaType>({
        resolver: zodResolver(loginSchema),
    });

    // Detect input type
    useEffect(() => {
        const detect = (v: string): InputType => {
            if (!v.trim()) return 'unknown';
            if (v.includes('@')) return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'email' : 'unknown';
            return /^\+?\d[\d\s-]{2,}$/.test(v) ? 'phone' : 'unknown';
        };
        dispatch({ type: 'SET', field: 'inputType', value: detect(s.emailOrPhone) });
    }, [s.emailOrPhone]);

    // ----- Handlers -----
    const onSubmit = async (data: LoginSchemaType) => {
        clearErrors('root');

        if (!executeRecaptcha) {
            console.warn('reCAPTCHA has not loaded yet.');
            setError('root.captcha', {
                type: 'manual',
                message: 'Security check is still loading. Please wait a moment and try again.',
            });
            return;
        }

        try {
            const token = await executeRecaptcha('login');

            const encryptedPassword = await encryptPayload(data.password);

            if (!token) {
                throw new Error('reCAPTCHA token generation returned empty.');
            }

            loginFormMutation.mutate(
                {
                    userid: data.userid,
                    password: encryptedPassword,
                    'g-recaptcha-response': token,
                },
                {
                    onSuccess: (responseData) => {
                        if (responseData?.error && Array.isArray(responseData.error)) {
                            // Broadened search to catch various security failure messages
                            const isCaptchaError = responseData.error.some((msg: string) => {
                                const lowerMsg = msg.toLowerCase();
                                return lowerMsg.includes('recaptcha') || lowerMsg.includes('captcha') || lowerMsg.includes('bot');
                            });

                            if (isCaptchaError) {
                                setError('root.captcha', {
                                    type: 'server',
                                    message: 'Security Validation Failed. Please try again.',
                                });
                                return; // Stop execution so we don't process a success state
                            }
                        }
                    },
                    onError: (error: any) => {
                        // 6. Handle 500s or Network/CORS failures
                        console.error('Server/Network Error:', error);
                        setError('root.server', {
                            type: 'server',
                            message: 'A network error occurred. Please try again later.',
                        });
                    },
                },
            );
        } catch (error) {
            // 7. Catch client-side reCAPTCHA execution failures (often caused by strict ad-blockers)
            console.error('Failed to execute reCAPTCHA:', error);
            setError('root.captcha', {
                type: 'manual',
                message: 'Unable to verify security check. If you are using a strict ad-blocker, please disable it for this site.',
            });
        }
    };

    const goBack = () => {
        const map: Record<Step, Step> = {
            forgot: 'login',
            otp: 'login',
            login: 'login',
        };
        dispatch({ type: 'STEP', step: map[s.step] });
    };

    // ----- UI helpers -----
    const icon =
        s.inputType === 'email' ? (
            <Mail className="mb-4 size-5 text-muted-foreground" />
        ) : s.inputType === 'phone' ? (
            <Phone className="mb-4 size-5 text-muted-foreground" />
        ) : null;
    const placeholder = s.inputType === 'email' ? 'Enter your email' : s.inputType === 'phone' ? 'Enter your phone' : 'Email or phone';

    // ---------- Renderers ----------
    const StepLogin = (
        <div className="space-y-6">
            <div className="space-y-2">
                <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">Welcome Back!</h1>
                <p className="text-gray-600">Please enter log in details below</p>
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex">
                    <div className="relative flex-1">
                        <Input
                            autoComplete="off"
                            label={placeholder}
                            {...register('userid')}
                            className="border-green-200 focus:border-green-400"
                            required
                        />
                        {errors.userid && <p className="text-sm text-red-500 mb-6">{errors.userid.message}</p>}
                        {/* {icon && <div className="absolute top-1/2 right-3 -translate-y-1/2">{icon}</div>} */}
                    </div>
                </div>

                <div className="relative">
                    <Input autoComplete="off" label="Password" type={s.show.password ? 'text' : 'password'} {...register('password')} required />
                    {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
                    <button
                        type="button"
                        onClick={() => dispatch({ type: 'TOGGLE', field: 'password' })}
                        className="absolute top-6 right-3 -translate-y-1/2 cursor-pointer text-muted-foreground transition-colors hover:text-black md:top-8"
                    >
                        {s.show.password ? <EyeOff className="size-4 md:size-5" /> : <Eye className="size-4 md:size-5" />}
                    </button>
                </div>

                {errors.root?.captcha && (
                    <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                        <i className="bi bi-shield-exclamation me-2"></i>
                        {errors.root.captcha.message}
                    </div>
                )}

                <div className="mb-2 text-right">
                    {/* <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            id="remember"
                            className="h-4 w-4"
                        />
                        <label htmlFor="remember" className="text-sm text-gray-700">
                            Remember me
                        </label>
                    </div> */}

                    <button
                        type="button"
                        className="cursor-pointer text-sm transition-colors hover:text-[var(--wwf-primary)]"
                        onClick={() => dispatch({ type: 'STEP', step: 'forgot' })}
                    >
                        Forgot Password?
                    </button>
                </div>

                {/* <Button type="submit" variant="grn" size="lg2" className='px-10' disabled={loginFormMutation.isPending}>
                    {loginFormMutation.isPending ? "Logging in..." : "Login"}
                </Button> */}
                <div className="flex flex-col gap-4 pt-2">
                    <Button type="submit" variant="grn" size="lg2" className="px-10 text-[1.3rem]" disabled={loginFormMutation.isPending}>
                        {loginFormMutation.isPending ? 'Logging in...' : 'Login'}
                    </Button>

                    <div className="relative flex items-center">
                        <div className="h-px w-full flex-grow border-t bg-gray-300"></div>
                        <span className="mx-4 flex-shrink text-sm text-gray-400">OR</span>
                        <div className="h-px w-full flex-grow border-t bg-gray-300"></div>
                    </div>

                    <Button
                        type="button"
                        variant="outline"
                        size="lg2"
                        className="font-wwf text-[1.2rem]"
                        onClick={() => dispatch({ type: 'STEP', step: 'otp' })}
                    >
                        Login with OTP
                    </Button>
                </div>
            </form>
        </div>
    );

    const steps: Record<Step, JSX.Element> = {
        login: StepLogin,
        forgot: <StepForgot s={s} dispatch={dispatch} goBack={goBack} />,
        otp: <StepOtpLoginModal s={s} dispatch={dispatch} goBack={goBack} />,
    };

    return <div className="mx-auto w-full max-w-lg">{steps[s.step]}</div>;
}
