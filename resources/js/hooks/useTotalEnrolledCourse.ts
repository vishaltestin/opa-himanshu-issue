import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/api';

export interface EnrolledCourse {
  menu_id: number;
  title: string;
  alias: string;
  imgdata: string;
  lessons?: any[];
  total_lessons?: number;
  enroll_date?: string;
}

interface UseEnrolledCoursesResult {
  courses: EnrolledCourse[];
  totalEnroll: number;
  isLoading: boolean;
  isFetched: boolean;
}

export function useEnrolledCourses(
  userId?: number,
  enabled = true
): UseEnrolledCoursesResult {
  const query = useQuery({
    queryKey: ['total-enroll-to-course', userId],
    queryFn: async () => {
      const res = await axios.post('/total-enroll-to-course', {
        user_id: userId,
      });

      const raw = res.data ?? {};

      return {
        courses: Array.isArray(raw.course) ? raw.course : [],
        totalEnroll:
          typeof raw.total_enroll === 'number'
            ? raw.total_enroll
            : Array.isArray(raw.course)
            ? raw.course.length
            : 0,
      };
    },
    enabled: enabled && !!userId,
  });

  return {
    courses: query.data?.courses ?? [],
    totalEnroll: query.data?.totalEnroll ?? 0,
    isLoading: query.isLoading,
    isFetched: query.isFetched,
  };
}
