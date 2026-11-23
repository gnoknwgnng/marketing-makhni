import { Link } from "react-router-dom";
import { SERVICES, serviceLink } from "@/data/services";

// Services page: one block per service, alternating image side, each linking
// to its own page.

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

export default function ServicesOverview() {
    return (
        <section className="pt-120 pb-60">
            <div className="container">
                <div className="row mb-60">
                    <div className="col-lg-8">
                        <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">What we do</span>
                                <span aria-hidden="true" className="text-2">What we do</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                        <h2 className="fw-500 mb-3">Six dishes, one kitchen</h2>
                        <p className="fz-font-lg neutral-500 mb-0">
                            Order one dish or the full thali. Either way, we don&apos;t do half plates. Only full
                            brand vibes.
                        </p>
                    </div>
                </div>
                {SERVICES.map((service, i) => (
                    <div key={service.slug} className="row g-5 align-items-center pb-100">
                        <div className={`col-lg-6${i % 2 ? " order-lg-2" : ""}`}>
                            <Link to={serviceLink(service)} className="d-block rounded-5 overflow-hidden anim-zoomin">
                                <img
                                    src={service.image}
                                    alt=""
                                    width={1600}
                                    height={900}
                                    loading="lazy"
                                    className="w-100 h-auto d-block"
                                    style={{ aspectRatio: "16 / 10", objectFit: "cover" }}
                                />
                            </Link>
                        </div>
                        <div className="col-lg-6">
                            <span className="neutral-500 fz-font-lg">[{service.num}]</span>
                            <h3 className="fw-500 mt-2 mb-3">
                                <Link to={serviceLink(service)} className="neutral-900">
                                    {service.title}
                                </Link>
                            </h3>
                            <p className="fz-font-lg neutral-900 mb-3">{service.short}</p>
                            <ul className="d-flex flex-wrap gap-2 list-unstyled mb-4">
                                {service.offerings.slice(0, 4).map((offering) => (
                                    <li
                                        key={offering}
                                        className="px-3 py-1 rounded-pill fz-font-sm neutral-900"
                                        style={{ border: "1px solid rgba(128,128,128,.35)" }}
                                    >
                                        {offering}
                                    </li>
                                ))}
                            </ul>
                            <Link className="at-btn" to={serviceLink(service)}>
                                <span>
                                    <span className="text-1">Explore this dish</span>
                                    <span aria-hidden="true" className="text-2">Explore this dish</span>
                                </span>
                                <i>
                                    {ARROW_SVG}
                                    {ARROW_SVG}
                                </i>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
