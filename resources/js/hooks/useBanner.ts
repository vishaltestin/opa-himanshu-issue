import { useQuery } from "@tanstack/react-query";
import { getBannersByType } from "@/api/bannerApi";
import { BannerType } from "@/types/banner";

export const useBanners = (type: BannerType) => {
  return useQuery({
    queryKey: ["banners", type],
    queryFn: () => getBannersByType(type),
    select: (res) => res.BannerData,
    staleTime: 5 * 60 * 1000, // cache 5 minutes
  });
};