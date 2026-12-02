import React from "react";
import { Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";

type BookmarkButtonProps = {
  isBookmarked: boolean;
  onBookmark: () => void;
  onClick?: (e: React.MouseEvent) => void; // Added for explicit event handling
  className?: string;
};

export const BookmarkButton = React.memo(({
  isBookmarked,
  onBookmark,
  onClick,
  className,
}: BookmarkButtonProps) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onClick) {
      onClick(e);
    } else {
      onBookmark();
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "size-8 rounded-md flex items-center justify-center transition-all",
        isBookmarked
          ? "bg-[var(--wwf-secondry)] text-white"
          : "bg-white/80 hover:bg-[var(--wwf-secondry)] hover:text-white",
        className
      )}
    >
      <Bookmark
        className={cn("h-4 w-4", isBookmarked && "fill-current")}
      />
    </button>
  );
});