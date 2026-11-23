import { type RefObject, useEffect } from "react";

const FOCUSABLE =
  'a[href], area[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';

function focusableIn(panel: HTMLElement): HTMLElement[] {
  return Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => !el.closest("[inert]") && el.getClientRects().length > 0,
  );
}

/**
 * Focus handling for a modal panel (sidebar, hamburger menu, search popup).
 * On open: remembers the focused element and moves focus into the panel.
 * While open: Tab and Shift+Tab cycle inside the panel.
 * On close: focus goes back to where it was before the panel opened.
 */
export default function useDialogFocus(
  open: boolean,
  panelRef: RefObject<HTMLElement | null>,
  initialFocusRef?: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;

    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    // The panels fade in with CSS (visibility/opacity transitions), so focus can
    // fail until the panel is visible: retry for a while, and again whenever a
    // transition inside the panel ends (covers slow devices and long fades).
    let tries = 0;
    let retry = 0;
    const focusInside = () => panel.contains(document.activeElement);
    const tryFocus = () => {
      window.clearTimeout(retry);
      if (focusInside()) return;
      const target = initialFocusRef?.current ?? focusableIn(panel)[0];
      if (target) target.focus({ preventScroll: true });
      if (!focusInside() && tries++ < 40) retry = window.setTimeout(tryFocus, 50);
    };
    const frame = window.requestAnimationFrame(tryFocus);
    // Only until focus first lands inside: later transitions (hover effects)
    // must not pull focus back after the user has clicked somewhere.
    const onTransitionEnd = () => {
      if (!focusInside()) tryFocus();
      if (focusInside()) panel.removeEventListener("transitionend", onTransitionEnd);
    };
    panel.addEventListener("transitionend", onTransitionEnd);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const items = focusableIn(panel);
      if (!items.length) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!panel.contains(active)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(retry);
      panel.removeEventListener("transitionend", onTransitionEnd);
      document.removeEventListener("keydown", onKeyDown);
      // Only restore focus if it is still inside the panel (or lost to <body>):
      // a link click that navigated away should not be pulled back.
      const active = document.activeElement;
      if (previous && previous.isConnected && (!active || active === document.body || panel.contains(active))) {
        previous.focus({ preventScroll: true });
      }
    };
  }, [open, panelRef, initialFocusRef]);
}
