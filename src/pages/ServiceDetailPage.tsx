import { Link, useParams } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import NotFoundPage from "@/pages/NotFoundPage";
import { findService, serviceLink, SERVICES } from "@/data/services";
import { findProject, projectLink, type PortfolioItem } from "@/data/portfolio";
import ServiceRow from "@/shared/services-bar/ServiceRow";
import ConsultationCta from "@/shared/components/ConsultationCta";
import ArticleCard1 from "@/shared/cards/ArticleCard1";
import { authorProfile, blogLink, findPost, formatDate, type BlogPost } from "@/data/blog";
import "./service-faq.css";

// One page per service, at /services/:slug. Content lives in src/data/services.ts.

const PROCESS = [
    { step: "Plan", text: "We start by listening, then research your market, competitors and audience. If we can't write the idea in one line, we don't design it." },
    { step: "Create", text: "The idea turns into work people want to see, use and share. If we don't believe it will work, it doesn't ship." },
    { step: "Analyse", text: "We look at what the work actually did, not just the likes: what landed, what didn't and why." },
    { step: "Improve", text: "We fix what isn't landing and add more tadka to what is." },
    { step: "Repeat", text: "Brands are built one honest step at a time, so the cycle keeps running with you." },
];

/** Shown in place of a cover when a project has no images yet. */
function ExampleTile({ project }: { project: PortfolioItem }) {
    return (
        <div
            className="d-flex flex-column justify-content-between p-4 p-md-5"
            style={{ aspectRatio: "16 / 9", background: "linear-gradient(135deg, #5a0805 0%, #a3130c 60%, #d4241a 100%)" }}
        >
            <img src="/assets/imgs/MM square.png" alt="" width={44} height={44} style={{ borderRadius: 8 }} />
            <div>
                <h3 className="text-white fw-500 mb-2">{project.client ?? project.title}</h3>
                {project.client ? <p className="text-white opacity-75 fz-font-lg mb-0">{project.title}</p> : null}
            </div>
        </div>
    );
}

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

function Eyebrow({ children }: { children: string }) {
    return (
        <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
            <span className="text-uppercase">
                <span className="text-1">{children}</span>
                <span aria-hidden="true" className="text-2">{children}</span>
            </span>
            <i>
                {ARROW_SVG}
                {ARROW_SVG}
            </i>
        </span>
    );
}

function CtaButton({ to, label }: { to: string; label: string }) {
    return (
        <Link className="at-btn" to={to}>
            <span>
                <span className="text-1">{label}</span>
                <span aria-hidden="true" className="text-2">{label}</span>
            </span>
            <i>
                {ARROW_SVG}
                {ARROW_SVG}
            </i>
        </Link>
    );
}

