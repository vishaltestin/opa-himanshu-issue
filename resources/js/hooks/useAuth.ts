import { checkEmail, checkMobile, getUser, logoutUser, sendSmsOtp, sendWhatsappOtp, signup, verifyOtp } from '@/api/authAPi';
import { useAuthStore, User, UserRole } from '@/store/authStore';
import { SendOtpPayload, SignupPayload, VerifyOtpPayload } from '@/types/auth';
import { router } from '@inertiajs/react';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

const mutationOptions = {
    onError: (error: any) => {
        toast.error(error?.response?.data?.message || 'Something went wrong!');
    },
    onSuccess: (data: any) => {
        toast.success(data.message || 'Success!');
    },
};

// SMS OTP
export const useSmsOtp = () =>
    useMutation({
        mutationFn: (payload: SendOtpPayload) => sendSmsOtp(payload),
        ...mutationOptions,
    });

// WhatsApp OTP
export const useWhatsappOtp = () =>
    useMutation({
        mutationFn: (payload: SendOtpPayload) => sendWhatsappOtp(payload),
        ...mutationOptions,
    });

// Verify OTP
export const useVerifyOtp = () =>
    useMutation({
        mutationFn: (payload: VerifyOtpPayload) => verifyOtp(payload),
    });

// Signup
// export const useSignup = () =>
//     useMutation({
//         mutationFn: (payload: SignupPayload) => signup(payload),
// });

export const useSignup = () => {
    const setAuth = useAuthStore((state) => state.setAuth);

    return useMutation({
        mutationFn: (payload: SignupPayload) => signup(payload),
        onSuccess: async (data) => {
            if (data?.error) {
                if (Array.isArray(data.error)) {
                    const isCaptcha = data.error.some((msg: string) => msg.toLowerCase().includes('recaptcha'));
                    if (!isCaptcha && data.error.length > 0) {
                        toast.error(data.error[0]); 
                    }
                } else if (data?.message) {
                    toast.error(data.error[0] || 'Signup failed');
                }
                return; 
            }
            // 1. Check if signup was actually successful
            // if (data?.error) {
            //     toast.error(data.error[0] || 'Signup failed');
            //     return;
            // }

            try {
                // 2. Since the session is started, fetch the user profile immediately
                const userRes = await getUser();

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
                        updated_at: userRes.user.updated_at,
                    };

                    const role = userRes.role as UserRole;

                    // 3. Update the global auth store
                    setAuth(normalizedUser, role);

                    toast.success('Account created and logged in!');

                    // 4. Redirect to the specific dashboard based on role
                    router.visit(`/${role}-dashboard`);
                } else {
                    // Fallback: If profile fetch fails, go to login
                    router.visit('/login');
                }
            } catch (error) {
                console.error('Post-signup login error:', error);
                router.visit('/login');
            }
        },
    });
};


export const useSignupChildSafeguard = () => {
    const setAuth = useAuthStore((state) => state.setAuth);

    return useMutation({
        mutationFn: (payload: SignupPayload) => signup(payload),
        onSuccess: async (data) => {
            if (data?.error) {
                if (Array.isArray(data.error)) {
                    const isCaptcha = data.error.some((msg: string) => msg.toLowerCase().includes('recaptcha'));
                    if (!isCaptcha && data.error.length > 0) {
                        toast.error(data.error[0]); 
                    }
                } else if (data?.message) {
                    toast.error(data.error[0] || 'Signup failed');
                }
                return; 
            }
            // 1. Check if signup was actually successful
            // if (data?.error) {
            //     toast.error(data.error[0] || 'Signup failed');
            //     return;
            // }

            try {
                // 2. Since the session is started, fetch the user profile immediately
                const userRes = await getUser();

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
                        updated_at: userRes.user.updated_at,
                    };

                    const role = userRes.role as UserRole;

                    // 3. Update the global auth store
                    setAuth(normalizedUser, role);

                    toast.success('Account created and logged in!');

                    // 4. Redirect to the specific dashboard based on role
                    router.visit(`/learn-for-nature/child-safeguarding-policy`);
                } else {
                    // Fallback: If profile fetch fails, go to login
                    router.visit('/login');
                }
            } catch (error) {
                console.error('Post-signup login error:', error);
                router.visit('/login');
            }
        },
    });
};

export const useLogout = () => {
    return useMutation({
        mutationFn: logoutUser,
        onSuccess: (res: any) => {
            if (res?.error) {
                toast.error(res.message);
            } else {
                toast.success(res.message);
                router.visit('/');
            }
        },
        onError: (err: any) => {
            toast.error('Something went wrong!');
        },
    });
};

export const useCheckEmail = () =>
    useMutation({
        mutationFn: (email: string) => checkEmail(email),
    });

export const useCheckMobile = () =>
    useMutation({
        mutationFn: (mobile: string) => checkMobile(mobile),
    });
