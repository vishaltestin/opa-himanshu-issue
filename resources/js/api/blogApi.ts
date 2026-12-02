import axios from '@/lib/api';
// import axios from 'axios';
import { BlogListResponse } from '@/types/blog';

export const getBlogListing = async (): Promise<BlogListResponse> => {
  const { data } = await axios.get('/blog');

  if (data?.status !== 1) {
    throw new Error('Failed to load blogs');
  }

  return data;
};
