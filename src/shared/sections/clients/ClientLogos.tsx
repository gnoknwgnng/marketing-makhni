import { PORTFOLIO_CLIENTS } from "@/data/portfolio";

// "Brands we've worked with" - client logos from src/data/portfolio.json.
// The logos come in mixed formats (some have a white background baked in),
// so each one sits on its own white tile to look consistent in both themes.

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

export default function ClientLogos({ classList = "pt-120 pb-120" }: { classList?: string }) {
    return (
        <section className={`client-logos ${classList}`.trim()}>
            <div className="container">
                <div className="row pb-40 align-items-end g-3">
                    <div className="col-lg-8">
                        <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">Our clients</span>
                                <span aria-hidden="true" className="text-2">Our clients</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                        <h3 className="mb-0">Brands we&apos;ve worked with</h3>
                    </div>
                </div>
                <ul
                    className="list-unstyled m-0 p-0"
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
                        gap: 12,
                    }}
                >
                    {PORTFOLIO_CLIENTS.map((client) => (
                        <li
                            key={client.name}
                            className="at_fade_anim"
                            style={{
                                display: "grid",
                                placeItems: "center",
                                height: 110,
                                padding: "18px 22px",
                                borderRadius: 14,
                                background: client.dark ? "#1d1d1d" : "#ffffff",
                                border: "1px solid rgba(128, 128, 128, 0.25)",
                            }}
                        >
                            <img
                                src={client.logo}
                                alt={client.name}
                                loading="lazy"
                                decoding="async"
                                style={{ maxHeight: 60, maxWidth: 130, width: "auto", height: "auto", objectFit: "contain" }}
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
