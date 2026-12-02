import { useQuery } from '@tanstack/react-query';
import { getBlogListing } from '@/api/blogApi';
import { BlogListResponse } from '@/types/blog';

export const useBlogListing = () => {
  return useQuery<BlogListResponse>({
    queryKey: ['blog-listing'],
    queryFn: getBlogListing,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
