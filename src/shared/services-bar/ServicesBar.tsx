import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ServiceRow from "./ServiceRow";
import "./services-bar.css";

// The bar that slides up from the bottom of the screen when "Services" in the
// header is hovered. It stays open while the mouse is on it, lingers for
// LINGER_MS after the mouse leaves, and closes as soon as a service is picked.

const LINGER_MS = 10_000;
const EVENT = "mm:services-bar";

type BarEvent = "open" | "leave" | "close";

/** Called from the header menu. */
export const servicesBar = {
    open: () => window.dispatchEvent(new CustomEvent<BarEvent>(EVENT, { detail: "open" })),
    leave: () => window.dispatchEvent(new CustomEvent<BarEvent>(EVENT, { detail: "leave" })),
    close: () => window.dispatchEvent(new CustomEvent<BarEvent>(EVENT, { detail: "close" })),
};

export default function ServicesBar() {
    const [open, setOpen] = useState(false);
    const [counting, setCounting] = useState(false);
    const timer = useRef<number | null>(null);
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

    useEffect(() => {
        const onEvent = (e: Event) => {
            const action = (e as CustomEvent<BarEvent>).detail;
            if (action === "open") {
                stopTimer();
                setOpen(true);
            } else if (action === "leave") {
                startTimer();
            } else {
                close();
            }
        };
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
        window.addEventListener(EVENT, onEvent);
        window.addEventListener("keydown", onKey);
        return () => {
            window.removeEventListener(EVENT, onEvent);
            window.removeEventListener("keydown", onKey);
            stopTimer();
        };
    }, [close, startTimer, stopTimer]);

    // Leaving the page another way (logo, footer link) also closes the bar.
    useEffect(() => {
        close();
    }, [pathname, close]);

    return (
        <div
            className={`mm-services-bar${open ? " is-open" : ""}`}
            aria-hidden={!open}
            inert={!open}
            onMouseEnter={stopTimer}
            onMouseLeave={() => open && startTimer()}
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
