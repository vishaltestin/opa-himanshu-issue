import { getUser } from '@/api/authAPi';
import { useAuthStore, User, UserRole } from '@/store/authStore';
import { router } from '@inertiajs/react';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import axios from '@/lib/api';

export const useOtpLoginModal = () => {
    const setAuth = useAuthStore((state) => state.setAuth);

    // Mutation to send the OTP (SMS or WhatsApp)
    const sendOtp = useMutation({
        mutationFn: async ({ mobile, method, 'g-recaptcha-response': recaptchaToken }: { mobile: string; method: 'sms' | 'whatsapp'; 'g-recaptcha-response': string; }) => {
            const endpoint = method === 'sms' ? '/sms-otp-login' : '/whatsapp-otp-login';
            const { data } = await axios.post(endpoint, { mobile, 'g-recaptcha-response': recaptchaToken });
            return data;
        },
    });

    // Mutation to verify and log in
    const verifyAndLogin = useMutation({
        mutationFn: async ({ mobile, otp, 'g-recaptcha-response': recaptchaToken }: { mobile: string; otp: string; 'g-recaptcha-response': string; }) => {
            const { data } = await axios.post('/otpcheckandlogin', { mobile, otp, 'g-recaptcha-response': recaptchaToken });
            return data;
        },
        onSuccess: async (data) => {
            // Data check based on your provided PHP controller response
            if (data?.success) {
                try {
                    const userRes = await getUser(); // Fetch user profile

                    if (userRes?.success) {
                        const normalizedUser: User = {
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
                            updated_at: userRes.user.updated_at
                        };

                        const role = userRes.role as UserRole;
                        setAuth(normalizedUser, role); //
                        toast.success(data?.message || 'Login successful.');
                        // router.visit(`/${role}-dashboard`);
                    }
                } catch (error) {
                    toast.error('Session started, but profile fetch failed.');
                }
            } else {
                toast.error(data?.message || 'Invalid OTP.');
            }
        },
    });

    return { sendOtp, verifyAndLogin };
};