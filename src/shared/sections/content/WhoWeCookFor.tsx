import { Link } from "react-router-dom";

// Home page: "Who we cook for". The kinds of brands we work with, built only
// from real clients. A tag links to the client's project page when one exists.

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

type Tag = { label: string; to?: string };

type Table = { title: string; text: string; tags: Tag[] };

const TABLES: Table[] = [
    {
        title: "Food, drink & FMCG",
        text: "Brand identities, packaging, campaigns and online stores for things people eat, drink and pour.",
        tags: [
            { label: "Headshot Energy Drink", to: "/portfolio/headshot-campaign" },
            { label: "Silk Tea", to: "/portfolio/silk-tea-brand" },
            { label: "Pressely" },
            { label: "Online Indian Grocery Store", to: "/portfolio/oigs" },
        ],
    },
    {
        title: "Beauty & personal care",
        text: "A full brand system: identity, packaging, language and voice, plus the product posters to match.",
        tags: [{ label: "Inclusif", to: "/portfolio/inclusif-posters" }],
    },
    {
        title: "Travel",
        text: "A premium hotel booking platform, served the full thali: brand, pre-launch page, social and travel creatives.",
        tags: [{ label: "Trip Trip", to: "/portfolio/trip-trip-landing" }],
    },
    {
        title: "Events & sponsorships",
        text: "Creatives and on-ground operations (standees, bar counters, interviews) for the title sponsor at the Great Indian Beer Fest, Delhi.",
        tags: [{ label: "Panthera (Alcoverse)", to: "/portfolio/panthera" }],
    },
    {
        title: "Public programmes",
        text: "We led the social media strategy and produced the campaign film for the Mukhyamantri Yuva Vidyarthi Manthan.",
        tags: [{ label: "Government of Uttarakhand", to: "/portfolio/uttarakhand" }],
    },
    {
        title: "Founders & early-stage startups",
        text: "Founder stories, LinkedIn ghostwriting and profile management, written to be relatable, not just viral.",
        tags: [
            { label: "Founder LinkedIn", to: "/services/culture-influence-pr" },
            { label: "Founder story: read the post", to: "/blogs/viral-is-luck-relatable-is-strategy" },
        ],
    },
];

const TAG_STYLE = {
    border: "1px solid rgba(128,128,128,.35)",
    borderRadius: 999,
    padding: "4px 12px",
    lineHeight: 1.4,
} as const;

export default function WhoWeCookFor() {
    return (
        <section className="pb-120">
            <div className="container">
                <div className="row pb-40 align-items-end g-3">
                    <div className="col-lg-7">
                        <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">Who we work with</span>
                                <span aria-hidden="true" className="text-2">Who we work with</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                        <h3 className="fw-500 mb-0">Who we cook for</h3>
                    </div>
                    <div className="col-lg-5">
                        <p className="neutral-500 mb-0">
                            A taste of the kitchens we&apos;ve cooked in. Different tables, different tastes, but the job is the
                            same: find the flavour, make it sharper, then serve it to the people who&apos;ll actually care.
                        </p>
                    </div>
                </div>
                <div className="row g-4">
                    {TABLES.map((table) => (
                        <div key={table.title} className="col-12 col-md-6 col-lg-4">
                            <div
                                className="h-100 d-flex flex-column p-4 rounded-5"
                                style={{ border: "1px solid rgba(128,128,128,.25)" }}
                            >
                                <h5 className="fw-500 mb-2">{table.title}</h5>
                                <p className="neutral-500 mb-3">{table.text}</p>
                                <ul className="list-unstyled d-flex flex-wrap gap-2 m-0 p-0 mt-auto">
                                    {table.tags.map((tag) => (
                                        <li key={tag.label} className="fz-font-md">
                                            {tag.to ? (
                                                <Link to={tag.to} className="neutral-900 d-inline-block" style={TAG_STYLE}>
                                                    {tag.label}
                                                </Link>
                                            ) : (
                                                <span className="neutral-500 d-inline-block" style={TAG_STYLE}>
                                                    {tag.label}
                                                </span>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
