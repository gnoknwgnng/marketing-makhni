import { Link } from "react-router-dom";
import { MOTTO } from "@/data/site";

// The red "Book a free consultation" band that closes the services pages and
// every project page. Text is always white: the background is a fixed brand
// red, so it must not follow the light/dark theme colours.

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

export type ConsultationCtaProps = {
    /** The line under the motto. */
    text?: string;
    /** Spacing and padding classes for the band. */
    className?: string;
};

export default function ConsultationCta({
    text = "Tell us what you are building and what is getting in the way.",
    className = "p-5 mb-80",
}: ConsultationCtaProps) {
    return (
        <div
            className={`rounded-5 d-flex flex-wrap justify-content-between align-items-center gap-4 ${className}`.trim()}
            style={{ background: "linear-gradient(120deg, #5a0805, #a3130c)" }}
        >
            <div>
                <h2 className="h3 text-white fw-500 mb-2">{MOTTO}</h2>
                <p className="text-white opacity-75 mb-0">{text}</p>
            </div>
            <Link className="at-btn at-btn-border-white text-white rounded-0" to="/contact">
                <span>
                    <span className="text-1">Book a free consultation</span>
                    <span aria-hidden="true" className="text-2">
                        Book a free consultation
                    </span>
                </span>
                <i aria-hidden="true">
                    {ARROW_SVG}
                    {ARROW_SVG}
                </i>
            </Link>
        </div>
    );
}
