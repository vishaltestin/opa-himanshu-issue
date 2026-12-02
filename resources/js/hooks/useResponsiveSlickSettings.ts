// hooks/useResponsiveSlickSettings.ts
import { useEffect, useState, useMemo } from "react";
import type { Settings } from "react-slick";

interface Breakpoints {
  desktop: Settings;
  tablet: Settings;
  mobile: Settings;
}

export function useResponsiveSlickSettings(
  base?: Partial<Settings>,
  breakpoints?: Partial<Breakpoints>
) {
  const [settings, setSettings] = useState<Settings | null>(null);

  // Memoize objects to prevent infinite loops
  const memoBase = useMemo(() => base || {}, [JSON.stringify(base)]);
  const memoBreakpoints = useMemo(() => breakpoints || {}, [JSON.stringify(breakpoints)]);

  const calculateSettings = () => {
    const width = typeof window !== "undefined" ? window.innerWidth : 1024;

    const defaultBreakpoints: Breakpoints = {
      desktop: { slidesToShow: 3 },
      tablet: { slidesToShow: 2 },
      mobile: { slidesToShow: 1 },
    };

    const mergedBreakpoints = { ...defaultBreakpoints, ...memoBreakpoints };

    const initial =
      width < 640
        ? mergedBreakpoints.mobile
        : width < 1024
        ? mergedBreakpoints.tablet
        : mergedBreakpoints.desktop;

    const responsive: Settings["responsive"] = [
      { breakpoint: 1024, settings: mergedBreakpoints.tablet },
      { breakpoint: 640, settings: mergedBreakpoints.mobile },
    ];

    setSettings({
      dots: false,
      infinite: true,
      speed: 600,
      arrows: true,
      slidesToScroll: 1,
      ...memoBase,
      ...initial,
      responsive,
    });
  };

  // Run once on mount
  useEffect(() => {
    calculateSettings();

    // Optional: Recalculate after small delay to fix SSR hydration mobile bug
    const timer = setTimeout(calculateSettings, 50);
    return () => clearTimeout(timer);
  }, [memoBase, memoBreakpoints]);

  return settings ?? {
    dots: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
}
