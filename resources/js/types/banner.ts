export type BannerType =
  | "Home"
  | "Slider"
  | "MobileSlider"
  | "AboutSlider"
  | "EventSlider"
  | "Other";

export type BannerFormat = "Video" | "Image";

export interface Banner {
  id: number;
  name: string;
  introtext: string | null;
  banner_formate: BannerFormat;
  type: string;
  video: string | undefined;
  file: string | undefined;
  icon: string | null;
  link: string | undefined;
  status: string;
}


export interface BannerResponse {
  status: number;
  error: string | null;
  BannerData: Banner[];
}
