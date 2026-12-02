import { decryptData, encryptData } from '@/lib/cryptoStorage';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
    id: number;
    wwf_id: number;
    email: string;
    mobile: string;
    first_name: string;
    last_name: string | null;
    avatar: string | null;
    status: number;
    last_login: string | undefined;
    created_at: string | undefined;
    updated_at: string | undefined;
}

export type UserRole = 'student' | 'teacher' | 'citizen';
export type ActiveMode = 'student' | 'teacher';

const resolveActiveMode = (role: UserRole): ActiveMode => {
    return role === 'teacher' ? 'teacher' : 'student';
};

interface AuthState {
    user: User | null;
    role: UserRole | null;
    activeMode: ActiveMode | null;
    _hasHydrated: boolean;
    isAuthenticated: boolean;
    // Actions
    setAuth: (user: User, role: UserRole, mode?: ActiveMode) => void;
    setMode: (mode: ActiveMode) => void;
    setHasHydrated: (state: boolean) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            role: null,
            activeMode: null,
            isAuthenticated: false,
            _hasHydrated: false,

            setHasHydrated: (state) => set({ _hasHydrated: state }),

            setAuth: (user, role, mode) =>
                set({
                    user,
                    role,
                    activeMode: mode ?? resolveActiveMode(role),
                    isAuthenticated: true,
                }),

            setMode: (mode) => set({ activeMode: mode }),

            logout: () => {
                // Clear state
                set({ user: null, role: null, activeMode: null, isAuthenticated: false });
            },
        }),
        {
            name: 'auth-storage-v1',
            // 👈 This callback runs once the storage.getItem (decryption) is done
            onRehydrateStorage: () => (state) => {
                if (state) {
                    state.setHasHydrated(true);
                }
            },
            storage: {
                getItem: async (name: string) => {
                    const stored = localStorage.getItem(name);
                    if (!stored) return null;
                    try {
                        return await decryptData(stored); // Async decryption happens here
                    } catch (error) {
                        return null;
                    }
                },
                setItem: async (name: string, value: any) => {
                    const encrypted = await encryptData(value);
                    localStorage.setItem(name, encrypted);
                },
                removeItem: (name: string) => localStorage.removeItem(name),
            },
        },
    ),
);
