import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ServiceRow from "./ServiceRow";
import {
  type BarEvent,
  LINGER_MS,
  SERVICES_BAR_EVENT,
  SERVICES_BAR_ID,
  SERVICES_TOGGLE_ID,
  setServicesBarOpen,
} from "./servicesBarData";
import "./services-bar.css";

// The bar that slides up from the bottom of the screen when "Services" in the
// header is hovered. It stays open while the mouse (or keyboard focus) is on
// it, lingers for LINGER_MS after the mouse leaves, and closes as soon as a
// service is picked. Keyboard users open it with the toggle next to "Services".

export default function ServicesBar() {
  const [open, setOpen] = useState(false);
  const [counting, setCounting] = useState(false);
  const [focusFirst, setFocusFirst] = useState(false);
  const timer = useRef<number | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { pathname } = useLocation();

  const stopTimer = useCallback(() => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    setCounting(false);
  }, []);

  const close = useCallback(() => {
    stopTimer();
    setOpen(false);
  }, [stopTimer]);

  const startTimer = useCallback(() => {
    stopTimer();
    setCounting(true);
    timer.current = window.setTimeout(() => {
      timer.current = null;
      setCounting(false);
      setOpen(false);
    }, LINGER_MS);
  }, [stopTimer]);

  const focusIsInside = () => Boolean(rootRef.current?.contains(document.activeElement));

  useEffect(() => {
    const onEvent = (e: Event) => {
      const action = (e as CustomEvent<BarEvent>).detail;
      if (action === "open" || action === "open-focus") {
        stopTimer();
        setOpen(true);
        if (action === "open-focus") setFocusFirst(true);
      } else if (action === "leave") {
        if (!focusIsInside()) startTimer();
      } else {
        close();
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Return focus first (its blur would restart the timer), then close.
      if (focusIsInside()) document.getElementById(SERVICES_TOGGLE_ID)?.focus();
      close();
    };
    window.addEventListener(SERVICES_BAR_EVENT, onEvent);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(SERVICES_BAR_EVENT, onEvent);
      window.removeEventListener("keydown", onKey);
      stopTimer();
    };
  }, [close, startTimer, stopTimer]);

  // Let the header toggle reflect the open state.
  useEffect(() => {
    setServicesBarOpen(open);
  }, [open]);

  // Opened from the keyboard toggle: move focus to the first service once the
  // bar is no longer inert.
  useEffect(() => {
    if (!open || !focusFirst) return;
    const frame = window.requestAnimationFrame(() => {
      rootRef.current?.querySelector<HTMLElement>(".mm-service-card")?.focus();
      setFocusFirst(false);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open, focusFirst]);

  // Leaving the page another way (logo, footer link) also closes the bar.
  useEffect(() => {
    close();
  }, [pathname, close]);

  return (
    <div
      ref={rootRef}
      id={SERVICES_BAR_ID}
      role="region"
      aria-label="Our services"
      className={`mm-services-bar${open ? " is-open" : ""}`}
      aria-hidden={!open}
      inert={!open}
      onMouseEnter={stopTimer}
      onMouseLeave={() => open && !focusIsInside() && startTimer()}
      onFocus={stopTimer}
      onBlur={(e) => {
        // Focus left the bar: start the usual linger countdown.
        if (open && !e.currentTarget.contains(e.relatedTarget as Node | null)) startTimer();
      }}
      style={{ ["--mm-linger" as string]: `${LINGER_MS}ms` }}
    >
      <span className={`mm-services-bar__timer${counting ? " is-running" : ""}`} aria-hidden="true" />
      <div className="container">
        <div className="mm-services-bar__head">
          <p className="mm-services-bar__title">Our services</p>
          <div className="mm-services-bar__actions">
            <Link to="/services" className="mm-services-bar__all" onClick={close}>
              View all services
            </Link>
            <button type="button" className="mm-services-bar__close" onClick={close} aria-label="Close services">
              ×
            </button>
          </div>
        </div>
        <ServiceRow variant="bar" onPick={close} />
      </div>
    </div>
  );
}
