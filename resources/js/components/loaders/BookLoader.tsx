import React from 'react';
export const BookLoader = () => {
  // Shared SVG path for the book pages
  const pagePath = "M90,0 L90,120 L11,120 C4.92486775,120 0,115.075132 0,109 L0,11 C0,4.92486775 4.92486775,0 11,0 L90,0 Z M71.5,81 L18.5,81 C17.1192881,81 16,82.1192881 16,83.5 C16,84.8254834 17.0315359,85.9100387 18.3356243,85.9946823 L18.5,86 L71.5,86 C72.8807119,86 74,84.8807119 74,83.5 C74,82.1745166 72.9684641,81.0899613 71.6643757,81.0053177 L71.5,81 Z M71.5,57 L18.5,57 C17.1192881,57 16,58.1192881 16,59.5 C16,60.8254834 17.0315359,61.9100387 18.3356243,61.9946823 L18.5,62 L71.5,62 C72.8807119,62 74,60.8807119 74,59.5 C74,58.1192881 72.8807119,57 71.5,57 Z M71.5,33 L18.5,33 C17.1192881,33 16,34.1192881 16,35.5 C16,36.8254834 17.0315359,37.9100387 18.3356243,37.9946823 L18.5,38 L71.5,38 C72.8807119,38 74,36.8807119 74,35.5 C74,34.1192881 72.8807119,33 71.5,33 Z";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-zinc-950">
      <style>{`
        @keyframes page-2 {
          0% { transform: rotateY(180deg); opacity: 0; }
          20% { opacity: 1; }
          35%, 100% { opacity: 0; }
          50%, 100% { transform: rotateY(0deg); }
        }
        @keyframes page-3 {
          15% { transform: rotateY(180deg); opacity: 0; }
          35% { opacity: 1; }
          50%, 100% { opacity: 0; }
          65%, 100% { transform: rotateY(0deg); }
        }
        @keyframes page-4 {
          30% { transform: rotateY(180deg); opacity: 0; }
          50% { opacity: 1; }
          65%, 100% { opacity: 0; }
          80%, 100% { transform: rotateY(0deg); }
        }
        @keyframes page-5 {
          45% { transform: rotateY(180deg); opacity: 0; }
          65% { opacity: 1; }
          80%, 100% { opacity: 0; }
          95%, 100% { transform: rotateY(0deg); }
        }

        .animate-page-2 { animation: page-2 3s ease infinite; }
        .animate-page-3 { animation: page-3 3s ease infinite; }
        .animate-page-4 { animation: page-4 3s ease infinite; }
        .animate-page-5 { animation: page-5 3s ease infinite; }
      `}</style>

      <div className="relative w-[200px] h-[140px]">
        {/* Dynamic Shadows */}
        <div className="absolute bottom-2 left-1 w-[120px] h-4 bg-[rgba(39,94,254,0.28)] blur-md -rotate-[6deg] z-0" />
        <div className="absolute bottom-2 right-1 w-[120px] h-4 bg-[rgba(39,94,254,0.28)] blur-md rotate-[6deg] z-0" />

        {/* Book Container */}
        <div className="w-full h-full rounded-[13px] relative z-10 [perspective:600px] shadow-[0_4px_6px_rgba(39,94,254,0.28)] bg-gradient-to-br from-[#23C4F8] to-[#275EFE] overflow-hidden">
          <ul className="m-0 p-0 list-none relative w-full h-full">
            {/* Page 1 (Static Cover) */}
            <li className="absolute top-[10px] left-[10px] origin-[100%_50%] text-white/30 rotate-y-0 opacity-100">
              <svg className="w-[90px] h-[120px] block" fill="currentColor" viewBox="0 0 90 120">
                <path d={pagePath} />
              </svg>
            </li>

            {/* Animated Page 2 */}
            <li className="absolute top-[10px] left-[10px] origin-[100%_50%] text-white/50 opacity-0 -rotate-y-180 animate-page-2">
              <svg className="w-[90px] h-[120px] block" fill="currentColor" viewBox="0 0 90 120">
                <path d={pagePath} />
              </svg>
            </li>

            {/* Animated Page 3 */}
            <li className="absolute top-[10px] left-[10px] origin-[100%_50%] text-white/50 opacity-0 -rotate-y-180 animate-page-3">
              <svg className="w-[90px] h-[120px] block" fill="currentColor" viewBox="0 0 90 120">
                <path d={pagePath} />
              </svg>
            </li>

            {/* Animated Page 4 */}
            <li className="absolute top-[10px] left-[10px] origin-[100%_50%] text-white/50 opacity-0 -rotate-y-180 animate-page-4">
              <svg className="w-[90px] h-[120px] block" fill="currentColor" viewBox="0 0 90 120">
                <path d={pagePath} />
              </svg>
            </li>

            {/* Animated Page 5 */}
            <li className="absolute top-[10px] left-[10px] origin-[100%_50%] text-white/50 opacity-0 -rotate-y-180 animate-page-5">
              <svg className="w-[90px] h-[120px] block" fill="currentColor" viewBox="0 0 90 120">
                <path d={pagePath} />
              </svg>
            </li>

            {/* Last Page (Static Base) */}
            <li className="absolute top-[10px] right-[10px] text-white/30 rotate-180 opacity-100">
              <svg className="w-[90px] h-[120px] block" fill="currentColor" viewBox="0 0 90 120">
                <path d={pagePath} />
              </svg>
            </li>
          </ul>
        </div>

        {/* Loading Text */}
        <span className="block mt-6 text-center text-[#6C7486] font-medium tracking-wide animate-pulse">
          Loading...
        </span>
      </div>
    </div>
  );
};

export default function App() {
  return <BookLoader />;
}