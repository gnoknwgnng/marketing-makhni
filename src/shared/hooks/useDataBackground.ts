import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Applies data-background URLs as inline background-image on the client.
 * Re-runs on every route change (after the new route's DOM has painted) so
 * backgrounds also appear after client-side navigation, not only on reload.
 */
export function useDataBackground() {
  const { pathname } = useLocation();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const elements = document.querySelectorAll<HTMLElement>("[data-background]");
      elements.forEach((element) => {
        const bgUrl = element.getAttribute("data-background");
        if (!bgUrl) return;
        const value = `url(${bgUrl})`;
        if (element.style.backgroundImage === value || element.style.backgroundImage === `url("${bgUrl}")`) return;
        element.style.backgroundImage = value;
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);
}
