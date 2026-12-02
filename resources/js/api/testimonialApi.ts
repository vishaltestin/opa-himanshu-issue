import axios from '@/lib/api';
// import axios from 'axios';

import { TestimonialResponse } from '@/types/testimonial';

export const getTestimonials = async (): Promise<TestimonialResponse> => {
  const { data } = await axios.get(
    '/testimonial'
  );

  if (data?.status !== 1) {
    throw new Error('Failed to load testimonials');
  }

  return data;
};