export default function ServiceDetailPage() {
    const { slug } = useParams();
    const service = findService(slug);
    if (!service) return <NotFoundPage />;

    const examples = service.examples
        .map((id) => findProject(id))
        .filter((item): item is PortfolioItem => Boolean(item));
    const relatedPosts = (service.relatedPosts ?? [])
        .map((postSlug) => findPost(postSlug))
        .filter((post): post is BlogPost => Boolean(post))
        .slice(0, 2);
    const index = SERVICES.indexOf(service);
    const next = SERVICES[(index + 1) % SERVICES.length];

    return (
        <>
            <PageMeta title={`${service.title} - Marketing Makhni`} description={service.short} />

            {/* Hero */}
            <section className="pt-150 pb-60">
                <div className="container">
                    <div className="row g-4 align-items-end">
                        <div className="col-lg-8">
                            <p className="fz-font-md neutral-500 mb-3">
                                <Link to="/services" className="neutral-500">
                                    Services
                                </Link>{" "}
                                / [{service.num}]
                            </p>
                            <h1 className="fz-ds-2 lh-1 fw-500 mb-4">{service.title}</h1>
                            <p className="fz-font-2xl neutral-900 mb-0">{service.short}</p>
                        </div>
                        <div className="col-lg-4 text-lg-end">
                            <CtaButton to="/contact" label="Book a free consultation" />
                        </div>
                    </div>
                    <div className="rounded-5 overflow-hidden mt-60">
                        <img
                            src={service.image}
                            alt=""
                            width={1600}
                            height={900}
                            className="w-100 h-auto d-block"
                            style={{ aspectRatio: "16 / 7", objectFit: "cover" }}
                        />
                    </div>
                </div>
            </section>

            {/* What it is + what we offer */}
            <section className="pb-100">
                <div className="container">
                    <div className="row g-5">
                        <div className="col-lg-6">
                            <Eyebrow>Overview</Eyebrow>
                            <p className="fz-font-xl neutral-900 mt-3 mb-0">{service.intro}</p>
                            <div className="mt-50">
                                <Eyebrow>Who it&apos;s for</Eyebrow>
                                <ul className="list-unstyled mt-3 mb-0">
                                    {service.forWho.map((who) => (
                                        <li key={who} className="d-flex gap-3 py-2 fz-font-lg neutral-900">
                                            <span aria-hidden="true" style={{ color: "#a3130c" }}>
                                                &#9679;
                                            </span>
                                            <span>{who}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-5 ms-auto">
                            <Eyebrow>What we offer</Eyebrow>
                            <ul className="list-unstyled mt-3 mb-0">
                                {service.offerings.map((offering) => (
                                    <li key={offering} className="border-bottom-100 py-3 fz-font-lg neutral-900">
                                        {offering}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* What you get */}
            <section className="pb-100">
                <div className="container">
                    <Eyebrow>What you get</Eyebrow>
                    <h2 className="fw-500 mt-2 mb-50">On your plate</h2>
                    <div className="row g-4">
                        {service.deliverables.map((item, i) => (
                            <div key={item} className="col-lg-4 col-md-6">
                                <div className="h-100 border-top pt-3">
                                    <span className="neutral-500 fz-font-md">0{i + 1}</span>
                                    <p className="fz-font-lg neutral-900 mt-2 mb-0">{item}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Use cases */}
            <section className="pb-100">
                <div className="container">
                    <Eyebrow>Use cases</Eyebrow>
                    <h2 className="fw-500 mt-2 mb-50">Where this helps</h2>
                    <div className="row g-4">
                        {service.useCases.map((useCase, i) => (
                            <div key={useCase.title} className="col-lg-4 col-md-6">
                                <div className="h-100 p-4 rounded-4 border-100" style={{ border: "1px solid rgba(128,128,128,.25)" }}>
                                    <span className="neutral-500 fz-font-md">[0{i + 1}]</span>
                                    <h3 className="h4 fw-500 mt-3 mb-3">{useCase.title}</h3>
                                    <p className="neutral-500 mb-0">{useCase.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Example work */}
            {examples.length ? (
                <section className="pb-100">
                    <div className="container">
                        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-50">
                            <div>
                                <Eyebrow>Examples</Eyebrow>
                                <h2 className="fw-500 mt-2 mb-0">Work we&apos;ve done</h2>
                            </div>
                            <Link to="/portfolio" className="border-bottom-900 neutral-900 fz-font-lg">
                                See all work
                            </Link>
                        </div>
                        <div className="row g-4">
                            {examples.map((project) => (
                                <div key={project.id} className="col-lg-6">
                                    <Link to={projectLink(project)} className="d-block text-decoration-none">
                                        <div className="rounded-4 overflow-hidden anim-zoomin">
                                            {project.images[0] ? (
                                                <img
                                                    src={project.images[0]}
                                                    alt={project.client ? `${project.client} — ${project.title}` : project.title}
                                                    width={1600}
                                                    height={900}
                                                    loading="lazy"
                                                    className="w-100 h-auto d-block"
                                                    style={{ aspectRatio: "16 / 9", objectFit: "cover" }}
                                                />
                                            ) : (
                                                <ExampleTile project={project} />
                                            )}
                                        </div>
                                        <h3 className="h5 fw-500 mt-3 mb-1 neutral-900">{project.client ?? project.title}</h3>
                                        {project.client ? <p className="neutral-900 mb-1">{project.title}</p> : null}
                                        {project.description ? (
                                            <p className="neutral-500 mb-0">{project.description}</p>
                                        ) : null}
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            ) : null}

            {/* Related blog posts */}
            {relatedPosts.length ? (
                <section className="pb-70">
                    <div className="container">
                        <Eyebrow>Blog</Eyebrow>
                        <h2 className="fw-500 mt-2 mb-50">From Makhni Bites</h2>
                        <div className="row">
                            {relatedPosts.map((post) => (
                                <ArticleCard1
                                    key={post.slug}
                                    classList="col-md-6"
                                    category={post.category}
                                    linkPost={blogLink(post)}
                                    linkAuthor={authorProfile(post.author)}
                                    img={post.image}
                                    title={post.title}
                                    author={post.author}
                                    date={formatDate(post.date)}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            ) : null}

            {/* How we work */}
            <section className="pb-100">
                <div className="container">
                    <Eyebrow>How we work</Eyebrow>
                    <h2 className="fw-500 mt-2 mb-50">Plan. Create. Analyse. Improve. Repeat.</h2>
                    <div className="row g-4">
                        {PROCESS.map((item, i) => (
                            <div key={item.step} className="col">
                                <div className="border-top pt-3" style={{ minWidth: 180 }}>
                                    <span className="neutral-500 fz-font-md">0{i + 1}</span>
                                    <h3 className="h5 fw-600 mt-2">{item.step}</h3>
                                    <p className="neutral-500 mb-0">{item.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            {service.faq.length ? (
                <section className="pb-100">
                    <div className="container">
                        <div className="row g-5">
                            <div className="col-lg-4">
                                <Eyebrow>FAQ</Eyebrow>
                                <h2 className="fw-500 mt-2 mb-0">Questions we get asked</h2>
                            </div>
                            <div className="col-lg-8">
                                {service.faq.map((item, i) => (
                                    <details key={item.q} className="service-faq border-bottom-100 py-4" open={i === 0}>
                                        <summary
                                            className="fz-font-xl fw-500 neutral-900 d-flex justify-content-between align-items-center gap-3"
                                            style={{ cursor: "pointer" }}
                                        >
                                            <span>{item.q}</span>
                                            <span aria-hidden="true" className="service-faq-icon neutral-500" />
                                        </summary>
                                        <p className="neutral-500 fz-font-lg mt-3 mb-0">{item.a}</p>
                                    </details>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            ) : null}

            {/* Call to action + all services */}
            <section className="pb-120">
                <div className="container">
                    <ConsultationCta />
                    <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-30">
                        <div>
                            <Eyebrow>All services</Eyebrow>
                            <h2 className="h3 fw-500 mt-2 mb-0">Explore what else we cook</h2>
                        </div>
                        <Link to={serviceLink(next)} className="border-bottom-900 neutral-900 fz-font-lg">
                            Next: {next.title}
                        </Link>
                    </div>
                    <ServiceRow activeSlug={service.slug} />
                </div>
            </section>
        </>
    );
}
