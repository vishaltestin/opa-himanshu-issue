import { useMutation } from "@tanstack/react-query";
import { changeModeApi } from "@/api/authAPi";
import { useAuthStore } from "@/store/authStore";
import { router } from "@inertiajs/react";
import { toast } from "sonner";

export const useChangeMode = () => {
  const { setMode } = useAuthStore();

  return useMutation({
    mutationFn: (mode: "student" | "teacher") => changeModeApi(mode),

    onSuccess: (data, variables) => {
      // 1. Update the UI state immediately
      const newMode = variables; // 'student' or 'teacher'
      setMode(newMode);

      toast.success(`Welcome to ${newMode} Mode! ${newMode === 'teacher' ? 'Inspire, Teach, and Lead.' : 'Explore, Learn, and Grow.'}`);

      // console.log("CHANGE MODE SUCCESS:", data);

      // 2. Redirect logic based on the new mode
      if (newMode === 'teacher') {
         router.visit('/teacher');
      } else {
         router.visit('/');
      }
    },

    onError: (error) => {
      console.error("CHANGE MODE ERROR:", error);

      toast.error("Failed to switch mode.");
    },
  });
};