import { getUser } from '@/api/authAPi';
import { loginApi } from '@/api/loginApi';
import { useAuthStore, User, UserRole } from '@/store/authStore';
import { router } from '@inertiajs/react';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

export const useLoginModal = () => {
    const setAuth = useAuthStore((state) => state.setAuth);

    return useMutation({
        mutationFn: loginApi,
        onSuccess: async (data) => {
            if (data?.error) {
                if (Array.isArray(data.error)) {
                    const isCaptcha = data.error.some((msg: string) => msg.toLowerCase().includes('recaptcha'));
                    if (!isCaptcha && data.error.length > 0) {
                        toast.error(data.error[0]); 
                    }
                } else if (data?.message) {
                    toast.error(data.message);
                }
                return; 
            }
            if (!data?.success) {
                toast.error(data?.message);
                return;
            }

            try {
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
                        updated_at: userRes.user.updated_at
                    };

                    const role = userRes.role as UserRole;

                    // Update store
                    setAuth(normalizedUser, role);
                    
                    toast.success(data?.message || 'Login successful.');
                    // router.visit(`/${role}-dashboard`);
                } else {
                    toast.error(userRes?.message || 'Could not fetch user.');
                }
            } catch (error) {
                console.error("Profile Fetch Error:", error);
                toast.error('A server error occurred during login.');
            }
        },
        onError: (err: any) => {
            toast.error(err?.response?.data?.message || 'Login failed.');
        },
    });
};