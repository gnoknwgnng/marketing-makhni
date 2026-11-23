import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL } from "@/data/site";

// Enquiry form used on the Contact and About pages.
// There is no mail server behind the site, so submitting opens the visitor's
// own email app with the message already written and addressed to us.

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

export default function ContactForm() {
    const [sent, setSent] = useState(false);

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const field = (name: string) => String(data.get(name) ?? "").trim();
        const name = field("name");
        const subject = `Website enquiry from ${name}`;
        const body = [
            field("message"),
            "",
            "—",
            `Name: ${name}`,
            `Email: ${field("email")}`,
            ...(field("phone") ? [`Phone: ${field("phone")}`] : []),
        ].join("\n");
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setSent(true);
    };

    return (
        <form className="sec-4-about-form" onSubmit={onSubmit}>
            <div className="sec-4-about-form__field">
                <input
                    type="text"
                    className="sec-4-about-form__input"
                    name="name"
                    placeholder="Your name *"
                    autoComplete="name"
                    required
                    aria-label="Your name"
                />
            </div>
            <div className="sec-4-about-form__field">
                <input
                    type="email"
                    className="sec-4-about-form__input"
                    name="email"
                    placeholder="Your email *"
                    autoComplete="email"
                    required
                    aria-label="Your email"
                />
            </div>
            <div className="sec-4-about-form__field">
                <input
                    type="tel"
                    className="sec-4-about-form__input"
                    name="phone"
                    placeholder="Your phone (optional)"
                    autoComplete="tel"
                    aria-label="Your phone (optional)"
                />
            </div>
            <div className="sec-4-about-form__field">
                <textarea
                    className="sec-4-about-form__input sec-4-about-form__textarea"
                    name="message"
                    placeholder="Tell us about your brand *"
                    rows={5}
                    required
                    aria-label="Tell us about your brand"
                />
            </div>
            <div className="sec-4-about-form__actions">
                <button type="submit" className="sec-4-about-form__btn at-btn">
                    <span>
                        <span className="text-1 text-capitalize">Send Message</span>
                        <span className="text-2 text-capitalize">Send Message</span>
                    </span>
                    <i>
                        {ARROW_SVG}
                        {ARROW_SVG}
                    </i>
                </button>
            </div>
            <p className="sec-4-about-form__disclaimer" role="status">
                {sent ? (
                    <>
                        Your email app should now be open with the message ready to send. If nothing opened, write to
                        us at{" "}
                        <a href={`mailto:${CONTACT_EMAIL}`} className="sec-4-about-form__link">
                            {CONTACT_EMAIL}
                        </a>
                        .
                    </>
                ) : (
                    <>Sending opens your email app with this message addressed to {CONTACT_EMAIL}.</>
                )}
            </p>
        </form>
    );
}
