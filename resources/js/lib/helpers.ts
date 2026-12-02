import { useEffect, useState } from "react";

export function getYoutubeThumbnail(
  url: string,
  quality: 'max' | 'high' | 'medium' | 'default' = 'high'
): string | null {
  if (!url) return null;

  const match = url.match(
    /(?:youtube\.com\/(?:.*v=|embed\/|shorts\/)|youtu\.be\/)([^&?/]+)/,
  );

  if (!match) return null;

  const videoId = match[1];

  const qualityMap = {
    max: 'maxresdefault.jpg',
    high: 'hqdefault.jpg',
    medium: 'mqdefault.jpg',
    default: 'default.jpg',
  };

  return `https://img.youtube.com/vi/${videoId}/${qualityMap[quality]}`;
}




/**
 * Demo Likes Hook
 * - Works without backend
 * - Stable likes per item
 * - ID-based (safe)
 * - Easy to replace with real API later
 */
export const useDemoLikes = <T extends { id: number }>(items?: T[]) => {
  const [likesMap, setLikesMap] = useState<Record<number, number>>({});
  const [likedIds, setLikedIds] = useState<Set<number>>(new Set());

  // deterministic "random" likes
  const getInitialLikes = (id: number) => {
    const min = 120;
    const max = 2400;
    return min + (id * 97) % (max - min);
  };

  // initialize likes when data loads
  useEffect(() => {
    if (!items?.length) return;

    const initial: Record<number, number> = {};
    items.forEach(item => {
      initial[item.id] = getInitialLikes(item.id);
    });

    setLikesMap(initial);
  }, [items]);

  const like = (id: number) => {
    setLikesMap(prev => ({
      ...prev,
      [id]: (prev[id] ?? getInitialLikes(id)) + 1,
    }));

    setLikedIds(prev => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  return {
    getLikes: (id: number) => likesMap[id] ?? getInitialLikes(id),
    isLiked: (id: number) => likedIds.has(id),
    like,
  };
};
