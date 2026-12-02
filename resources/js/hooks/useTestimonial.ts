import { useQuery } from '@tanstack/react-query';
import { TestimonialResponse } from '@/types/testimonial';
import { getTestimonials } from '@/api/testimonialApi';

export const useTestimonials = () => {
  return useQuery<TestimonialResponse>({
    queryKey: ['testimonials'],
    queryFn: getTestimonials,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
};
