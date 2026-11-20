import { Link } from "react-router-dom";
// blog-details section 1

const CHEVRON_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="6" height="11" viewBox="0 0 6 11" fill="none">
        <path
            d="M0.666992 0.666672L5.33366 5.33334L0.666992 10"
            stroke="#585959"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const TWITTER_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 16 15" fill="none" aria-hidden="true">
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M0 0H5.25L8.98421 5.21053L13.5 0H15.5L9.8895 6.47368L16 15H10.75L7.01579 9.7895L2.5 15H0.5L6.11053 8.52632L0 0ZM11.5204 13.5L2.92043 1.5H4.47957L13.0796 13.5H11.5204Z"
            fill="currentColor"
        />
    </svg>
);

const FACEBOOK_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path
            d="M12.4024 18V11.0344H14.7347L15.0838 8.3265H12.4024V6.59765C12.4024 5.81364 12.62 5.27934 13.7443 5.27934L15.1783 5.27867V2.85676C14.9302 2.82382 14.0791 2.75006 13.0888 2.75006C11.0213 2.75006 9.606 4.01198 9.606 6.32952V8.3265H7.2677V11.0344H9.606V18H1C0.44772 18 0 17.5523 0 17V1C0 0.44772 0.44772 0 1 0H17C17.5523 0 18 0.44772 18 1V17C18 17.5523 17.5523 18 17 18H12.4024Z"
            fill="currentColor"
        />
    </svg>
);

const LINKEDIN_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
);

const PREV_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="13" viewBox="0 0 14 13" fill="none">
        <path
            d="M3.19036 5.64852H13.3333V7.31518H3.19036L7.66033 11.7851L6.48183 12.9636L0 6.48185L6.48183 0L7.66033 1.17851L3.19036 5.64852Z"
            fill="currentColor"
        />
    </svg>
);

