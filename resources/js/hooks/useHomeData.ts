import { useQuery } from '@tanstack/react-query';
import axios from "@/lib/api";

export const useHomeData = () => {
    const { data, isLoading, isError } = useQuery({
        queryKey: ['home'],
        queryFn: () => axios.get('/home-data').then(res => res.data),
        staleTime: 1000 * 60 * 60,
    });

    return {
        homeBanners: data?.banners || [],
        courseMenus: data?.courses || [],
        expandingCards: data?.resources || [],
        pageContent: data?.content || {},
        isLoading,
        isError
    };
};