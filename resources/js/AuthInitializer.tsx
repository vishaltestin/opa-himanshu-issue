import { useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import { getUser } from "@/api/authAPi";

export default function AuthInitializer() {
    const { setAuth, logout, activeMode } = useAuthStore();

    useEffect(() => {
        const init = async () => {
            try {
                const res = await getUser();

                if (res?.success) {
                    setAuth(res.user, res.role, res.register, activeMode || res.role);
                } else {
                    logout();
                }
            } catch {
                logout();
            }
        };

        init();
    }, []);

    return null;
}
