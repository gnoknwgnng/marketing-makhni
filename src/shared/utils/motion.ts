/** True when the visitor asked the OS/browser to reduce motion. Safe to call during SSR/prerender. */
export const reducedMotion = (): boolean =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
