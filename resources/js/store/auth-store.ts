import { create } from "zustand";
import { jwtDecode } from "jwt-decode";

type DecodedToken = {
    exp: number;
};

type AuthState = {
    token: string | null;
    setToken: (tok: string) => void;
    clearToken: () => void;
};

function isTokenExpired(token: string) {
    try {
        const decoded = jwtDecode<DecodedToken>(token);
        return decoded.exp * 1000 < Date.now();
    } catch {
        return true;
    }
}

export const useAuthStore = create<AuthState>((set) => {
    let token: string | null = null;

    if (typeof window !== "undefined") {
        const stored = localStorage.getItem("token");
        if (stored && !isTokenExpired(stored)) {
            token = stored;
        } else {
            localStorage.removeItem("token");
        }
    }

    return {
        token,
        setToken: (tok) => {
            localStorage.setItem("token", tok);
            set({ token: tok });
        },
        clearToken: () => {
            localStorage.removeItem("token");
            set({ token: null });
        },
    };
});