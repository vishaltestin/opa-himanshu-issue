import { create } from "zustand";

interface RecommendationPopupState {
  isOpen: boolean;
  hasShown: boolean;

  open: () => void;
  close: () => void;
  markAsShown: () => void;
}

export const useRecommendationPopup = create<RecommendationPopupState>(
  (set) => ({
    isOpen: false,
    hasShown: false,

    open: () => set({ isOpen: true }),

    close: () => set({ isOpen: false }),

    markAsShown: () => set({ hasShown: true }),
  })
);
