import axios from '@/lib/api';
import { BannerResponse, BannerType } from "@/types/banner";


export const getBannersByType = async (
  type: BannerType
): Promise<BannerResponse> => {
  const { data } = await axios.post("/bannerbytype", { type });
  return data;
};
