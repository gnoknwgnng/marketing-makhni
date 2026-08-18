import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    const resetScroll = async () => {
      try {
        const gsap = (await import("gsap")).default;
        const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;
        const ScrollSmootherMod = await import("gsap/ScrollSmoother");
        const ScrollSmoother = ScrollSmootherMod.default as unknown as {
          get: () => {
            scrollTo?: (target: number | string | Element, smooth?: boolean) => void;
            scrollTop?: (value?: number) => void;
          } | null;
        };

        const smoother = ScrollSmoother?.get ? ScrollSmoother.get() : null;
        if (smoother) {
          if (typeof smoother.scrollTo === "function") {
            smoother.scrollTo(0, false);
          } else if (typeof smoother.scrollTop === "function") {
            smoother.scrollTop(0);
          }
        }
        ScrollTrigger.refresh();
      } catch {
        // ignore if gsap plugins are not ready
      }
    };

    void resetScroll();
  }, [pathname]);

  return null;
}
