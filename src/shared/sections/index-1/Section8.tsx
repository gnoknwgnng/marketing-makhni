import { Link } from "react-router-dom";
import OdometerCounter from "@/shared/elements/OdometerCounter";

type Stat = { count: number; suffix?: string; label: string };

// Agency figures only (docs/company-research.md). The Uttarakhand project sits in
// its own tile below, saying what we did, so its numbers don't mix with ours.
const AGENCY_STATS: Stat[] = [
    { count: 2024, label: "The year our kitchen opened" },
    { count: 60, suffix: "+", label: "Brands served since 2024" },
];

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const WHAT_WE_DID = ["End-to-end social media strategy", "Campaign brand film, screened at the event"];

export default function Section8() {
    return (
        <div className="container-2200">
            <section className="at-sec8-area pt-90 pb-90 bg-neutral-50 rounded-5 mx-lg-3 mx-2 mt-10">
                <div className="container">
                    <div className="row g-5 align-items-stretch">
                        <div className="col-lg-5">
                            <p className="neutral-500 text-uppercase fw-600 fz-font-md mb-4">Our kitchen</p>
                            <div className="d-flex flex-wrap gap-5">
                                {AGENCY_STATS.map((stat) => (
                                    <div key={stat.label} style={{ flex: "0 0 auto" }}>
                                        <h2 className="h1" style={{ fontSize: "clamp(44px, 5vw, 80px)" }}>
                                            <OdometerCounter count={stat.count} suffix={stat.suffix} className="text-nowrap" />
                                        </h2>
                                        <p className="mb-0">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="col-lg-7">
                            <Link
                                to="/portfolio/uttarakhand"
                                className="d-block h-100 rounded-5 p-4 p-md-5 text-decoration-none"
                                style={{ background: "linear-gradient(120deg, #4a0704, #a3130c)", color: "#fff" }}
                            >
                                <p
                                    className="text-uppercase fw-600 fz-font-md mb-3"
                                    style={{ color: "rgba(255,255,255,.75)", letterSpacing: ".08em" }}
                                >
                                    Featured work · Government of Uttarakhand
                                </p>
                                <h3 className="fw-500 mb-4" style={{ color: "#fff", fontSize: "clamp(24px, 2.4vw, 36px)", lineHeight: 1.15 }}>
                                    Mukhyamantri Yuva Vidyarthi Manthan
                                </h3>
                                <ul className="list-unstyled d-grid gap-2 mb-4">
                                    {WHAT_WE_DID.map((item) => (
                                        <li key={item} className="d-flex gap-3 fz-font-lg" style={{ color: "#fff" }}>
                                            <span aria-hidden="true">✓</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <span
                                    className="d-inline-flex align-items-center gap-2 fw-600"
                                    style={{ color: "#fff", borderBottom: "1px solid rgba(255,255,255,.7)" }}
                                >
                                    See the project {ARROW_SVG}
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