const NEXT_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path
            d="M12.5 6.5L17.2143 11L12.5 15.5"
            stroke="currentColor"
            strokeWidth="1.28571"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M16.9999 11H4.78564"
            stroke="currentColor"
            strokeWidth="1.28571"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default function Section1() {
    return (
        <section className="sec-1-blog-details overflow-hidden pt-150 pb-100">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-8 mx-auto">
                        <div className="nav-menu d-flex align-items-center gap-2 pb-2">
                            <Link to="/archive-1" className="nav-menu__item neutral-900">
                                Blog
                            </Link>
                            <span className="nav-menu__item-separator">{CHEVRON_SVG}</span>
                            <span className="nav-menu__item neutral-500">The World is Changing</span>
                        </div>
                        <h2 className="fw-600 lh-1 mb-0">
                            Creating Digital Experiences That Stand the Test of Time
                        </h2>
                        <div className="d-flex flex-column flex-md-row align-items-md-end gap-2 justify-content-between pt-30">
                            <div className="d-flex align-items-center gap-2">
                                <div className="size-56 rounded-circle overflow-hidden">
                                    <img
                                        className="img-cover"
                                        src="/assets/imgs/template/avatar/avatar-21.webp"
                                        alt="Olivia"
                                        width={56}
                                        height={56} loading="lazy" />
                                </div>
                                <div>
                                    <h6 className="mb-0">Amelia Courtney</h6>
                                    <span className="nav-menu__item fz-font-sm neutral-500">
                                        25 minutes ago
                                    </span>
                                </div>
                            </div>
                            <div className="d-flex align-items-center gap-4">
                                <span className="nav-menu__item fz-font-label fw-600 neutral-500">
                                    SHARE THIS ARTICLE
                                </span>
                                <ul className="at-social-list list-unstyled d-flex flex-wrap align-items-end gap-md-4 gap-3">
                                    <li>
                                        <a
                                            href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="at-social__link d-flex align-items-center gap-2"
                                            aria-label="Share on X"
                                        >
                                            {TWITTER_SVG}
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="at-social__link d-flex align-items-center gap-2"
                                            aria-label="Share on Facebook"
                                        >
                                            {FACEBOOK_SVG}
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="at-social__link d-flex align-items-center gap-2"
                                            aria-label="Share on LinkedIn"
                                        >
                                            {LINKEDIN_SVG}
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 py-5 text-center">
                        <img
                            src="/assets/imgs/pages/img-212.webp"
                            className="img-fluid"
                            alt="Creating Digital Experiences That Stand the Test of Time"
                            width={1720}
                            height={789}
                            style={{ width: "auto", height: "auto" }} loading="lazy" />
                    </div>
                    <div className="col-lg-8 mx-auto">
                        <div className="content">
                            <h6 className="fz-font-2xl fw-400 mb-60">
                                In a digital landscape that evolves at an unprecedented pace, designing
                                experiences that remain relevant over time has become a meaningful
                                challenge. Trends come and go, technologies shift, and user
                                expectations continuously rise. Yet, truly successful digital
                                experiences are those built on principles that endure.
                            </h6>
                            <div className="row mb-60 g-3">
                                <div className="col-md-6">
                                    <img
                                        src="/assets/imgs/pages/img-213.webp"
                                        className="img-fluid"
                                        alt="Creating Digital Experiences That Stand the Test of Time"
                                        width={600}
                                        height={400} loading="lazy" />
                                </div>
                                <div className="col-md-6">
                                    <img
                                        src="/assets/imgs/pages/img-214.webp"
                                        className="img-fluid"
                                        alt="Creating Digital Experiences That Stand the Test of Time"
                                        width={600}
                                        height={400} loading="lazy" />
                                </div>
                            </div>
                            <p className="fz-font-lg neutral-900">
                                Visual trends can spark attention, but longevity comes from
                                purpose-driven design. Experiences that stand the test of time
                                prioritize clarity, usability, and intent over fleeting aesthetics.
                                When design decisions are guided by function and meaning, products
                                remain effective long after trends fade.
                            </p>
                            <p className="fz-font-lg neutral-900">
                                {" "}
                                Timeless digital experiences are rooted in a deep understanding of
                                user needs and behaviors. By focusing on real problems, natural
                                interactions, and intuitive flows, designers create solutions that
                                feel relevant regardless of changing interfaces or technologies.
                            </p>
                            <p className="fz-font-lg neutral-900">
                                Scalability and adaptability are essential to long-term success.
                                Well-structured design systems, modular components, and consistent
                                patterns allow digital products to evolve without losing coherence.
                                Flexibility ensures that growth and change feel seamless rather than
                                disruptive.
                            </p>
                            <figure className="mt-60 mb-60">
                                <img
                                    src="/assets/imgs/pages/img-215.webp"
                                    alt=""
                                    width={1200}
                                    height={600} loading="lazy" />
                                <figcaption className="text-center neutral-700 fst-italic mt-2">
                                    Image by Ali Studio
                                </figcaption>
                            </figure>
                            <div className="row mb-60">
                                <div className="col-md-6">
                                    <h6 className="fw-600">Clarity as a Design Principle</h6>
                                    <p className="fz-font-lg neutral-900">
                                        {" "}
                                        As digital products become more complex, clarity becomes
                                        increasingly valuable. Clear hierarchies, thoughtful
                                        spacing, and purposeful interactions reduce cognitive load
                                        and enhance usability. Simplicity, when applied with
                                        intention, creates experiences that remain approachable
                                        over time.
                                    </p>
                                </div>
                                <div className="col-md-6">
                                    <h6 className="fw-600">Aligning Design with Strategy</h6>
                                    <p className="fz-font-lg neutral-900">
                                        {" "}
                                        Enduring digital experiences are not created in isolation.
                                        They are the result of close alignment between design,
                                        business goals, and technology. When strategy guides design
                                        decisions, products stay relevant, scalable, and aligned
                                        with long-term objectives.
                                    </p>
                                </div>
                            </div>
                            <div className="border-top-100 py-5">
                                <div className="d-flex flex-wrap align-items-center justify-content-center gap-2">
                                    <Link to="/archive-1" className="at-btn filter-btn btn-sm">
                                        UI / UX Design
                                    </Link>
                                    <Link to="/archive-1" className="at-btn filter-btn btn-sm">
                                        Photography
                                    </Link>
                                    <Link to="/archive-1" className="at-btn filter-btn btn-sm">
                                        Digital Marketing
                                    </Link>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-5 me-auto d-flex flex-column gap-2">
                                    <Link to="/blog-details" aria-label="Previous">
                                        {PREV_SVG}
                                        <span className="text-uppercase"> Prev</span>
                                    </Link>
                                    <h6 className="fw-600">
                                        <Link to="/blog-details">
                                            Aligning Design Strategy with Business Goals for Lasting
                                            Impact
                                        </Link>
                                    </h6>
                                </div>
                                <div className="col-md-5 ms-auto d-flex flex-column gap-2 text-end">
                                    <Link to="/blog-details" aria-label="Next">
                                        <span className="text-uppercase">Next</span>
                                        {NEXT_SVG}
                                    </Link>
                                    <h6 className="fw-600">
                                        <Link to="/blog-details">
                                            From Idea to Experience: Translating Vision into Digital
                                            Products
                                        </Link>
                                    </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
