import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PortfolioCard3, { BrandTile } from "@/shared/cards/PortfolioCard3";
import { CONTACT_EMAIL } from "@/data/site";
import {
    PORTFOLIO_CATEGORIES,
    PORTFOLIO_ITEMS,
    categoryLabel,
    projectLink,
    projectName,
} from "@/data/portfolio";

// Portfolio page - real projects from src/data/portfolio.json

const FEATURED_ID = "trip-trip-landing";
const PAGE_SIZE = 6;

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const PLUS_ICON = (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

const FILTERS = [{ id: "all", label: "All Work" }, ...PORTFOLIO_CATEGORIES];

export default function Section1() {
    const [activeFilter, setActiveFilter] = useState("all");
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

    const featured = PORTFOLIO_ITEMS.find((item) => item.id === FEATURED_ID);
    const showFeatured = activeFilter === "all" && featured;

    const filteredItems = useMemo(
        () =>
            PORTFOLIO_ITEMS.filter((item) =>
                activeFilter === "all" ? item.id !== FEATURED_ID : item.categories.includes(activeFilter),
            ),
        [activeFilter],
    );
    const visibleItems = filteredItems.slice(0, visibleCount);
    const hasMore = visibleCount < filteredItems.length;

    return (
        <section className="sec-1-portfolio-3 overflow-hidden pt-150 pb-110 border-bottom-100">
            <div className="container pb-60">
                <div className="row g-4 align-items-end">
                    <div className="col-xxl-8 col-lg-7">
                        <h1 className="fz-ds-1 fw-500">What we&apos;ve built</h1>
                        <p className="fz-font-lg neutral-900 mb-0">
                            Fresh out of our kitchen: identities, packaging, a landing page, reels, posters and on-ground
                            work for a tea brand, an energy drink, a travel company, a beauty label, a beer-fest title
                            sponsor and a state government programme.
                        </p>
                    </div>
                    <div className="col-xxl-3 col-lg-5 ms-lg-auto text-lg-end">
                        <p className="fz-font-md neutral-900 mt-3 mb-1">Hungry for something like this?</p>
                        <h2 className="h6 fw-500 fz-font-lg mb-2">
                            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                        </h2>
                        <Link to="/contact" className="fz-font-md fw-600 text-decoration-underline">
                            Book a free consultation
                        </Link>
                    </div>
                    <div className="col-12">
                        <div className="border-bottom-100 pb-30" />
                    </div>
                </div>
            </div>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-12">
                        <div className="filter-portfolio d-flex flex-wrap align-items-center gap-2">
                            {FILTERS.map(({ id, label }) => (
                                <button
                                    key={id}
                                    type="button"
                                    className={`at-btn filter-btn btn-sm ${activeFilter === id ? "active" : ""}`}
                                    aria-pressed={activeFilter === id}
                                    onClick={() => {
                                        setActiveFilter(id);
                                        setVisibleCount(PAGE_SIZE);
                                    }}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="col-12 pb-30" />
                </div>
                <div className="row align-items-center g-4">
                    {showFeatured ? (
                        <div className="col-12">
                            <div className="card_case__studies-list card_case__studies">
                                <div className="card_case__studies-card">
                                    <div className="card_case__studies-left">
                                        <span className="card_case__studies-featured-tag">Featured case</span>
                                        <h3 className="h4 card_case__studies-title">
                                            <Link to={projectLink(featured)}>
                                                {featured.client}
                                                {" "}
                                                <br />
                                                {featured.title}
                                            </Link>
                                        </h3>
                                        {featured.description ? (
                                            <p className="card_case__studies-desc">{featured.description}</p>
                                        ) : null}
                                        <div className="d-flex align-items-end justify-content-between mt-auto">
                                            <div className="card_case__studies-tags">
                                                {featured.categories.map((cat) => (
                                                    <span key={cat} className="card_case__studies-tag">
                                                        {categoryLabel(cat)}
                                                    </span>
                                                ))}
                                            </div>
                                            <Link
                                                to={projectLink(featured)}
                                                className="card_case__studies-link text-white"
                                            >
                                                <span className="text-white text-nowrap">View case</span>
                                                {PLUS_ICON}
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="card_case__studies-right">
                                        <div className="card_case__studies-thumb anim-zoomin">
                                            <Link to={projectLink(featured)}>
                                                {featured.images[0] ? (
                                                    <img
                                                        src={featured.images[0]}
                                                        alt={projectName(featured)}
                                                        width={1600}
                                                        height={900}
                                                        className="img-cover"
                                                        loading="lazy"
                                                    />
                                                ) : (
                                                    <BrandTile
                                                        client={featured.client}
                                                        title={featured.title}
                                                        projectId={featured.id}
                                                    />
                                                )}
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : null}
                    {visibleItems.map((item) => (
                        <PortfolioCard3
                            key={item.id}
                            classList="col-lg-6"
                            category={item.categories[0]}
                            link={projectLink(item)}
                            img={item.images[0]}
                            title={projectName(item)}
                            tile={{ client: item.client, title: item.title, projectId: item.id }}
                            tags={item.categories.map(categoryLabel)}
                        />
                    ))}
                    {hasMore && (
                        <div className="col-12 text-center pt-40">
                            <button
                                type="button"
                                className="at-btn"
                                onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                            >
                                <span>
                                    <span className="text-1">LOAD MORE PROJECTS</span>
                                    <span aria-hidden="true" className="text-2">LOAD MORE PROJECTS</span>
                                </span>
                                <i>
                                    {ARROW_SVG}
                                    {ARROW_SVG}
                                </i>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
