import axios from '@/lib/api';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';
import { toast } from 'sonner';

const FIRST_ALIAS = 'resource';

// same identity rule as bookmarks
export const makeLikeKey = (second: string, third: string) => `${FIRST_ALIAS}::${second}::${third}`;

export const useLikes = (userId?: number) => {
    const queryClient = useQueryClient();

    // 1️⃣ What THIS user has liked (ONE query)
    const { data: userLikes } = useQuery({
        queryKey: ['liked-by-user', userId],
        enabled: !!userId,
        queryFn: async () => {
            const res = await axios.post('/get-like-by-user-id', {
                user_id: userId,
            });
            return res.data;
        },
    });

    // 2️⃣ Fast lookup: Set<string>
    const likedSet = useMemo<Set<string>>(() => {
        return new Set((userLikes?.Data || []).map((item: any) => makeLikeKey(item.second_alias, item.third_alias)));
    }, [userLikes]);

    // 3️⃣ Get like count PER RESOURCE (cached)
    const getLikeCount = (resourceId: string) =>
        useQuery({
            queryKey: ['like-count', resourceId],
            enabled: !!resourceId,
            queryFn: async () => {
                const res = await axios.post('/get-like', {
                    resource_id: resourceId,
                });
                return Array.isArray(res.data?.Data) ? res.data.Data.length : 0;
            },
            staleTime: 5 * 60 * 1000,
        });

    // 4️⃣ Save like (ONE-WAY, no dislike)
    const saveLike = useMutation({
        mutationFn: async (payload: { user_id: string; resource_id: string; second_alias: string; third_alias: string }) => {
            const res = await axios.post('/save-like', {
                ...payload,
                first_alias: FIRST_ALIAS,
            });
            return res.data;
        },

        // optimistic update
        onMutate: async (variables) => {
            await queryClient.cancelQueries({
                queryKey: ['liked-by-user', userId],
            });

            const previous = queryClient.getQueryData(['liked-by-user', userId]);

            queryClient.setQueryData(['liked-by-user', userId], (old: any) => ({
                ...old,
                Data: [
                    ...(old?.Data || []),
                    {
                        first_alias: FIRST_ALIAS,
                        second_alias: variables.second_alias,
                        third_alias: variables.third_alias,
                    },
                ],
            }));

            // increment count optimistically
            queryClient.setQueryData(['like-count', variables.resource_id], (old: number | undefined) => (old ?? 0) + 1);

            return { previous };
        },

        onError: (_e, _v, ctx) => {
            queryClient.setQueryData(['liked-by-user', userId], ctx?.previous);
            toast.error('Failed to like');
        },

        onSuccess: () => {
            toast.success('Liked');
        },
    });

    return {
        likedSet,
        getLikeCount,
        saveLike,
        makeLikeKey,
    };
};
