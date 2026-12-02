import { useMutation } from "@tanstack/react-query";
import { subscribeApi } from "@/api/subscribeApi";
import { toast } from "sonner";

export const useSubscribe = () => {
  return useMutation({
    mutationFn: subscribeApi,

    onSuccess: (data) => {
      if (data?.success) {
        toast.success(data.message || "Subscribed successfully!");
      } else {
        toast.error(data?.error || "Subscription failed.");
      }
    },

    onError: () => {
      toast.error("Something went wrong. Please try again.");
    },
  });
};
