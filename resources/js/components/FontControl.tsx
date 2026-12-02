import { useState, useEffect } from "react";

export default function FontControl() {
  const [fontSize, setFontSize] = useState(100);

  // Apply font size changes to the root HTML element
  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}%`;

    // If you have slick slider in your project:
    // setTimeout(() => {
    //   window.$(".slick-slider")?.slick("setPosition");
    // }, 100);
  }, [fontSize]);

  const increaseFont = () => {
    setFontSize((prev) => Math.min(prev + 10, 150));
  };

  const decreaseFont = () => {
    setFontSize((prev) => Math.max(prev - 10, 100));
  };

  const resetFont = () => {
    setFontSize(100);
  };

  return (
    <div className="font-control flex justify-center items-center size-9.5 rounded-sm text-center custom-border-gay-500">
      {/* Trigger */}
      <button className="font-trigger h-full">
        A<span style={{ fontSize: "10px" }}>A</span>
      </button>

      {/* Options */}
      <div className="font-options">
        <button onClick={decreaseFont} className="font-btn select-none">
          A -
        </button>
        <button onClick={resetFont} className="font-btn select-none">
          A
        </button>
        <button onClick={increaseFont} className="font-btn select-none">
          A +
        </button>
      </div>
    </div>
  );
}
