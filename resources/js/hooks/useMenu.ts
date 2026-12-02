import { getFooterMenu, getMenu, getOtherMenu, getSubMenu } from '@/api/menuApi';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/api'

// export const useMenu = (role: 'student' | 'teacher') => {
//     return useQuery({
//         queryKey: ['menu', role],
//         queryFn: getMenu,
//         staleTime: Infinity,
//     });
// };

// hooks/useMenu.ts
export const useMenu = (mode: 'student' | 'teacher') => {
    return useQuery({
        queryKey: ['navigation', 'menu', mode],
        queryFn: async () => {
            // Using the new GET route we defined in api.php
            const { data } = await axios.get(`/navigation-menu?mode=${mode}`);
            return data.data; // Return the 'data' array from your JSON response
        },
        staleTime: 1000 * 60 * 60, // 1 hour (Keeps menu instant on page changes)
        gcTime: 1000 * 60 * 60 * 24, // Keep in cache for 24 hours
    });
};

export const useSubMenu = (id: string) => {
    return useQuery({
        queryKey: ['resource', 'id', id],
        queryFn: () => getSubMenu({ id }),
        staleTime: 1000 * 60 * 5,
    });
};

export const useOtherMenu = () => {
    return useQuery({
        queryKey: ['othermenu'],
        queryFn: getOtherMenu,
        staleTime: Infinity,
    });
};

export const useFooterMenu = () => {
    return useQuery({
        queryKey: ['footermenu'],
        queryFn: getFooterMenu,
        staleTime: Infinity,
    });
};
