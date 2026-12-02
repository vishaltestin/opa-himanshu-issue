import {
    contentApi,
    contentByAliasApi,
    contentByCategoryApi,
    contentByIdApi,
    eventApi,
    eventDetailApi,
    lessonApi,
    quizApi,
    resourceApi,
    resourceByAliasApi,
    resourceByIdApi,
    topicApi,
} from '@/api/contentApi';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';

export const useContent = (alias: string, previewToken?: string | null) => {
    return useQuery({
        queryKey: ['content', alias, previewToken],
        queryFn: () => contentApi({ alias, preview_token: previewToken }),
        enabled: !!alias,
        staleTime: 1000 * 60 * 5,
    });
};

export const useContentById = (id: string) => {
    return useQuery({
        queryKey: ['content', 'id', id],
        queryFn: () => contentByIdApi({ id }),
        staleTime: 1000 * 60 * 5,
    });
};

export const useContentByAlias = (alias: string) => {
    return useQuery({
        queryKey: ['content', 'alias', alias],
        queryFn: () => contentByAliasApi({ alias }),
        staleTime: 1000 * 60 * 5,
    });
};

export const useContentByCategory = (category_id: string) => {
    return useQuery({
        queryKey: ['content', 'category', category_id],
        queryFn: () => contentByCategoryApi({ category_id }),
        staleTime: 1000 * 60 * 5,
    });
};

// export const useResource = (category_id: string) => {
//   return useQuery({
//     queryKey: ['resource', category_id],
//     queryFn: () => resourceApi({ category_id }),
//     enabled: !!category_id,
//     staleTime: 1000 * 60 * 5,
//   })
// }
export const useResource = (category_id: string) => {
    return useInfiniteQuery({
        queryKey: ['resource', category_id],
        // Explicitly type pageParam as number
        queryFn: ({ pageParam }: { pageParam: number }) => resourceApi({ category_id, page: pageParam }),
        enabled: !!category_id,
        staleTime: 1000 * 60 * 5,
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            // Use the pagination object from your backend response
            const { pagination } = lastPage;
            return pagination.has_more ? pagination.current_page + 1 : undefined;
        },
    });
};

export const useResourceById = (id: string) => {
    return useQuery({
        queryKey: ['resource', 'id', id],
        queryFn: () => resourceByIdApi({ id }),
        staleTime: 1000 * 60 * 5,
    });
};

export const useResourceByAlias = (alias: string, previewToken?: string | null) => {
    return useQuery({
        queryKey: ['resource', 'alias', alias],
        queryFn: () => resourceByAliasApi({ alias, preview_token: previewToken }),
        staleTime: 1000 * 60 * 5,
    });
};

export const useEvent = () => {
    return useQuery({
        queryKey: ['event'],
        queryFn: () => eventApi(),
        staleTime: 1000 * 60 * 5,
    });
};

export const useEventDetail = (id: string) => {
    return useQuery({
        queryKey: ['event', id], // simpler + correct
        queryFn: () => eventDetailApi({ id }),
        enabled: !!id,
        staleTime: 1000 * 60 * 5,
    });
};

export const useLesson = (category: string) => {
    return useQuery({
        queryKey: ['lesson', category],
        queryFn: () => lessonApi({ category }),
        enabled: !!category,
        staleTime: 1000 * 60 * 5,
    });
};

export const useTopic = (category: string, lesson_id: string) => {
    return useQuery({
        queryKey: ['topic', category, lesson_id],
        queryFn: () => topicApi({ category, lesson_id }),
        enabled: !!category,
        staleTime: 1000 * 60 * 5,
    });
};

export const useQuiz = (category: string, lesson_id: string) => {
    return useQuery({
        queryKey: ['quiz', category, lesson_id],
        queryFn: () => quizApi({ category, lesson_id }),
        enabled: !!category,
        staleTime: 1000 * 60 * 5,
    });
};
