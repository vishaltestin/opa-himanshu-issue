import { useEffect } from "react";
import axios from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/store/authStore";

export const useCurrentUser = () => {
  const logout = useAuthStore((s) => s.logout);

  const { data } = useQuery({
    queryKey: ["current-user"],
    queryFn: async () => {
      const res = await axios.get("/get-user");
      return res.data;
    },
    retry: false,                 
    refetchOnWindowFocus: false, 
  });

  useEffect(() => {
    if (data?.error) {
      logout();
    }
  }, [data, logout]);

};
