import { useSyncExternalStore } from "react";

// Shared state and commands for the services bar, used by the header menu and
// by ServicesBar itself. Kept out of ServicesBar.tsx so that file only exports
// components (React fast refresh).

/** How long the bar lingers after the mouse leaves it. */
export const LINGER_MS = 10_000;
export const SERVICES_BAR_EVENT = "mm:services-bar";
export const SERVICES_BAR_ID = "mm-services-bar";
export const SERVICES_TOGGLE_ID = "mm-services-toggle";

/** "open-focus" opens the bar and moves keyboard focus to the first service. */
export type BarEvent = "open" | "open-focus" | "leave" | "close";

const send = (detail: BarEvent) => window.dispatchEvent(new CustomEvent<BarEvent>(SERVICES_BAR_EVENT, { detail }));

/** Called from the header menu. */
export const servicesBar = {
  open: () => send("open"),
  openWithFocus: () => send("open-focus"),
  leave: () => send("leave"),
  close: () => send("close"),
};

// Tiny store so the header toggle can show aria-expanded.
let isOpen = false;
const listeners = new Set<() => void>();

export function setServicesBarOpen(value: boolean) {
  if (value === isOpen) return;
  isOpen = value;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useServicesBarOpen() {
  return useSyncExternalStore(
    subscribe,
    () => isOpen,
    () => false,
  );
}
