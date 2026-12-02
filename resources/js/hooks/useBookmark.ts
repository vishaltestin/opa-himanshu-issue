import { useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "@/lib/api";
import { toast } from "sonner";

const FIRST_ALIAS = "resource";

export const makeBookmarkKey = (
  second: string,
  third: string
) => `${FIRST_ALIAS}::${second}::${third}`;

export const useBookmarks = (userId?: number) => {
  const queryClient = useQueryClient();

  // 1️⃣ Fetch all bookmarks (ONCE)
  const { data } = useQuery({
    queryKey: ["saved-resources", userId],
    enabled: !!userId,
    queryFn: async () => {
      const res = await axios.post("/get-my-saved-resource", {
        user_id: userId,
      });
      return res.data;
    },
  });

  // 2️⃣ Build O(1) lookup set
  const bookmarkedSet = useMemo<Set<string>>(() => {
    return new Set(
      (data?.Data || []).map((item: any) =>
        makeBookmarkKey(item.second_alias, item.third_alias)
      )
    );
  }, [data]);

  // 3️⃣ Save bookmark (optimistic)
  const saveBookmark = useMutation({
    mutationFn: async (payload: {
      user_id: string;
      resource_id: string;
      second_alias: string;
      third_alias: string;
    }) => {
      const res = await axios.post("/save-for-later-resource", {
        ...payload,
        first_alias: FIRST_ALIAS,
      });
      return res.data;
    },

    onMutate: async (variables) => {
      await queryClient.cancelQueries({
        queryKey: ["saved-resources", userId],
      });

      const previousData = queryClient.getQueryData([
        "saved-resources",
        userId,
      ]);

      queryClient.setQueryData(
        ["saved-resources", userId],
        (old: any) => ({
          ...old,
          Data: [
            ...(old?.Data || []),
            {
              first_alias: FIRST_ALIAS,
              second_alias: variables.second_alias,
              third_alias: variables.third_alias,
            },
          ],
        })
      );

      return { previousData };
    },

    onError: (_e, _v, ctx) => {
      queryClient.setQueryData(
        ["saved-resources", userId],
        ctx?.previousData
      );
      toast.error("Failed to save bookmark");
    },

    onSuccess: (data) => {
      toast.success(data?.message || "Saved to bookmarks");
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["saved-resources", userId],
      });
    },
  });

  return {
    bookmarkedSet,
    saveBookmark,
    makeBookmarkKey,
  };
};
