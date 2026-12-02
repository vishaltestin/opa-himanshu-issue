import { useEffect, useState } from "react";

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="hidden fixed bottom-[200px] transition-all duration-300 right-13 z-50 rounded-full bg-[var(--wwf-primary)] size-14 text-lg md:flex items-center justify-center text-white shadow-lg cursor-pointer hover:scale-105"
      aria-label="Go to top"
    >
      <i className="bi bi-arrow-up"></i>
    </button>
  );
}
