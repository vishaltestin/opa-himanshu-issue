import React from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type LikeButtonProps = {
  isLiked: boolean;
  likes: number;
  onLike: () => void;
  onClick?: (e: React.MouseEvent) => void; // Added for explicit event handling
  className?: string;
};

export const LikeButton = React.memo(({
  isLiked,
  likes,
  onLike,
  onClick,
  className,
}: LikeButtonProps) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onClick) {
      onClick(e);
    } else {
      onLike();
    }
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={handleClick}
      className={cn(
        "gap-2 transition-colors cursor-pointer text-black",
        className
      )}
      aria-disabled={isLiked}
    >
      <Heart
        className={cn(
          "h-4 w-4 transition-all",
          isLiked
            ? "fill-red-500 stroke-red-500 scale-110"
            : "stroke-gray-700"
        )}
      />
      <span className="text-sm font-medium">{likes}</span>
    </Button>
  );
});