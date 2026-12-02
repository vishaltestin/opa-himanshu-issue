import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchLanguagesAPI, changeLanguageAPI } from '@/api/languageApi';

// Fetch Hook
export const useLanguages = () => {
  return useQuery({
    queryKey: ['languages'],
    queryFn: fetchLanguagesAPI,
    staleTime: 1000 * 60 * 60 * 24, 
    retry: 1, 
  });
};

// Change Language Mutation Hook (NEW)
export const useChangeLanguage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: changeLanguageAPI,
    
    onSuccess: (data) => {
      // console.log("Language changed successfully to:", data.code);
      // Optional: If your app fetches content based on session language, 
      // you might want to invalidate queries or reload the page.
      // queryClient.invalidateQueries({ queryKey: ['some-content-query'] });
    },
    
    onError: (error) => {
      console.error("Failed to change language:", error);
    }
  });
};