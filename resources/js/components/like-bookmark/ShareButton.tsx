import { useState, useRef, useEffect } from "react";
import { Instagram, Facebook, Share2, X } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type ShareButtonProps = {
  url: string;
  text?: string;
  title?: string;
  className?: string;
};

export function ShareButton({
  url,
  text = "",
  title = "",
  className,
}: ShareButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(title);

  const shareLinks = {
    whatsapp: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied! Paste it in Instagram");
      window.open("https://www.instagram.com/", "_blank");
      setIsOpen(false);
    } catch {
      toast.error("Unable to copy link");
    }
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const btnClasses = "size-7 md:size-10 rounded-full text-white flex items-center justify-center hover:scale-105 transition-all active:scale-95 shadow-md";

  return (
    <div className="relative inline-block" ref={menuRef}>
      {/* Main Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center custom-border-slate-200 gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-[var(--wwf-primary)] cursor-pointer text-white rounded-full hover:bg-[var(--wwf-primary)]/90 transition-colors shadow-lg",
          className
        )}
      >
        {isOpen ? <X className="size-4" /> : <Share2 className="size-4" />}
        <span className="text-sm font-medium">Share</span>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 flex items-center gap-3 p-1.5 md:p-3 bg-white border border-gray-100 rounded-md md:rounded-2xl shadow-xl animate-in fade-in zoom-in slide-in-from-bottom-2 duration-200">
          {/* WhatsApp */}
          <a
            href={shareLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(btnClasses, "bg-[#25D366]")}
            aria-label="Share on WhatsApp"
            onClick={() => setIsOpen(false)}
          >
             <svg width="20" height="20" viewBox="0 0 512 512" fill="currentColor" className="size-4 md:size-5 object-contain">
                <path d="M435.922 74.352C387.824 26.434 323.84.027 255.742 0 187.797 0 123.711 26.383 75.297 74.29 26.797 122.276.063 186.05 0 253.628v.125c.008 40.902 10.754 82.164 31.152 119.828L.7 512l140.012-31.848c35.46 17.871 75.027 27.293 114.934 27.309h.101c67.934 0 132.02-26.387 180.441-74.297 48.543-48.027 75.29-111.719 75.32-179.34.02-67.144-26.82-130.883-75.585-179.472zM255.742 467.5h-.09c-35.832-.016-71.336-9.012-102.668-26.023l-6.62-3.594-93.102 21.176 20.222-91.907-3.898-6.722C50.203 327.004 39.96 290.105 39.96 253.71c.074-117.8 96.863-213.75 215.773-213.75 57.446.024 111.422 22.294 151.985 62.7 41.176 41.031 63.844 94.711 63.824 151.153-.047 117.828-96.856 213.687-215.8 213.687zm0 0" />
                <path d="M186.152 141.863h-11.21c-3.903 0-10.239 1.461-15.598 7.293-5.364 5.836-20.477 19.942-20.477 48.63s20.965 56.405 23.887 60.3c2.926 3.89 40.469 64.64 99.93 88.012 49.418 19.422 59.476 15.558 70.199 14.586 10.726-.97 34.613-14.102 39.488-27.715s4.875-25.285 3.414-27.723c-1.465-2.43-5.367-3.887-11.215-6.8-5.851-2.919-34.523-17.262-39.886-19.212-5.364-1.941-9.262-2.914-13.164 2.926-3.903 5.828-15.391 19.313-18.805 23.203-3.41 3.895-6.824 4.383-12.676 1.465-5.852-2.926-24.5-9.191-46.848-29.05-17.394-15.458-29.464-35.169-32.879-41.005-3.41-5.832-.363-8.988 2.57-11.898 2.63-2.61 6.18-6.18 9.106-9.582 2.922-3.406 3.754-5.836 5.707-9.727 1.95-3.89.973-7.296-.488-10.21-1.465-2.919-12.691-31.75-17.895-43.282h.004c-4.382-9.71-8.996-10.039-13.164-10.21zm0 0" />
             </svg>
          </a>

          {/* Facebook */}
          <a
            href={shareLinks.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(btnClasses, "bg-[#1877F2]")}
            aria-label="Share on Facebook"
            onClick={() => setIsOpen(false)}
          >
            <Facebook className="size-4 md:size-5" />
          </a>

          {/* Instagram */}
          <button
            onClick={copyToClipboard}
            className={cn(btnClasses, "bg-gradient-to-tr cursor-pointer from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]")}
            aria-label="Share on Instagram"
          >
            <Instagram className="size-4 md:size-5" />
          </button>

          {/* Small Arrow Pointer */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-white" />
        </div>
      )}
    </div>
  );
}