import { ForgotPasswordPayload } from '@/types/auth';
import { useMutation } from '@tanstack/react-query';
import axios from '@/lib/api';
import { toast } from 'sonner';

// const useForgotPassword = () => {
//   return useMutation(
//     {
//       mutationFn: async (payload: ForgotPasswordPayload) => {
//         const response = await axios.post(
//           '/forgot-password',
//           payload
//         );
//         return response.data;
//       },
//       onSuccess: () => {
//         toast.success(data.message || 'Reset code sent successfully.');
//       },
//       onError: (error: any) => {
//         toast.error(error?.response?.data?.message || 'Failed to send reset code.');
//       },
//     }
//   );
// };

const useForgotPassword = () => {
  return useMutation({
    mutationFn: async (payload: ForgotPasswordPayload) => {
      const response = await axios.post('/forgot-password', payload);
      return response.data; // ⬅️ this becomes "data" inside onSuccess
    },

    // onSuccess: (data) => {
    //   toast.success(data?.message || 'Reset code sent successfully.');
    // },

    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to send reset code.');
    },
  });
};


export default useForgotPassword;
