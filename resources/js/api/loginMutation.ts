import { useAuthStore } from "@/store/auth-store";
import { useMutation } from "@tanstack/react-query";
// import axios from "axios";
import axios from "@/lib/api";

export function useLoginMutation() {
    const setToken = useAuthStore((state) => state.setToken);

    return useMutation({
        mutationFn: async () => {
            const { data } = await axios.post("/auth/login");
            return data.token;
        },
        onSuccess: (token) => {
            setToken(token);
        },
    });
}